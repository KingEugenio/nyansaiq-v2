import { BaseRepository } from "./BaseRepository";
import { AuditLog } from "../../types";

export class AuditLogRepository extends BaseRepository {
  async getAuditLogs(schoolId: string): Promise<AuditLog[]> {
    this.logOperation("AuditLogRepository", "getAuditLogs", `schoolId: ${schoolId}`);
    if (!this.isConfigured()) return [];
    const client = await this.getClient();
    const { data, error } = await client
      .from("audit_logs")
      .select("*")
      .eq("school_id", schoolId)
      .order("timestamp", { ascending: false });

    if (error) {
      console.error("Error fetching audit logs:", error);
      throw error;
    }
    return (data || []).map(row => this.mapRowToAuditLog(row));
  }

  async createAuditLog(log: Omit<AuditLog, "id">): Promise<AuditLog> {
    this.logOperation("AuditLogRepository", "createAuditLog", `Action: ${log.action}`);
    if (!this.isConfigured()) {
      return { ...log, id: `audit-${Date.now()}` } as AuditLog;
    }
    const client = await this.getClient();
    const { data, error } = await client
      .from("audit_logs")
      .insert([{
        school_id: log.schoolId,
        user_email: log.userEmail,
        action: log.action,
        timestamp: log.timestamp,
        details: log.details
      }])
      .select()
      .single();

    if (error) {
      console.error("Error creating audit log:", error);
      throw error;
    }
    return this.mapRowToAuditLog(data);
  }

  private mapRowToAuditLog(row: any): AuditLog {
    return {
      id: row.id,
      schoolId: row.school_id,
      userEmail: row.user_email,
      action: row.action,
      timestamp: row.timestamp,
      details: row.details
    };
  }
}
