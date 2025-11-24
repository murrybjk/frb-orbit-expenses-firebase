
import { createClient } from '@supabase/supabase-js';

// Your Supabase Project URL
const SUPABASE_URL = 'https://rsvalqamtqvuihxkcdck.supabase.co'; 

// Your Supabase Anon Key (Public)
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJzdmFscWFtdHF2dWloeGtjZGNrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM1Njc2MDIsImV4cCI6MjA3OTE0MzYwMn0.Z8mAc_sOfddvicpoX6yzsZZUL-slNaIOtVR6uNoe9ho'; 

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
