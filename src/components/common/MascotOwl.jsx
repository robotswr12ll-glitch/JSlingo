export default function MascotOwl({ expression = 'happy', size = 96, className = '' }) {
  const celebrating = expression === 'celebrating';
  const encouraging = expression === 'encouraging';
  return <svg className={className} width={size} height={size} viewBox="0 0 120 120" role="img" aria-label={`${expression} DevLingo owl`}>
    {celebrating && <g fill="#FFC800"><path d="M12 12l4 9 9 4-9 4-4 9-4-9-9-4 9-4z"/><path d="M104 54l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></g>}
    <path d="M24 41L18 14l25 16M96 41l6-27-25 16" fill="#58CC02" stroke="#3D8904" strokeWidth="5" strokeLinejoin="round"/>
    <path d="M17 60C17 27 36 21 60 21s43 6 43 39v25c0 23-19 29-43 29S17 108 17 85z" fill="#58CC02" stroke="#3D8904" strokeWidth="5"/>
    <ellipse cx="60" cy="86" rx="26" ry="22" fill="#B8F27C"/>
    <circle cx="40" cy="55" r="20" fill="white"/><circle cx="80" cy="55" r="20" fill="white"/>
    {encouraging ? <><path d="M31 55q9 9 18 0M71 55q9 9 18 0" fill="none" stroke="#4B4B4B" strokeWidth="5" strokeLinecap="round"/></> : <><circle cx="42" cy="56" r="7" fill="#4B4B4B"/><circle cx="78" cy="56" r="7" fill="#4B4B4B"/><circle cx="44" cy="53" r="2" fill="white"/><circle cx="80" cy="53" r="2" fill="white"/></>}
    <path d="M52 68l8 9 8-9z" fill="#FFC800" stroke="#E0A800" strokeWidth="2"/>
    {!encouraging && <path d="M48 91q12 10 24 0" fill="none" stroke="#3D8904" strokeWidth="4" strokeLinecap="round"/>}
    <path d="M39 110v6m42-6v6M30 117h18m24 0h18" stroke="#FF9600" strokeWidth="5" strokeLinecap="round"/>
  </svg>;
}
