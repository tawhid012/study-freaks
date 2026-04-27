// Supabase Configuration for StudyFreaks
const SUPABASE_URL = "https://qhbfcinwtjzmpvajpqmc.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFoYmZjaW53dGp6bXB2YWpwcW1jIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY2MTAxMjAsImV4cCI6MjA5MjE4NjEyMH0._hgCS0YX-0NgQM91M7aYQOw98_e0PJbW_IbfADsATho";

// Initialize the Supabase client
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
