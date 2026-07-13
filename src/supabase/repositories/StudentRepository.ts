import { BaseRepository } from "./BaseRepository";
import { Student, StudentIntervention, CustomSubject } from "../../types";

export class StudentRepository extends BaseRepository {
  async getStudentsBySchool(schoolId: string): Promise<Student[]> {
    this.logOperation("StudentRepository", "getStudentsBySchool", `schoolId: ${schoolId}`);
    if (!this.isConfigured()) {
      return []; // Falls back to service tier in memory cache
    }
    const client = await this.getClient();
    const { data, error } = await client
      .from("students")
      .select("*")
      .eq("school_id", schoolId);

    if (error) {
      console.error("Error in getStudentsBySchool:", error);
      throw error;
    }
    return (data || []).map(row => this.mapRowToStudent(row));
  }

  async createStudent(student: Omit<Student, "id">): Promise<Student> {
    this.logOperation("StudentRepository", "createStudent", `Name: ${student.name}`);
    if (!this.isConfigured()) {
      return { ...student, id: `st-${Date.now()}` } as Student;
    }
    const client = await this.getClient();
    const { data, error } = await client
      .from("students")
      .insert([this.mapStudentToRow(student)])
      .select()
      .single();

    if (error) {
      console.error("Error in createStudent:", error);
      throw error;
    }
    return this.mapRowToStudent(data);
  }

  async updateStudent(id: string, updates: Partial<Student>): Promise<void> {
    this.logOperation("StudentRepository", "updateStudent", `id: ${id}`);
    if (!this.isConfigured()) return;
    const client = await this.getClient();
    const { error } = await client
      .from("students")
      .update(this.mapStudentToRow(updates))
      .eq("id", id);

    if (error) {
      console.error("Error in updateStudent:", error);
      throw error;
    }
  }

  async getInterventionsBySchool(schoolId: string): Promise<StudentIntervention[]> {
    this.logOperation("StudentRepository", "getInterventionsBySchool", `schoolId: ${schoolId}`);
    if (!this.isConfigured()) return [];
    const client = await this.getClient();
    const { data, error } = await client
      .from("student_interventions")
      .select("*")
      .eq("school_id", schoolId);

    if (error) {
      console.error("Error in getInterventionsBySchool:", error);
      throw error;
    }
    return (data || []).map(row => this.mapRowToIntervention(row));
  }

  async createIntervention(intervention: StudentIntervention): Promise<StudentIntervention> {
    this.logOperation("StudentRepository", "createIntervention", `Student: ${intervention.studentName}`);
    if (!this.isConfigured()) return intervention;
    const client = await this.getClient();
    const { error } = await client
      .from("student_interventions")
      .insert([this.mapInterventionToRow(intervention)]);

    if (error) {
      console.error("Error in createIntervention:", error);
      throw error;
    }
    return intervention;
  }

  async updateIntervention(id: string, updates: Partial<StudentIntervention>): Promise<void> {
    this.logOperation("StudentRepository", "updateIntervention", `id: ${id}`);
    if (!this.isConfigured()) return;
    const client = await this.getClient();
    const { error } = await client
      .from("student_interventions")
      .update(this.mapInterventionToRow(updates))
      .eq("id", id);

    if (error) {
      console.error("Error in updateIntervention:", error);
      throw error;
    }
  }

  // --- Map database rows to TypeScript interfaces ---

  private mapRowToStudent(row: any): Student {
    return {
      id: row.id,
      schoolId: row.school_id,
      branchId: row.branch_id || "branch-1",
      name: row.name,
      indexNumber: row.index_number,
      grade: row.grade,
      guardianName: row.guardian_name,
      guardianPhone: row.guardian_phone || "",
      guardianEmail: row.guardian_email || "",
      attendancePercentage: Number(row.attendance_percentage || 0),
      feeBalance: Number(row.fee_balance || 0),
      predictedAggregate: row.predicted_aggregate ? Number(row.predicted_aggregate) : undefined,
      riskLevel: row.risk_level,
      behavioralRating: row.behavioral_rating || "Satisfactory",
      isAtRisk: !!row.is_at_risk,
      scores: typeof row.scores === "string" ? JSON.parse(row.scores) : (row.scores || {}),
      classGroup: row.class_group || undefined,
      department: row.department || undefined
    };
  }

