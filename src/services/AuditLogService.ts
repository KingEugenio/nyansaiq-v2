import { AuditLogRepository } from "../supabase/repositories/AuditLogRepository";
import { AuditLog } from "../types";

export class AuditLogService {
  private auditRepo = new AuditLogRepository();

  async getLogs(schoolId: string): Promise<AuditLog[]> {
    try {
      return await this.auditRepo.getAuditLogs(schoolId);
    } catch (e) {
      console.error("[AuditLogService] getLogs error:", e);
      throw e;
    }
  }

  async writeLog(schoolId: string, userEmail: string, action: string, details: string): Promise<AuditLog> {
    try {
      const log: Omit<AuditLog, "id"> = {
        schoolId,
        userEmail,
        action,
        timestamp: new Date().toISOString(),
        details
      };
      return await this.auditRepo.createAuditLog(log);
    } catch (e) {
      console.error("[AuditLogService] writeLog error:", e);
      throw e;
    }
  }
}
