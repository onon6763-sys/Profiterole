import { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';

interface WelcomeSplashProps {
  visible: boolean;
  onComplete: () => void;
  onInteractSound: () => void;
}

export function WelcomeSplash({
  visible,
  onComplete,
  onInteractSound,
}: WelcomeSplashProps) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!visible) {
      setLeaving(false);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const autoDismissMs = prefersReduced ? 650 : 1800;
    const transitionMs = prefersReduced ? 260 : 880;

    let completeTimer: number | undefined;
    const leaveTimer = window.setTimeout(() => {
      setLeaving(true);
      completeTimer = window.setTimeout(onComplete, transitionMs);
    }, autoDismissMs);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        window.clearTimeout(leaveTimer);
        window.clearTimeout(completeTimer);
        setLeaving(true);
        completeTimer = window.setTimeout(onComplete, transitionMs);
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(completeTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible, onComplete]);

  if (!visible) return null;

  const handleSkip = () => {
    if (leaving) return;
    onInteractSound();
    setLeaving(true);
    window.setTimeout(onComplete, 760);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Profiterole Patisserie"
      onClick={handleSkip}
      className={`splash-curtain fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#18110D] text-[#FAF7F2] px-6 cursor-pointer select-none ${
        leaving ? 'is-leaving' : ''
      }`}
    >
      {/* Subtle architectural hairline inner frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-7 border border-[#D9B982]/22"
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-xl">
        <div className="splash-emblem text-[#D9B982] mb-6">
          <BrandMark className="w-16 h-16 sm:w-20 sm:h-20" />
        </div>

        <p className="splash-subtitle text-xs tracking-[0.22em] text-[#D9B982] uppercase mb-3">
          Sydney · Halal-Certified Patisserie
        </p>

        <h1 className="splash-title font-serif text-4xl sm:text-6xl font-normal tracking-tight leading-[1.06] text-[#FAF7F2]">
          Welcome to
          <br />
          <span className="italic text-[#D9B982]">Profiterole Patisserie</span>
        </h1>

        <div
          aria-hidden="true"
          className="splash-subtitle w-14 h-px bg-[#D9B982]/45 my-7"
        />

        <span className="splash-subtitle text-xs tracking-[0.16em] text-[#FAF7F2]/65">
          Tap anywhere to enter
        </span>
      </div>
    </div>
  );
}
