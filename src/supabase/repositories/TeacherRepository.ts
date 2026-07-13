import { BaseRepository } from "./BaseRepository";
import { Teacher, TeacherPerformanceMetrics } from "../../types";

export class TeacherRepository extends BaseRepository {
  async getTeachersBySchool(schoolId: string): Promise<Teacher[]> {
    this.logOperation("TeacherRepository", "getTeachersBySchool", `schoolId: ${schoolId}`);
    if (!this.isConfigured()) return [];
    const client = await this.getClient();
    const { data, error } = await client
      .from("teachers")
      .select("*")
      .eq("school_id", schoolId);

    if (error) {
      console.error("Error in getTeachersBySchool:", error);
      throw error;
    }
    return (data || []).map(row => this.mapRowToTeacher(row));
  }

  async createTeacher(teacher: Omit<Teacher, "id">): Promise<Teacher> {
    this.logOperation("TeacherRepository", "createTeacher", `Name: ${teacher.name}`);
    if (!this.isConfigured()) {
      return { ...teacher, id: `tch-${Date.now()}` } as Teacher;
    }
    const client = await this.getClient();
    const { data, error } = await client
      .from("teachers")
      .insert([this.mapTeacherToRow(teacher)])
      .select()
      .single();

    if (error) {
      console.error("Error in createTeacher:", error);
      throw error;
    }
    return this.mapRowToTeacher(data);
  }

  async getPerformanceMetrics(schoolId: string): Promise<TeacherPerformanceMetrics[]> {
    this.logOperation("TeacherRepository", "getPerformanceMetrics", `schoolId: ${schoolId}`);
    if (!this.isConfigured()) return [];
    const client = await this.getClient();
    const { data, error } = await client
      .from("teacher_performance_metrics")
      .select("*")
      .eq("school_id", schoolId);

    if (error) {
      console.error("Error in getPerformanceMetrics:", error);
      throw error;
    }
    return (data || []).map(row => this.mapRowToPerformanceMetrics(row));
  }

  private mapRowToTeacher(row: any): Teacher {
    return {
      id: row.id,
      schoolId: row.school_id,
      branchId: row.branch_id || "branch-1",
      name: row.name,
      code: row.code,
      email: row.email,
      phone: row.phone,
      specialization: row.specialization,
      attendanceRate: Number(row.attendance_rate || 0),
      leaveStatus: row.leave_status || "Active",
      department: row.department || undefined
    };
  }

  private mapTeacherToRow(teacher: Partial<Teacher>): any {
    const row: any = {};
    if (teacher.schoolId !== undefined) row.school_id = teacher.schoolId;
    if (teacher.branchId !== undefined) row.branch_id = teacher.branchId;
    if (teacher.name !== undefined) row.name = teacher.name;
    if (teacher.code !== undefined) row.code = teacher.code;
    if (teacher.email !== undefined) row.email = teacher.email;
    if (teacher.phone !== undefined) row.phone = teacher.phone;
    if (teacher.specialization !== undefined) row.specialization = teacher.specialization;
    if (teacher.attendanceRate !== undefined) row.attendance_rate = teacher.attendanceRate;
    if (teacher.leaveStatus !== undefined) row.leave_status = teacher.leaveStatus;
    if (teacher.department !== undefined) row.department = teacher.department;
    return row;
  }

  private mapRowToPerformanceMetrics(row: any): TeacherPerformanceMetrics {
    return {
      id: row.id,
      teacherId: row.teacher_id,
      teacherName: row.teacher_name,
      schoolId: row.school_id,
      term: row.term,
      academicYear: row.academic_year,
      averageStudentImprovement: Number(row.average_student_improvement || 0),
      averageExamPerformance: Number(row.average_exam_performance || 0),
      attendanceRate: Number(row.attendance_rate || 0),
      lessonCompletionRate: Number(row.lesson_completion_rate || 0),
      assignmentCompletionRate: Number(row.assignment_completion_rate || 0),
      studentEngagementRate: Number(row.student_engagement_rate || 0),
      parentCommunicationCount: Number(row.parent_communication_count || 0),
      homeworkSubmissionRate: Number(row.homework_submission_rate || 0),
      predictedStudentPassRate: Number(row.predicted_student_pass_rate || 0),
      interventionSuccessRate: Number(row.intervention_success_rate || 0),
      professionalDevelopmentCount: Number(row.professional_development_count || 0),
      aiRecommendations: typeof row.ai_recommendations === "string" ? JSON.parse(row.ai_recommendations) : (row.ai_recommendations || [])
    };
  }
}
