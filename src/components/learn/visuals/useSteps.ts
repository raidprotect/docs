import {useEffect, useRef, useState} from 'react';

/** Étape d'une scène en boucle. Le HTML servi montre l'état final ; la boucle ne tourne que quand la scène est à l'écran. */
export default function useSteps<T extends HTMLElement = HTMLDivElement>(durations: number[]) {
  const last = durations.length - 1;
  const ref = useRef<T>(null);
  const [step, setStep] = useState(last);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!ref.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting), {threshold: 0.35});
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setStep((s) => (s >= last ? 0 : s + 1)), durations[step]);
    return () => clearTimeout(timer);
  }, [playing, step, last]);

  /** Choix à la main : la boucle s'arrête. */
  const pick = (next: number) => {
    setPlaying(false);
    setStep(next);
  };
  return {step, ref, pick};
}
