import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://meohpxorhqemjoftcmsr.supabase.co";

const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1lb2hweG9yaHFlbWpvZnRjbXNyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ0MzIwMTcsImV4cCI6MjA5MDAwODAxN30.JOSkH7kK1BlV2L2P23xKlyepfw_UwrHsJxJf4Ja1-Nk";

export const supabase = createClient(supabaseUrl, supabaseKey);