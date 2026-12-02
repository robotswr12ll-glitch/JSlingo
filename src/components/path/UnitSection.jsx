import { Atom, BookOpen, Braces, BriefcaseBusiness, Bug, CircleDollarSign, Database, FileType2, GitBranch, Layers3, MousePointer2, PanelsTopLeft, Rocket, Server, ShieldCheck, Table2, TimerReset } from 'lucide-react';
import LessonNode from './LessonNode';
import { useGameStore } from '../../state/gameStore';

const icons = {
  1: BookOpen, 2: Braces, 3: MousePointer2, 4: TimerReset, 5: Layers3,
  6: Server, 7: Database, 8: PanelsTopLeft, 9: GitBranch, 10: Bug,
  11: Atom, 12: FileType2, 13: Table2, 14: ShieldCheck, 15: Rocket,
  16: BriefcaseBusiness, 17: CircleDollarSign
};

export default function UnitSection({unit,lessons,startIndex}) {
  const offsets=[0,42,64,36,0,-42,-64,-36];
  const completed=useGameStore(state=>state.completed);
  const done=lessons.filter(lesson=>completed[lesson.id]).length;
  const percent=Math.round(done/lessons.length*100);
  const Icon=icons[unit.id]||Braces;
  const darkText=unit.id===5;
  return <section className="unit-card mb-9 overflow-hidden rounded-[26px] border-2 border-line bg-white shadow-[0_6px_0_#E5E5E5]" aria-labelledby={`unit-${unit.id}`}>
    <header className="relative px-5 py-5 sm:px-6" style={{backgroundColor:unit.color,color:darkText?'#4B4B4B':'#FFFFFF'}}>
      <div className="flex items-center gap-4">
        <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-2 ${darkText?'border-black/10 bg-white/35':'border-white/25 bg-white/15'}`} aria-hidden="true"><Icon size={30} strokeWidth={2.6}/></span>
        <div className="min-w-0 flex-1"><p className={`text-[11px] font-black uppercase tracking-[.18em] ${darkText?'text-black/60':'text-white/80'}`}>Unit {unit.id} · {unit.id>=16?'Career track':'Developer track'}</p><h2 id={`unit-${unit.id}`} className="text-xl font-black leading-tight sm:text-2xl">{unit.title}</h2><p className={`mt-0.5 text-sm font-bold ${darkText?'text-black/65':'text-white/85'}`}>{unit.subtitle}</p></div>
        <span className={`hidden shrink-0 rounded-xl px-3 py-1.5 font-mono text-xs font-bold sm:block ${darkText?'bg-black/10':'bg-black/20 text-white'}`}>{done}/{lessons.length}</span>
      </div>
      <div className={`mt-4 h-2 overflow-hidden rounded-full ${darkText?'bg-black/10':'bg-black/20'}`} role="progressbar" aria-label={`${unit.title} progress`} aria-valuemin={0} aria-valuemax={lessons.length} aria-valuenow={done}><div className={`h-full rounded-full transition-[width] ${darkText?'bg-black/50':'bg-white'}`} style={{width:`${percent}%`}}/></div>
    </header>
    <div className="unit-path relative px-3 py-11">
      <div className="relative mx-auto flex max-w-sm flex-col items-center gap-10"><div className="absolute inset-y-8 left-1/2 w-1 -translate-x-1/2 rounded-full bg-line" aria-hidden="true"/>{lessons.map((lesson,index)=><LessonNode key={lesson.id} lesson={lesson} index={startIndex+index} offset={offsets[index%offsets.length]}/>)}</div>
    </div>
    <footer className="flex items-center justify-between border-t-2 border-line px-5 py-3 text-xs font-black uppercase tracking-wider text-muted"><span>{lessons.length} lessons</span><span>{percent}% complete</span></footer>
  </section>;
}
