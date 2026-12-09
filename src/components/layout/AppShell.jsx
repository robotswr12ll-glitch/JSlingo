import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import { useGameStore } from '../../state/gameStore';
import MascotOwl from '../common/MascotOwl';
import UsernameModal from '../common/UsernameModal';

export default function AppShell() {
  const toast=useGameStore(s=>s.lastToast); const clear=useGameStore(s=>s.clearToast); const deviceMode=useGameStore(s=>s.deviceMode); const username=useGameStore(s=>s.username); const profileReady=useGameStore(s=>s.profileReady); const pc=deviceMode==='pc';
  return <div className={`min-h-dvh bg-white device-${deviceMode}`} data-device-mode={deviceMode}><Sidebar deviceMode={deviceMode}/><div className={pc?'pl-64':''}><TopBar/><main id="main-content" className={`min-h-[calc(100dvh-64px)] ${pc?'pb-8':'pb-24'}`}><Outlet/></main></div>
    {toast&&<div role="status" className={`fixed left-1/2 z-50 flex w-[calc(100%-32px)] max-w-md -translate-x-1/2 items-center gap-3 rounded-2xl border-2 border-yellow bg-white p-4 shadow-xl ${pc?'bottom-6':'bottom-24'}`}><MascotOwl expression="celebrating" size={62}/><div className="flex-1"><p className="font-black text-ink">{toast.title}</p><p className="text-sm font-semibold text-[#777]">{toast.text}</p></div><button type="button" onClick={clear} className="min-h-11 rounded-xl px-3 font-black text-blue">OK</button></div>}
    {profileReady&&!username&&<UsernameModal/>}
  </div>;
}
