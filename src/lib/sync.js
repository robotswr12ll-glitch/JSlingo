import { supabase, isSupabaseConfigured } from './supabase';

const KEY = 'jslingo-sync-queue';
export const readQueue = () => JSON.parse(localStorage.getItem(KEY) || '[]');
export function enqueueSync(event) {
  const queue = readQueue().filter(item => item.key !== event.key);
  queue.push({ ...event, queuedAt: Date.now() });
  localStorage.setItem(KEY, JSON.stringify(queue));
  window.dispatchEvent(new Event('jslingo-sync-change'));
  if (navigator.onLine) flushSync();
}
export async function flushSync() {
  if (!isSupabaseConfigured || !navigator.onLine || !readQueue().length) return;
  const remaining = [];
  for (const event of readQueue()) {
    try {
      const { error } = await supabase.from(event.table).upsert(event.payload, { onConflict: event.onConflict });
      if (error) throw error;
    } catch { remaining.push(event); }
  }
  localStorage.setItem(KEY, JSON.stringify(remaining));
  window.dispatchEvent(new Event('jslingo-sync-change'));
}
if (typeof window !== 'undefined') window.addEventListener('online', flushSync);
