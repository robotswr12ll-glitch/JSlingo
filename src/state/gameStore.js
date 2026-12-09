import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { exerciseXP, lessonXP, levelFromXP } from '../lib/xp';
import { getTimezone, nextStreak, todayIn, mondayIn, dayShift } from '../lib/dates';
import { createCohort, tickBots, rankFor, promotionSize, TIERS } from '../lib/bots';
import { enqueueSync, readQueue } from '../lib/sync';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { DEVICE_MODE_KEY, getInitialDeviceMode } from '../lib/deviceMode';

const ACHIEVEMENTS = [
  ['first-steps','First Steps','Finish your first lesson'], ['week-warrior','Week Warrior','Reach a 7-day streak'],
  ['month-fire','Month of Fire','Reach a 30-day streak'], ['century','Century','Reach a 100-day streak'],
  ['bug-hunter','Bug Hunter','Fix 10 bugs'], ['dom-wizard','DOM Wizard','Finish Unit 3'],
  ['async-ascended','Async Ascended','Finish Unit 4'], ['pancakes','Full Stack of Pancakes','Finish all 20 lessons'],
  ['perfectionist','Perfectionist','Finish 5 perfect lessons'], ['early-bird','Early Bird','Learn before 9am'],
  ['night-owl','Night Owl','Learn after 11pm'], ['comeback','Comeback Kid','Repair a broken streak'],
  ['gem-hoarder','Gem Hoarder','Hold 500 gems'], ['league-champion','League Champion','Finish a league at #1']
];
export const ACHIEVEMENT_CATALOG = ACHIEVEMENTS.map(([id,title,description]) => ({id,title,description}));

function sync(state) {
  if (!state.userId || state.userId === 'local-john') return;
  enqueueSync({ key: `profile-${state.userId}`, table: 'profiles', onConflict: 'id', payload: {
    id: state.userId, username: state.username || null, device_mode: state.deviceMode, timezone: state.timezone, xp: state.xp, gems: state.gems,
    streak_count: state.streak, last_active_date: state.lastActiveDate,
    total_active_days: state.totalActiveDays, streak_freezes: state.streakFreezes,
    hearts: state.hearts, hearts_refill_at: state.heartsRefillAt,
    league_tier: state.leagueTier, pending_repair: state.pendingRepair
  }});
}
function syncNewAchievements(before, state) {
  if (!state.userId || state.userId === 'local-john') return;
  const added = state.achievements.filter(id => !before.includes(id));
  if (added.length) enqueueSync({ key: `achievements-${state.userId}-${added.join('-')}`, table: 'achievements', onConflict: 'user_id,achievement_id', payload: added.map(achievement_id => ({ user_id: state.userId, achievement_id })) });
}
function withAchievements(state) {
  const done = Object.keys(state.completed).length;
  const perfect = Object.values(state.completed).filter(item => item.perfect).length;
  const unit3 = ['u3-l1','u3-l2','u3-l3','u3-l4','u3-r3'].every(id => state.completed[id]);
  const unit4 = ['u4-l1','u4-l2','u4-l3','u4-l4','u4-r4'].every(id => state.completed[id]);
  const hour = Number(new Intl.DateTimeFormat('en-US',{hour:'2-digit',hour12:false,timeZone:state.timezone}).format(new Date()));
  const earned = new Set(state.achievements);
  if (done >= 1) earned.add('first-steps'); if (state.streak >= 7) earned.add('week-warrior');
  if (state.streak >= 30) earned.add('month-fire'); if (state.streak >= 100) earned.add('century');
  if (state.bugsFixed >= 10) earned.add('bug-hunter'); if (unit3) earned.add('dom-wizard');
  if (unit4) earned.add('async-ascended'); if (done >= 20) earned.add('pancakes');
  if (perfect >= 5) earned.add('perfectionist'); if (done && hour < 9) earned.add('early-bird');
  if (done && hour >= 23) earned.add('night-owl'); if (state.gems >= 500) earned.add('gem-hoarder');
  if (state.leagueHistory.some(item => item.rank === 1)) earned.add('league-champion');
  return [...earned];
}

