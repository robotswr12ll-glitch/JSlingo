import { useEffect } from 'react';
import { Heart, Infinity, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
export default function HeartsModal({onClose}) {
  const navigate=useNavigate();
  useEffect(()=>{const key=e=>{if(e.key==='Escape')onClose()};document.addEventListener('keydown',key);return()=>document.removeEventListener('keydown',key)},[onClose]);
  return <div className="fixed inset-0 z-50 grid place-items-center bg-[#14212B]/60 p-4" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}} role="dialog" aria-modal="true" aria-labelledby="hearts-title">
    <div className="w-full max-w-md rounded-3xl bg-white p-6 text-center shadow-2xl"><div className="flex justify-end"><button onClick={onClose} className="grid h-11 w-11 place-items-center rounded-xl hover:bg-surface" aria-label="Close hearts"><X/></button></div><div className="relative mx-auto w-fit"><Heart className="text-red" size={68} fill="currentColor"/><Infinity className="absolute inset-0 m-auto text-white" size={34} strokeWidth={3}/></div><h2 id="hearts-title" className="mt-3 text-2xl font-black">Unlimited hearts. Really.</h2><p className="mt-2 font-semibold text-[#777]">Make mistakes, retry lessons, and keep moving. No refills, no timers, no gems, and no locked learning.</p><div className="mt-6 grid gap-3"><button className="btn-green" onClick={onClose}>KEEP LEARNING</button><button className="btn-white" onClick={()=>{onClose();navigate('/practice')}}>OPEN PRACTICE</button></div></div>
  </div>;
}