  private mapStudentToRow(student: Partial<Student>): any {
    const row: any = {};
    if (student.schoolId !== undefined) row.school_id = student.schoolId;
    if (student.branchId !== undefined) row.branch_id = student.branchId;
    if (student.name !== undefined) row.name = student.name;
    if (student.indexNumber !== undefined) row.index_number = student.indexNumber;
    if (student.grade !== undefined) row.grade = student.grade;
    if (student.guardianName !== undefined) row.guardian_name = student.guardianName;
    if (student.guardianPhone !== undefined) row.guardian_phone = student.guardianPhone;
    if (student.guardianEmail !== undefined) row.guardian_email = student.guardianEmail;
    if (student.attendancePercentage !== undefined) row.attendance_percentage = student.attendancePercentage;
    if (student.feeBalance !== undefined) row.fee_balance = student.feeBalance;
    if (student.predictedAggregate !== undefined) row.predicted_aggregate = student.predictedAggregate;
    if (student.riskLevel !== undefined) row.risk_level = student.riskLevel;
    if (student.behavioralRating !== undefined) row.behavioral_rating = student.behavioralRating;
    if (student.isAtRisk !== undefined) row.is_at_risk = student.isAtRisk;
    if (student.scores !== undefined) row.scores = JSON.stringify(student.scores);
    if (student.classGroup !== undefined) row.class_group = student.classGroup;
    if (student.department !== undefined) row.department = student.department;
    return row;
  }

  private mapRowToIntervention(row: any): StudentIntervention {
    return {
      id: row.id,
      schoolId: row.school_id,
      studentId: row.student_id,
      studentName: row.student_name,
      grade: row.grade,
      riskLevel: row.risk_level,
      predictedBECEAggregate: Number(row.predicted_bece_aggregate || 0),
      confidenceScore: Number(row.confidence_score || 0),
      weakestSubjects: typeof row.weakest_subjects === "string" ? JSON.parse(row.weakest_subjects) : (row.weakest_subjects || []),
      strongestSubjects: typeof row.strongest_subjects === "string" ? JSON.parse(row.strongest_subjects) : (row.strongest_subjects || []),
      learningPattern: row.learning_pattern,
      recommendedActions: typeof row.recommended_actions === "string" ? JSON.parse(row.recommended_actions) : (row.recommended_actions || []),
      timeline: typeof row.timeline === "string" ? JSON.parse(row.timeline) : (row.timeline || {}),
      outcomesHistory: typeof row.outcomes_history === "string" ? JSON.parse(row.outcomes_history) : (row.outcomes_history || []),
      status: row.status,
      administratorAssistanceRequested: !!row.administrator_assistance_requested,
      assistanceRequestNotes: row.assistance_request_notes
    };
  }

  private mapInterventionToRow(intervention: Partial<StudentIntervention>): any {
    const row: any = {};
    if (intervention.schoolId !== undefined) row.school_id = intervention.schoolId;
    if (intervention.studentId !== undefined) row.student_id = intervention.studentId;
    if (intervention.studentName !== undefined) row.student_name = intervention.studentName;
    if (intervention.grade !== undefined) row.grade = intervention.grade;
    if (intervention.riskLevel !== undefined) row.risk_level = intervention.riskLevel;
    if (intervention.predictedBECEAggregate !== undefined) row.predicted_bece_aggregate = intervention.predictedBECEAggregate;
    if (intervention.confidenceScore !== undefined) row.confidence_score = intervention.confidenceScore;
    if (intervention.weakestSubjects !== undefined) row.weakest_subjects = JSON.stringify(intervention.weakestSubjects);
    if (intervention.strongestSubjects !== undefined) row.strongest_subjects = JSON.stringify(intervention.strongestSubjects);
    if (intervention.learningPattern !== undefined) row.learning_pattern = intervention.learningPattern;
    if (intervention.recommendedActions !== undefined) row.recommended_actions = JSON.stringify(intervention.recommendedActions);
    if (intervention.timeline !== undefined) row.timeline = JSON.stringify(intervention.timeline);
    if (intervention.outcomesHistory !== undefined) row.outcomes_history = JSON.stringify(intervention.outcomesHistory);
    if (intervention.status !== undefined) row.status = intervention.status;
    if (intervention.administratorAssistanceRequested !== undefined) row.administrator_assistance_requested = intervention.administratorAssistanceRequested;
    if (intervention.assistanceRequestNotes !== undefined) row.assistance_request_notes = intervention.assistanceRequestNotes;
    return row;
  }
}
