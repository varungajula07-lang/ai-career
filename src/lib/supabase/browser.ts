import { createBrowserClient } from "@supabase/ssr";
import { getPublicSupabaseAnonKey, getPublicSupabaseUrl } from "./env";

export function createSupabaseBrowserClient() {
  return createBrowserClient(
    getPublicSupabaseUrl(),
    getPublicSupabaseAnonKey(),
  );
}
