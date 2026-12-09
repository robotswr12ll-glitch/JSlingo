import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Flame, Gem, Heart, Infinity, UserRound, WifiOff } from 'lucide-react';
import { useGameStore } from '../../state/gameStore';
import { readQueue } from '../../lib/sync';
import HeartsModal from '../common/HeartsModal';

export default function TopBar() {
  const {streak,gems,username} = useGameStore();
  const [heartsOpen,setHeartsOpen]=useState(false);
  const [pending,setPending]=useState(readQueue().length);
  useEffect(()=>{const sync=()=>setPending(readQueue().length);window.addEventListener('jslingo-sync-change',sync);return()=>window.removeEventListener('jslingo-sync-change',sync)},[]);
  return <>
    <header className="sticky top-0 z-20 flex min-h-16 items-center justify-end gap-1 border-b-2 border-line bg-white/95 px-3 backdrop-blur md:gap-3 md:px-8">
      <div className="mr-auto flex min-w-0 items-center gap-2"><NavLink to="/profile" className="flex min-h-11 min-w-0 items-center gap-2 rounded-xl px-2 font-black text-ink hover:bg-surface" aria-label={`Profile: ${username||'set display name'}`}><UserRound className="shrink-0 text-blue" size={21}/><span className="hidden max-w-36 truncate sm:inline">{username||'Set name'}</span></NavLink>{pending>0&&<span className="hidden items-center gap-1 text-xs font-bold text-[#777] lg:flex"><WifiOff size={16}/>{pending} saved locally</span>}</div>
      <div className="stat-chip text-orange" title="Current streak"><Flame size={23} fill="currentColor"/>{streak}</div>
      <div className="stat-chip text-[#D69E00]" title="Gems"><Gem size={22} fill="#FFC800"/>{gems}</div>
      <button type="button" onClick={()=>setHeartsOpen(true)} className="stat-chip text-red hover:bg-red/5" aria-label="Unlimited hearts. Learn without limits"><Heart size={23} fill="currentColor"/><Infinity size={22} strokeWidth={3}/></button>
    </header>
    {heartsOpen&&<HeartsModal onClose={()=>setHeartsOpen(false)}/>}
  </>;
}
