import { TeacherRepository } from "../supabase/repositories/TeacherRepository";
import { Teacher, TeacherPerformanceMetrics } from "../types";

export class TeacherService {
  private teacherRepo = new TeacherRepository();

  async getTeachers(schoolId: string): Promise<Teacher[]> {
    try {
      return await this.teacherRepo.getTeachersBySchool(schoolId);
    } catch (e) {
      console.error("[TeacherService] getTeachers error:", e);
      throw e;
    }
  }

  async getPerformanceDashboard(schoolId: string): Promise<TeacherPerformanceMetrics[]> {
    try {
      return await this.teacherRepo.getPerformanceMetrics(schoolId);
    } catch (e) {
      console.error("[TeacherService] getPerformanceDashboard error:", e);
      throw e;
    }
  }
}