export const useGameStore = create(persist((set, get) => ({
  userId: 'local-john', username: '', profileReady: !isSupabaseConfigured, deviceMode: getInitialDeviceMode(), activeLessonId: null, timezone: getTimezone(), xp: 0, gems: 0,
  streak: 0, lastActiveDate: null, totalActiveDays: 0, streakFreezes: 1,
  hearts: 5, heartsRefillAt: null, completed: {}, achievements: [], activity: {},
  bugsFixed: 0, pendingRepair: null, leagueTier: 'Bronze', leagueHistory: [],
  weekStart: mondayIn(getTimezone()), weekStartXP: 0, bots: createCohort(mondayIn(getTimezone())),
  lastToast: null,

  setUser: user => set(state => ({ userId: user.id, username: state.userId === user.id && state.username ? state.username : user.id === 'local-john' ? '' : user.user_metadata?.username || '', profileReady: user.id === 'local-john' })),
  setUsername: username => { const clean=username.trim(); if(!clean)return; set({username:clean}); sync(get()); },
  setDeviceMode: deviceMode => { if(!['mobile','pc'].includes(deviceMode))return; localStorage.setItem(DEVICE_MODE_KEY,deviceMode); set({deviceMode}); sync(get()); },
  setActiveLesson: activeLessonId => set({activeLessonId}),
  hydrateFromCloud: async (user) => {
    if (!isSupabaseConfigured || !user || user.id === 'local-john') { set({profileReady:true}); return; }
    set({profileReady:false});
    try {
      const [{ data: profile }, { data: lessons }, { data: badges }] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', user.id).single(),
        supabase.from('lesson_progress').select('*').eq('user_id', user.id),
        supabase.from('achievements').select('achievement_id').eq('user_id', user.id)
      ]);
      const local = get(); const hasPending = readQueue().some(event => event.key.includes(user.id)); const hasPendingProfile=readQueue().some(event=>event.key===`profile-${user.id}`);
      const serverCompleted = Object.fromEntries((lessons || []).filter(row => row.status === 'completed').map(row => [row.lesson_id, { perfect: row.perfect, times: row.times_completed, completedAt: row.completed_at, bestScore: row.best_score }]));
      const merged = { ...serverCompleted };
      if (hasPending) Object.keys(local.completed).forEach(id => { if (!merged[id]) merged[id] = local.completed[id]; });
      const next = { userId: user.id, profileReady:true, completed: merged, achievements: [...new Set([...(badges || []).map(row => row.achievement_id), ...(hasPending ? local.achievements : [])])] };
      if (profile && !hasPending) Object.assign(next, { timezone: profile.timezone, xp: profile.xp, gems: profile.gems, streak: profile.streak_count, lastActiveDate: profile.last_active_date, totalActiveDays: profile.total_active_days, streakFreezes: profile.streak_freezes, hearts: profile.hearts, heartsRefillAt: profile.hearts_refill_at, leagueTier: profile.league_tier, pendingRepair: profile.pending_repair });
      if (profile && !hasPendingProfile) Object.assign(next,{username:profile.username||'',deviceMode:profile.device_mode||local.deviceMode});
      set(next); localStorage.setItem(DEVICE_MODE_KEY,next.deviceMode||local.deviceMode);
    } catch { set({userId:user.id,profileReady:true}); }
  },
  refreshHearts: () => {},
  clearToast: () => set({ lastToast: null }),
  wrongAnswer: () => {},
  completeExercise: ({ lessonId, exerciseIndex, firstAttempt, hintTier = 0, kind, practice = false }) => {
    const s = get();
    const gained = exerciseXP({ firstAttempt, hintTier });
    const streakResult = nextStreak({ streak: s.streak, lastActiveDate: s.lastActiveDate, streakFreezes: s.streakFreezes }, s.timezone);
    const today = todayIn(s.timezone);
    const day = s.activity[today] || { xp: 0, exercises: 0, lessons: 0 };
    const activeRepair = s.pendingRepair && s.pendingRepair.deadline >= today ? s.pendingRepair : null;
    const repair = activeRepair ? { ...activeRepair, progress: Math.min(5, activeRepair.progress + 1) } : null;
    const oldLevel = levelFromXP(s.xp).level;
    const newXP = s.xp + gained;
    const levelUp = levelFromXP(newXP).level > oldLevel;
    const next = {
      xp: newXP, gems: s.gems + (levelUp ? 25 : 0), streak: streakResult.streak,
      lastActiveDate: today, streakFreezes: streakResult.freezes,
      totalActiveDays: s.totalActiveDays + (streakResult.newDay ? 1 : 0),
      activity: { ...s.activity, [today]: { ...day, xp: day.xp + gained, exercises: day.exercises + 1 } },
      bugsFixed: s.bugsFixed + (kind === 'find-bug' && firstAttempt ? 1 : 0),
      pendingRepair: repair?.progress >= 5 ? null : repair,
      lastToast: repair?.progress >= 5 ? { title: 'Comeback Kid!', text: `Your ${repair.oldStreak}-day streak is restored.` } : levelUp ? { title: `Level ${levelFromXP(newXP).level}!`, text: 'You earned 25 gems.' } : null
    };
    if (repair?.progress >= 5) { next.streak = repair.oldStreak; next.achievements = [...new Set([...s.achievements,'comeback'])]; }
    if (streakResult.broken >= 7 && !s.pendingRepair) next.pendingRepair = { oldStreak: streakResult.broken, deadline: dayShift(today, 3), progress: 0 };
    set(next); set(state => ({ achievements: withAchievements(state) })); syncNewAchievements(s.achievements, get()); sync(get());
    if (s.userId !== 'local-john') enqueueSync({ key: `exercise-${s.userId}-${lessonId}-${exerciseIndex}`, table: 'exercise_progress', onConflict: 'user_id,lesson_id,exercise_index', payload: { user_id: s.userId, lesson_id: lessonId, exercise_index: exerciseIndex, attempts: firstAttempt ? 1 : 2, solved: true, hints_used: hintTier } });
    if (s.userId !== 'local-john') enqueueSync({ key: `activity-${s.userId}-${today}`, table: 'activity_days', onConflict: 'user_id,day', payload: { user_id: s.userId, day: today, xp_earned: get().activity[today].xp, exercises_done: get().activity[today].exercises } });
    return gained;
  },
  completeLesson: ({ lesson, perfect, practice = false }) => {
    const s = get(); const today = todayIn(s.timezone); const day = s.activity[today] || { xp: 0, exercises: 0, lessons: 0 };
    const previous = s.completed[lesson.id]; const repeat = Boolean(previous);
    const gained = lessonXP({ review: lesson.type === 'review', perfect, firstToday: day.lessons === 0, repeat });
    const oldLevel = levelFromXP(s.xp).level; const newXP = s.xp + gained; const levelUp = levelFromXP(newXP).level > oldLevel;
    const gemsGained = 5 + (perfect ? 20 : 0) + (levelUp ? 25 : 0);
    set({
      xp: newXP, gems: s.gems + gemsGained,
      completed: { ...s.completed, [lesson.id]: { perfect: previous?.perfect || perfect, times: (previous?.times || 0) + 1, completedAt: new Date().toISOString(), bestScore: Math.round((lesson.exercises.length - (perfect ? 0 : 1)) / lesson.exercises.length * 100) } },
      activity: { ...s.activity, [today]: { ...day, xp: day.xp + gained, lessons: day.lessons + 1 } },
      lastToast: levelUp ? { title: `Level ${levelFromXP(newXP).level}!`, text: 'A new level and 25 gems. Nice work.' } : null
    });
    set(state => ({ achievements: withAchievements(state) })); syncNewAchievements(s.achievements, get()); sync(get());
    if (s.userId !== 'local-john') enqueueSync({ key: `lesson-${s.userId}-${lesson.id}`, table: 'lesson_progress', onConflict: 'user_id,lesson_id', payload: { user_id: s.userId, lesson_id: lesson.id, status: 'completed', perfect: previous?.perfect || perfect, completed_at: new Date().toISOString(), times_completed: (previous?.times || 0) + 1 } });
    if (s.userId !== 'local-john') enqueueSync({ key: `activity-${s.userId}-${today}`, table: 'activity_days', onConflict: 'user_id,day', payload: { user_id: s.userId, day: today, xp_earned: get().activity[today].xp, exercises_done: get().activity[today].exercises } });
    return { xp: gained, gems: gemsGained, levelUp };
  },
  buyFreeze: () => { const s=get(); if(s.gems<100 || s.streakFreezes>=2) return false; set({gems:s.gems-100,streakFreezes:s.streakFreezes+1}); sync(get()); return true; },
  claimMondayFreeze: () => { const s=get(); const today=todayIn(s.timezone); if(s.lastFreezeMonday===mondayIn(s.timezone)||s.streakFreezes>=2) return false; set({streakFreezes:s.streakFreezes+1,lastFreezeMonday:mondayIn(s.timezone),claimedDay:today}); sync(get()); return true; },
  openLeague: () => {
    const s=get(); const currentWeek=mondayIn(s.timezone); let state={...s}; let rollover=null;
    if(s.weekStart!==currentWeek){
      const bots=tickBots(s.bots,s.timezone); const rank=rankFor(s.xp-s.weekStartXP,bots); const tierIndex=TIERS.indexOf(s.leagueTier);
      const promoted=rank<=promotionSize(s.leagueTier); const demoted=rank>25&&tierIndex>0;
      const newTier=TIERS[Math.max(0,Math.min(TIERS.length-1,tierIndex+(promoted?1:0)-(demoted?1:0)))];
      const history=[...s.leagueHistory,{week:s.weekStart,rank,xp:s.xp-s.weekStartXP,tier:s.leagueTier}];
      rollover={week:s.weekStart,rank,xp:s.xp-s.weekStartXP,tier:s.leagueTier};
      state={...s,leagueTier:newTier,gems:s.gems+(promoted?50:0),leagueHistory:history,weekStart:currentWeek,weekStartXP:s.xp,bots:createCohort(currentWeek,Math.max(12,(s.xp-s.weekStartXP)/7))};
      state.achievements=withAchievements(state); set(state); syncNewAchievements(s.achievements,get()); sync(get());
    } else { set({bots:s.bots.length===29?tickBots(s.bots,s.timezone):createCohort(currentWeek)}); }
    if(s.userId!=='local-john'){
      if(rollover) enqueueSync({key:`league-week-${s.userId}-${rollover.week}`,table:'league_weeks',onConflict:'user_id,week_start',payload:{user_id:s.userId,week_start:rollover.week,tier:rollover.tier,final_rank:rollover.rank,xp:rollover.xp}});
      const currentBots=get().bots; enqueueSync({key:`league-bots-${s.userId}-${currentWeek}`,table:'league_bots',onConflict:'user_id,week_start,bot_index',payload:currentBots.map((bot,bot_index)=>({user_id:s.userId,week_start:currentWeek,bot_index,name:bot.name,avatar:bot.avatar,personality:bot.personality,daily_rate:bot.dailyRate,week_xp:bot.weekXP}))});
    }
  },
  resetProgress: () => set({xp:0,gems:0,streak:0,lastActiveDate:null,totalActiveDays:0,streakFreezes:1,hearts:5,heartsRefillAt:null,completed:{},achievements:[],activity:{},bugsFixed:0,pendingRepair:null,leagueHistory:[],weekStartXP:0})
}), { name: 'jslingo-game-v1' }));
