import { createClient } from '@supabase/supabase-js';
export const supabaseUrl = 'https://vtusctyelcfiluodxpqb.supabase.co';
const supabaseKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ0dXNjdHllbGNmaWx1b2R4cHFiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4OTg5MTgsImV4cCI6MjA3NDQ3NDkxOH0.a8tGAp2fvKqfQOwYgPDxo52k9UEPW9vmJeAWcSIXRow';
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
