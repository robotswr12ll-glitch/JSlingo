import { Check, LockKeyhole, Star, Dumbbell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { isLessonUnlocked } from '../../data/curriculum';
import { useGameStore } from '../../state/gameStore';
export default function LessonNode({lesson,index,offset}){
 const navigate=useNavigate();const {completed}=useGameStore();const done=completed[lesson.id];const unlocked=isLessonUnlocked(lesson.id,completed);const current=unlocked&&!done;const reviewDue=done&&(Date.now()-new Date(done.completedAt))>3*86400000;const disabled=!unlocked;
 const Icon=done?Check:lesson.type==='review'?Dumbbell:unlocked?Star:LockKeyhole;
 return <div className="relative flex flex-col items-center" style={{'--node-offset':`${offset}px`}}>
  {current&&<span className="absolute -top-11 whitespace-nowrap rounded-xl border-2 border-line bg-white px-3 py-1 text-xs font-black uppercase tracking-wider text-primary shadow-sm">Start</span>}
  <button type="button" disabled={disabled} onClick={()=>navigate(`/lesson/${lesson.id}`)} aria-label={`${lesson.title}: ${done?'completed':unlocked?'available':'locked'}`} className={`relative grid h-[72px] w-[72px] place-items-center rounded-full border-b-[6px] text-white transition-transform hover:scale-105 active:translate-y-1 active:border-b-2 disabled:hover:scale-100 ${done?'border-[#D9A900] bg-yellow':unlocked?'border-dark-green bg-primary':'border-[#CFCFCF] bg-[#E5E5E5] text-[#AFAFAF]'} ${current?'node-bob':''} ${reviewDue?'review-ring':''} disabled:opacity-100`}><Icon size={32} strokeWidth={3} fill={done||current?'currentColor':'none'}/></button>
  <span className={`mt-2 w-36 text-center text-xs font-extrabold leading-tight ${unlocked?'text-ink':'text-muted'}`}>{lesson.title}</span>
 </div>;
}
