import { SchoolRepository } from "../supabase/repositories/SchoolRepository";
import { School, BillingInvoice, SchoolHealthScore } from "../types";

export class SchoolService {
  private schoolRepo = new SchoolRepository();

  async getSchools(): Promise<School[]> {
    try {
      return await this.schoolRepo.getSchools();
    } catch (e) {
      console.error("[SchoolService] getSchools error:", e);
      throw e;
    }
  }

  async getBillingInvoices(schoolId: string): Promise<BillingInvoice[]> {
    try {
      return await this.schoolRepo.getInvoicesBySchool(schoolId);
    } catch (e) {
      console.error("[SchoolService] getBillingInvoices error:", e);
      throw e;
    }
  }

  async getHealthDashboard(schoolId: string): Promise<SchoolHealthScore[]> {
    try {
      return await this.schoolRepo.getHealthScoresBySchool(schoolId);
    } catch (e) {
      console.error("[SchoolService] getHealthDashboard error:", e);
      throw e;
    }
  }

  async updateSubscription(schoolId: string, updates: Partial<School>): Promise<void> {
    try {
      await this.schoolRepo.updateSchoolSubscription(schoolId, updates);
    } catch (e) {
      console.error("[SchoolService] updateSubscription error:", e);
      throw e;
    }
  }
}
