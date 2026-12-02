import { useState } from 'react';
import { Lightbulb } from 'lucide-react';
export default function HintBox({ hints = [], onTier }) {
  const [tier, setTier] = useState(0);
  const reveal = () => { const next = Math.min(3, tier + 1); setTier(next); onTier?.(next); };
  if (!hints.length) return null;
  return <div className="mt-5 rounded-2xl border-2 border-yellow/40 bg-[#FFF9DF] p-4">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <span className="flex items-center gap-2 font-extrabold text-[#8B6800]"><Lightbulb size={20}/>Need a nudge?</span>
      <button type="button" onClick={reveal} disabled={tier === 3} className="min-h-11 rounded-xl px-3 font-extrabold text-[#8B6800] hover:bg-yellow/20 disabled:opacity-50">{tier === 0 ? 'SHOW A HINT' : tier < 3 ? `HINT ${tier} · SHOW NEXT` : 'SOLUTION SHOWN'}</button>
    </div>
    {tier > 0 && <p className="mt-3 font-semibold text-[#6E5B1E]">{hints[tier - 1]}</p>}
    {tier === 2 && <p className="mt-1 text-sm font-bold text-[#8B6800]">This exercise can now earn at most 1 XP.</p>}
    {tier === 3 && <p className="mt-1 text-sm font-bold text-[#8B6800]">Solution revealed: this exercise earns 0 XP.</p>}
  </div>;
}
