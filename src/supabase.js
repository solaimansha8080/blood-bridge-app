import { createClient } from "@supabase/supabase-js";

// Values come from the .env file (copy .env.example to .env).
// The anon key is safe in the browser because Row Level Security protects the data.
export const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);
