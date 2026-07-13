import { createClient } from "@supabase/supabase-js";

const metaEnv = (import.meta as any).env || {};

const supabaseUrl = metaEnv.VITE_SUPABASE_URL || process.env?.SUPABASE_URL || "https://your-project.supabase.co";
const supabaseAnonKey = metaEnv.VITE_SUPABASE_ANON_KEY || process.env?.SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mock";

// Initialize the standard Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const isSupabaseConfigured = () => {
  const url = metaEnv.VITE_SUPABASE_URL || process.env?.SUPABASE_URL;
  const key = metaEnv.VITE_SUPABASE_ANON_KEY || process.env?.SUPABASE_ANON_KEY;
  return !!(url && key);
};
