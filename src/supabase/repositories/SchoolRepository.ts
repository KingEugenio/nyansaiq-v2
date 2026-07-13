import { BaseRepository } from "./BaseRepository";
import { School, BillingInvoice, SchoolHealthScore } from "../../types";

export class SchoolRepository extends BaseRepository {
  async getSchools(): Promise<School[]> {
    this.logOperation("SchoolRepository", "getSchools", "Fetching all schools");
    if (!this.isConfigured()) return [];
    const client = await this.getClient();
    const { data, error } = await client
      .from("schools")
      .select("*");

    if (error) {
      console.error("Error in getSchools:", error);
      throw error;
    }
    return (data || []).map(row => this.mapRowToSchool(row));
  }

  async updateSchoolSubscription(schoolId: string, updates: Partial<School>): Promise<void> {
    this.logOperation("SchoolRepository", "updateSchoolSubscription", `schoolId: ${schoolId}`);
    if (!this.isConfigured()) return;
    const client = await this.getClient();
    const { error } = await client
      .from("schools")
      .update(this.mapSchoolToRow(updates))
      .eq("id", schoolId);

    if (error) {
      console.error("Error in updateSchoolSubscription:", error);
      throw error;
    }
  }

  async getInvoicesBySchool(schoolId: string): Promise<BillingInvoice[]> {
    this.logOperation("SchoolRepository", "getInvoicesBySchool", `schoolId: ${schoolId}`);
    if (!this.isConfigured()) return [];
    const client = await this.getClient();
    const { data, error } = await client
      .from("billing_invoices")
      .select("*")
      .eq("school_id", schoolId);

    if (error) {
      console.error("Error in getInvoicesBySchool:", error);
      throw error;
    }
    return (data || []).map(row => this.mapRowToInvoice(row));
  }

  async getHealthScoresBySchool(schoolId: string): Promise<SchoolHealthScore[]> {
    this.logOperation("SchoolRepository", "getHealthScoresBySchool", `schoolId: ${schoolId}`);
    if (!this.isConfigured()) return [];
    const client = await this.getClient();
    const { data, error } = await client
      .from("school_health_scores")
      .select("*")
      .eq("school_id", schoolId);

    if (error) {
      console.error("Error in getHealthScoresBySchool:", error);
      throw error;
    }
    return (data || []).map(row => this.mapRowToHealthScore(row));
  }

  private mapRowToSchool(row: any): School {
    return {
      id: row.id,
      name: row.name,
      code: row.code,
      location: row.location,
      adminEmail: row.admin_email,
      subscriptionPlan: row.subscription_plan || "Basic",
      subscriptionStatus: row.subscription_status || "Trial",
      renewalDate: row.renewal_date,
      expiryDate: row.expiry_date,
      createdAt: row.created_at,
      logoColor: row.logo_color || "#10b981",
      gracePeriodDays: Number(row.grace_period_days || 14),
      discountPercentage: Number(row.discount_percentage || 0),
      promotionalApplied: !!row.promotional_applied,
      isPaused: !!row.is_paused,
      studentLimit: Number(row.student_limit || 1000),
      storageLimitGb: Number(row.storage_limit_gb || 10),
      storageUsedGb: Number(row.storage_used_gb || 0)
    };
  }

  private mapSchoolToRow(school: Partial<School>): any {
    const row: any = {};
    if (school.name !== undefined) row.name = school.name;
    if (school.code !== undefined) row.code = school.code;
    if (school.location !== undefined) row.location = school.location;
    if (school.adminEmail !== undefined) row.admin_email = school.adminEmail;
    if (school.subscriptionPlan !== undefined) row.subscription_plan = school.subscriptionPlan;
    if (school.subscriptionStatus !== undefined) row.subscription_status = school.subscriptionStatus;
    if (school.renewalDate !== undefined) row.renewal_date = school.renewalDate;
    if (school.expiryDate !== undefined) row.expiry_date = school.expiryDate;
    if (school.logoColor !== undefined) row.logo_color = school.logoColor;
    if (school.gracePeriodDays !== undefined) row.grace_period_days = school.gracePeriodDays;
    if (school.discountPercentage !== undefined) row.discount_percentage = school.discountPercentage;
    if (school.promotionalApplied !== undefined) row.promotional_applied = school.promotionalApplied;
    if (school.isPaused !== undefined) row.is_paused = school.isPaused;
    if (school.studentLimit !== undefined) row.student_limit = school.studentLimit;
    if (school.storageLimitGb !== undefined) row.storage_limit_gb = school.storageLimitGb;
    if (school.storageUsedGb !== undefined) row.storage_used_gb = school.storageUsedGb;
    return row;
  }

  private mapRowToInvoice(row: any): BillingInvoice {
    return {
      id: row.id,
      schoolId: row.school_id,
      schoolName: row.school_name,
      invoiceNumber: row.invoice_number,
      amount: Number(row.amount || 0),
      dueDate: row.due_date,
      paidDate: row.paid_date || undefined,
      status: row.status,
      plan: row.plan,
      paymentMethod: row.payment_method || undefined
    };
  }

  private mapRowToHealthScore(row: any): SchoolHealthScore {
    return {
      id: row.id,
      schoolId: row.school_id,
      term: row.term,
      academicYear: row.academic_year,
      overallScore: Number(row.overall_score || 0),
      academicHealth: Number(row.academic_health || 0),
      attendanceHealth: Number(row.attendance_health || 0),
      teacherAttendanceRate: Number(row.teacher_attendance_rate || 0),
      assignmentCompletionRate: Number(row.assignment_completion_rate || 0),
      lessonCompletionRate: Number(row.lesson_completion_rate || 0),
      feeCollectionRate: Number(row.fee_collection_rate || 0),
      behaviourHealth: Number(row.behaviour_health || 0),
      parentEngagementRate: Number(row.parent_engagement_rate || 0),
      teacherRetentionRate: Number(row.teacher_retention_rate || 0),
      studentRetentionRate: Number(row.student_retention_rate || 0),
      curriculumCompletionRate: Number(row.curriculum_completion_rate || 0),
      mockExamReadinessRate: Number(row.mock_exam_readiness_rate || 0),
      interventionSuccessRate: Number(row.intervention_success_rate || 0),
      rating: row.rating || "Good",
      recommendations: typeof row.recommendations === "string" ? JSON.parse(row.recommendations) : (row.recommendations || [])
    };
  }
}
