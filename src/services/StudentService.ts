import { StudentRepository } from "../supabase/repositories/StudentRepository";
import { Student, StudentIntervention } from "../types";

export class StudentService {
  private studentRepo = new StudentRepository();

  async getStudents(schoolId: string, search: string = ""): Promise<Student[]> {
    try {
      const students = await this.studentRepo.getStudentsBySchool(schoolId);
      if (search.trim()) {
        const query = search.toLowerCase();
        return students.filter(
          s => s.name.toLowerCase().includes(query) || s.indexNumber.toLowerCase().includes(query)
        );
      }
      return students;
    } catch (e) {
      console.error("[StudentService] getStudents error:", e);
      throw e;
    }
  }

  async updateStudentScores(
    studentId: string, 
    subject: "Mathematics" | "IntegratedScience" | "EnglishLanguage" | "SocialStudies", 
    field: "f1" | "f2" | "f3Mock", 
    score: number,
    allStudents: Student[] // fallback cache
  ): Promise<Student> {
    try {
      // Validate inputs
      if (score < 0 || score > 100) {
        throw new Error("Academic marks must be strictly between 0 and 100.");
      }

      const student = allStudents.find(s => s.id === studentId);
      if (!student) {
        throw new Error(`Student with id ${studentId} not found`);
      }

      // Deep copy and apply update
      const updatedScores = { ...student.scores };
      updatedScores[subject] = { ...updatedScores[subject], [field]: score };

      const updates: Partial<Student> = { scores: updatedScores };
      
      // Compute automatic aggregate and risk level based on newly saved scores
      const recentExamScore = updatedScores[subject].f3Mock || updatedScores[subject].f2 || updatedScores[subject].f1;
      if (recentExamScore < 50) {
        updates.isAtRisk = true;
        updates.riskLevel = "High Risk";
      } else if (recentExamScore < 65) {
        updates.riskLevel = "Medium Risk";
      } else {
        updates.riskLevel = "Low Risk";
      }

      await this.studentRepo.updateStudent(studentId, updates);
      return { ...student, ...updates };
    } catch (e) {
      console.error("[StudentService] updateStudentScores error:", e);
      throw e;
    }
  }

  async getInterventionPlans(schoolId: string): Promise<StudentIntervention[]> {
    try {
      return await this.studentRepo.getInterventionsBySchool(schoolId);
    } catch (e) {
      console.error("[StudentService] getInterventionPlans error:", e);
      throw e;
    }
  }

  async createInterventionPlan(plan: StudentIntervention): Promise<StudentIntervention> {
    try {
      return await this.studentRepo.createIntervention(plan);
    } catch (e) {
      console.error("[StudentService] createInterventionPlan error:", e);
      throw e;
    }
  }

  async updateInterventionPlan(id: string, updates: Partial<StudentIntervention>): Promise<void> {
    try {
      await this.studentRepo.updateIntervention(id, updates);
    } catch (e) {
      console.error("[StudentService] updateInterventionPlan error:", e);
      throw e;
    }
  }
}
