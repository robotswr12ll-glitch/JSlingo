import { NavLink } from 'react-router-dom';
import { Home, Trophy, Dumbbell, UserRound, Braces } from 'lucide-react';
import { levelFromXP } from '../../lib/xp';
import { useGameStore } from '../../state/gameStore';

const items = [{to:'/',label:'Learn',icon:Home},{to:'/league',label:'League',icon:Trophy},{to:'/practice',label:'Practice',icon:Dumbbell},{to:'/profile',label:'Profile',icon:UserRound}];
export default function Sidebar({deviceMode}) {
  const xp = useGameStore(s => s.xp); const level = levelFromXP(xp); const pc=deviceMode==='pc';
  return <>
    <aside className={`fixed inset-y-0 left-0 z-30 w-64 flex-col border-r-2 border-line bg-white px-4 py-6 ${pc?'flex':'hidden'}`}>
      <NavLink to="/" className="mb-7 flex items-center gap-3 px-2" aria-label="DevLingo home"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary text-white"><Braces size={27}/></span><span className="text-2xl font-black tracking-tight text-primary">DevLingo</span></NavLink>
      <nav className="space-y-2" aria-label="Main navigation">{items.map(({to,label,icon:Icon}) => <NavLink key={to} to={to} end={to==='/'} className={({isActive})=>`flex min-h-12 items-center gap-4 rounded-2xl border-2 px-4 text-sm font-black uppercase tracking-wider transition-colors ${isActive?'border-blue/30 bg-blue/10 text-blue':'border-transparent text-[#777] hover:bg-surface hover:text-ink'}`}><Icon size={23}/>{label}</NavLink>)}</nav>
      <div className="mt-auto rounded-2xl bg-[#101D2C] p-4 text-white">
        <div className="flex items-end justify-between"><div><p className="text-xs font-black uppercase tracking-widest text-[#9BB1C5]">Full-stack explorer</p><p className="mt-1 text-2xl font-black">Level {level.level}</p></div><span className="font-mono text-sm text-yellow">{xp} XP</span></div>
        <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-[#2A3A49]"><div className="h-full rounded-full bg-blue transition-[width]" style={{width:`${level.percent}%`}}/></div>
        <p className="mt-2 text-xs font-bold text-[#C7D5E1]">{level.current} / {level.required} to next level</p>
      </div>
    </aside>
    <nav className={`fixed inset-x-0 bottom-0 z-40 grid-cols-4 border-t-2 border-line bg-white px-2 pb-[max(8px,env(safe-area-inset-bottom))] pt-2 ${pc?'hidden':'grid'}`} aria-label="Mobile navigation">{items.map(({to,label,icon:Icon}) => <NavLink key={to} to={to} end={to==='/'} className={({isActive})=>`flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-black uppercase ${isActive?'text-blue':'text-[#777]'}`}><Icon size={24}/>{label}</NavLink>)}</nav>
  </>;
}
