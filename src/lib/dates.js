import { formatInTimeZone } from 'date-fns-tz';
import { addDays, differenceInCalendarDays, parseISO } from 'date-fns';

export const getTimezone = () => Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
export const todayIn = (timezone, date = new Date()) => formatInTimeZone(date, timezone, 'yyyy-MM-dd');
export const dayShift = (day, amount) => {
  const shifted = addDays(parseISO(`${day}T12:00:00Z`), amount);
  return shifted.toISOString().slice(0, 10);
};
export const daysBetween = (from, to) => differenceInCalendarDays(parseISO(`${to}T12:00:00Z`), parseISO(`${from}T12:00:00Z`));

export function nextStreak(profile, timezone, now = new Date()) {
  const today = todayIn(timezone, now);
  const last = profile.lastActiveDate;
  if (last === today) return { streak: profile.streak, lastActiveDate: today, freezes: profile.streakFreezes, newDay: false, broken: 0 };
  if (!last) return { streak: 1, lastActiveDate: today, freezes: profile.streakFreezes, newDay: true, broken: 0 };
  const gap = daysBetween(last, today);
  if (gap === 1) return { streak: profile.streak + 1, lastActiveDate: today, freezes: profile.streakFreezes, newDay: true, broken: 0 };
  if (gap === 2 && profile.streakFreezes > 0) {
    return { streak: profile.streak + 1, lastActiveDate: today, freezes: profile.streakFreezes - 1, newDay: true, broken: 0 };
  }
  return { streak: 1, lastActiveDate: today, freezes: profile.streakFreezes, newDay: true, broken: profile.streak };
}

export function mondayIn(timezone, date = new Date()) {
  const today = todayIn(timezone, date);
  const weekday = formatInTimeZone(date, timezone, 'i');
  return dayShift(today, 1 - Number(weekday));
}

export function refillHearts(hearts, refillAt, now = Date.now()) {
  if (hearts >= 5) return { hearts: 5, refillAt: null };
  if (!refillAt) return { hearts, refillAt: new Date(now + 30 * 60 * 1000).toISOString() };
  let current = new Date(refillAt).getTime();
  let value = hearts;
  while (value < 5 && current <= now) { value += 1; current += 30 * 60 * 1000; }
  return { hearts: value, refillAt: value >= 5 ? null : new Date(current).toISOString() };
}
