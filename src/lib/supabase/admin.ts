import { createClient } from "@supabase/supabase-js";
import {
  getPublicSupabaseUrl,
  getSupabaseServiceRoleKey,
} from "./env";

export function createSupabaseAdminClient() {
  return createClient(getPublicSupabaseUrl(), getSupabaseServiceRoleKey(), {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
