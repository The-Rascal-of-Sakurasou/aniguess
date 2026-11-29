import { createClient } from "https://esm.sh/@supabase/supabase-js@2.119.2";

export const supabase = createClient(
  "https://ztyngkrthfwtguuoxrwg.supabase.co",
  "sb_publishable_RY24JDRa3RjxyO55TS8TxA_DGcLIdV1",
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  }
);
