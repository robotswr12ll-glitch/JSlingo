export function exerciseXP({ firstAttempt, hintTier = 0 }) {
  if (hintTier >= 3) return 0;
  const base = firstAttempt ? 2 : 1;
  return Math.max(0, base - (hintTier === 2 ? 1 : 0));
}

export function lessonXP({ review = false, perfect = false, firstToday = false, repeat = false }) {
  let total = repeat ? Math.max(5, Math.floor((review ? 15 : 10) / 2)) : (review ? 15 : 10);
  if (perfect) total += 5;
  if (firstToday) total += 5;
  return total;
}

export function levelFromXP(xp) {
  let level = 1;
  let floor = 0;
  while (xp >= floor + 100 * level) { floor += 100 * level; level += 1; }
  const required = 100 * level;
  return { level, floor, required, current: xp - floor, percent: Math.min(100, ((xp - floor) / required) * 100) };
}
