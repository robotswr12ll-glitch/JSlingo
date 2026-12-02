import { useEffect } from 'react';
import confetti from 'canvas-confetti';
export default function Confetti({ fire }) {
  useEffect(() => {
    if (!fire || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    confetti({ particleCount: 90, spread: 75, origin: { y: .65 }, colors: ['#58CC02','#1CB0F6','#FFC800','#CE82FF'] });
  }, [fire]);
  return null;
}
