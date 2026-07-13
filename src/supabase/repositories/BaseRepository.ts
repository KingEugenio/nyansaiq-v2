import { supabase, isSupabaseConfigured } from "../supabaseClient";

export class BaseRepository {
  protected isConfigured(): boolean {
    return isSupabaseConfigured();
  }

  protected async getClient() {
    return supabase;
  }

  /**
   * Log operations to maintain enterprise visibility
   */
  protected logOperation(repoName: string, action: string, details: string) {
    console.log(`[Repository:${repoName}] - Action: ${action} - Details: ${details}`);
  }
}
