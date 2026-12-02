import { useEffect, useState } from 'react';
import { Flame, Gem, Heart, Infinity, WifiOff } from 'lucide-react';
import { useGameStore } from '../../state/gameStore';
import { readQueue } from '../../lib/sync';
import HeartsModal from '../common/HeartsModal';

export default function TopBar() {
  const {streak,gems} = useGameStore();
  const [heartsOpen,setHeartsOpen]=useState(false);
  const [pending,setPending]=useState(readQueue().length);
  useEffect(()=>{const sync=()=>setPending(readQueue().length);window.addEventListener('jslingo-sync-change',sync);return()=>window.removeEventListener('jslingo-sync-change',sync)},[]);
  return <>
    <header className="sticky top-0 z-20 flex min-h-16 items-center justify-end gap-1 border-b-2 border-line bg-white/95 px-4 backdrop-blur md:gap-3 md:px-8">
      {pending>0&&<span className="mr-auto flex items-center gap-1 text-xs font-bold text-[#777]"><WifiOff size={16}/>{pending} saved locally</span>}
      <div className="stat-chip text-orange" title="Current streak"><Flame size={23} fill="currentColor"/>{streak}</div>
      <div className="stat-chip text-[#D69E00]" title="Gems"><Gem size={22} fill="#FFC800"/>{gems}</div>
      <button type="button" onClick={()=>setHeartsOpen(true)} className="stat-chip text-red hover:bg-red/5" aria-label="Unlimited hearts. Learn without limits"><Heart size={23} fill="currentColor"/><Infinity size={22} strokeWidth={3}/></button>
    </header>
    {heartsOpen&&<HeartsModal onClose={()=>setHeartsOpen(false)}/>}
  </>;
}
