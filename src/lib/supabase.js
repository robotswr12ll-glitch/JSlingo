import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const isSupabaseConfigured = Boolean(url && key && !url.includes('your-project'));
export const supabase = isSupabaseConfigured ? createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }) : null;
export const LOCAL_USER = { id: 'local-john', email: 'john@local.preview', user_metadata: { username: 'John' } };

export function authErrorMessage(error) {
  const message = (error?.error_description || error?.message || '').toLowerCase();
  if (/already registered|already exists|user already exists/.test(message)) return 'Email already exists. Log in instead.';
  if (/invalid login credentials|invalid email or password/.test(message)) return 'Wrong password or email address.';
  if (/email not confirmed/.test(message)) return 'Confirm your email address before logging in.';
  if (/too many requests|rate limit/.test(message)) return 'Too many attempts. Wait a moment and try again.';
  if (/failed to fetch|networkerror|load failed/.test(message)) return 'Unable to reach Supabase. Check your connection and project URL.';
  if (/password/.test(message)) return error.message;
  return error?.message || 'Authentication failed. Please try again.';
}

export async function signInWithEmail(email, password) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  } catch (error) { throw new Error(authErrorMessage(error)); }
}

export async function signUpWithEmail(email, password, username) {
  try {
    const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { username } } });
    if (error) throw error;
    if (data.session && data.user) {
      const { error: profileError } = await supabase.from('profiles').upsert({ id: data.user.id, username }, { onConflict: 'id' });
      if (profileError) throw new Error('Account created, but the profile could not be saved. Try logging in again.');
    }
    return data;
  } catch (error) { throw new Error(authErrorMessage(error)); }
}
