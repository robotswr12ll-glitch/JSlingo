import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import { useGameStore } from '../../state/gameStore';
import MascotOwl from '../common/MascotOwl';

export default function AppShell() {
  const toast=useGameStore(s=>s.lastToast); const clear=useGameStore(s=>s.clearToast);
  return <div className="min-h-dvh bg-white"><Sidebar/><div className="md:pl-64"><TopBar/><main id="main-content" className="min-h-[calc(100dvh-64px)] pb-24 md:pb-8"><Outlet/></main></div>
    {toast&&<div role="status" className="fixed bottom-24 left-1/2 z-50 flex w-[calc(100%-32px)] max-w-md -translate-x-1/2 items-center gap-3 rounded-2xl border-2 border-yellow bg-white p-4 shadow-xl md:bottom-6"><MascotOwl expression="celebrating" size={62}/><div className="flex-1"><p className="font-black text-ink">{toast.title}</p><p className="text-sm font-semibold text-[#777]">{toast.text}</p></div><button onClick={clear} className="min-h-11 rounded-xl px-3 font-black text-blue">OK</button></div>}
  </div>;
}
