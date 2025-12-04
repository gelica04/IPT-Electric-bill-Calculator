// config.js
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

export const SUPABASE_URL = 'https://dtjjyndecvovgmysnxae.supabase.co';
export const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0amp5bmRlY3ZvdmdteXNueGFlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ3MDk0NTksImV4cCI6MjA4MDI4NTQ1OX0.sY2GFasPloLfvLhMiOp6S8vKNYcSCHA55jR0jn-TxeI';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);