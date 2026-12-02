import { useEffect } from 'react';
import { Trophy, Clock3, Shield } from 'lucide-react';
import { useGameStore } from '../state/gameStore';
import LeaguePanel from '../components/league/LeaguePanel';
export default function LeaguePage(){
 const{bots,xp,weekStartXP,leagueTier,username,timezone,openLeague,leagueHistory}=useGameStore();
 useEffect(()=>{openLeague();const id=setInterval(openLeague,60000);return()=>clearInterval(id)},[]);
 return <div className="mx-auto max-w-2xl px-4 py-8"><div className="text-center"><Trophy className="mx-auto text-purple" size={70} fill="#F3E5FF"/><p className="mt-4 text-sm font-black uppercase tracking-[.2em] text-purple">Weekly competition</p><h1 className="mt-1 text-4xl font-black">{leagueTier} League</h1><p className="mx-auto mt-2 max-w-md font-semibold text-[#777]">You and 29 simulated learners. Bot XP ticks from each visitor’s learning rhythm—no server job required.</p><div className="mt-4 inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-extrabold"><Clock3 size={18}/>Resets Monday at 00:00 · {timezone}</div></div><div className="mt-8"><LeaguePanel bots={bots} userXP={xp-weekStartXP} tier={leagueTier} username={username}/></div><div className="mt-5 flex items-start gap-3 rounded-2xl bg-surface p-4 text-sm font-semibold text-[#777]"><Shield className="shrink-0 text-blue"/><p>Top ranks promote; the bottom five demote outside Bronze. Promotion pays 50 gems. Your week result is saved automatically.</p></div>{leagueHistory.length>0&&<p className="mt-5 text-center font-bold text-dark-green">Last week: rank #{leagueHistory.at(-1).rank} in {leagueHistory.at(-1).tier}</p>}</div>;
}
