import { createContext, useContext, useEffect, useState, lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { isSupabaseConfigured, LOCAL_USER, signInWithEmail, signUpWithEmail, supabase } from './lib/supabase';
import { useGameStore } from './state/gameStore';
import { flushSync } from './lib/sync';
import AppShell from './components/layout/AppShell';
import LoginPage from './pages/LoginPage';
import PathPage from './pages/PathPage';
import LeaguePage from './pages/LeaguePage';
import PracticePage from './pages/PracticePage';
import ProfilePage from './pages/ProfilePage';

const LessonPage=lazy(()=>import('./pages/LessonPage'));
const AuthContext=createContext(null);
export const useAuth=()=>useContext(AuthContext);
function AuthProvider({children}){
 const [session,setSession]=useState(null); const [loading,setLoading]=useState(true); const setUser=useGameStore(s=>s.setUser); const hydrate=useGameStore(s=>s.hydrateFromCloud);
 const applySession=async next=>{setSession(next);if(next?.user){setUser(next.user);await hydrate(next.user);flushSync();}setLoading(false);};
 useEffect(()=>{
  if(!isSupabaseConfigured){const signedOut=localStorage.getItem('jslingo-signed-out')==='true';const user=signedOut?null:LOCAL_USER;setSession(user?{user}:null);if(user)setUser(user);setLoading(false);return;}
  supabase.auth.getSession().then(({data})=>applySession(data.session));
  const {data}=supabase.auth.onAuthStateChange((event,next)=>{if(event!=='SIGNED_IN')applySession(next);});return()=>data.subscription.unsubscribe();
 },[setUser]);
 const signIn=async(email,password)=>{const data=await signInWithEmail(email,password);await applySession(data.session);return data;};
 const signUp=async(email,password,username)=>{const data=await signUpWithEmail(email,password,username);if(data.session)await applySession(data.session);return data;};
 const signOut=async()=>{if(isSupabaseConfigured)await supabase.auth.signOut();else localStorage.setItem('jslingo-signed-out','true');setSession(null);};
 const localSignIn=()=>{localStorage.removeItem('jslingo-signed-out');setSession({user:LOCAL_USER});setUser(LOCAL_USER);};
 return <AuthContext.Provider value={{session,signIn,signUp,signOut,localSignIn}}>{loading?<div className="grid min-h-dvh place-items-center bg-surface"><div className="h-12 w-12 animate-spin rounded-full border-4 border-line border-t-primary" aria-label="Loading DevLingo"/></div>:children}</AuthContext.Provider>;
}
function Protected(){const {session}=useAuth();const location=useLocation();return session?<AppShell/>:<Navigate to="/login" replace state={{from:location}}/>;}
function LoginRoute(){const {session}=useAuth();const location=useLocation();const from=location.state?.from;return session?<Navigate to={from?.pathname||'/'} replace/>:<LoginPage/>;}
export default function App(){return <AuthProvider><Suspense fallback={<div className="grid min-h-[50dvh] place-items-center font-black text-blue">Loading your lesson…</div>}><Routes><Route path="/login" element={<LoginRoute/>}/><Route element={<Protected/>}><Route path="/" element={<PathPage/>}/><Route path="/lesson/:lessonId" element={<LessonPage/>}/><Route path="/league" element={<LeaguePage/>}/><Route path="/practice" element={<PracticePage/>}/><Route path="/profile" element={<ProfilePage/>}/></Route><Route path="*" element={<Navigate to="/" replace/>}/></Routes></Suspense></AuthProvider>}
