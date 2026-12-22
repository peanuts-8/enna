import { useCallback, useEffect, useRef, useState } from 'react';
import { FloatingPetals } from './components/FloatingPetals';
import { GoldenParticles } from './components/GoldenParticles';
import { MusicPlayer } from './components/MusicPlayer';
import { ReplayButton } from './components/ReplayButton';
import { RomanticMessage } from './components/RomanticMessage';
import { SunflowerBouquet } from './components/SunflowerBouquet';

export function App() {
  const [replayKey, setReplayKey] = useState(0);
  const [petalsActive, setPetalsActive] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const autoScrollTimerRef = useRef<number | null>(null);
  const scrollRafRef = useRef<number | null>(null);

  const cancelAutoScroll = useCallback(() => {
    if (autoScrollTimerRef.current !== null) {
      window.clearTimeout(autoScrollTimerRef.current);
      autoScrollTimerRef.current = null;
    }
    if (scrollRafRef.current !== null) {
      cancelAnimationFrame(scrollRafRef.current);
      scrollRafRef.current = null;
    }
  }, []);

  const smoothGlideToMessage = useCallback(() => {
    const el = document.getElementById('romantic-message');
    if (!el) return;

    const startY = window.scrollY;
    const rect = el.getBoundingClientRect();
    const targetY = Math.max(0, startY + rect.top - 28);
    const distance = targetY - startY;
    if (Math.abs(distance) < 8) return;

    const duration = 1850; // slow, romantic 1.85s glide
    const startTime = performance.now();

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      window.scrollTo({
        top: startY + distance * easeInOutCubic(progress),
        behavior: 'instant' as ScrollBehavior,
      });
      if (progress < 1) {
        scrollRafRef.current = requestAnimationFrame(step);
      } else {
        scrollRafRef.current = null;
      }
    };

    scrollRafRef.current = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    // Cancel automatic scroll if the user manually scrolls or touches
    const stopOnUserScroll = () => {
      if (scrollRafRef.current !== null) {
        cancelAnimationFrame(scrollRafRef.current);
        scrollRafRef.current = null;
      }
    };
    window.addEventListener('wheel', stopOnUserScroll, { passive: true });
    window.addEventListener('touchmove', stopOnUserScroll, { passive: true });
    window.addEventListener('pointerdown', stopOnUserScroll, { passive: true });
    window.addEventListener('keydown', stopOnUserScroll, { passive: true });
    return () => {
      cancelAutoScroll();
      window.removeEventListener('wheel', stopOnUserScroll);
      window.removeEventListener('touchmove', stopOnUserScroll);
      window.removeEventListener('pointerdown', stopOnUserScroll);
      window.removeEventListener('keydown', stopOnUserScroll);
    };
  }, [cancelAutoScroll]);

  const handleBloomingStart = useCallback(() => {
    setPetalsActive(true);
  }, []);

  const handleAnimationComplete = useCallback(() => {
    setIsComplete(true);
    cancelAutoScroll();
    // Pause briefly to admire the finished bouquet, then glide smoothly down
    autoScrollTimerRef.current = window.setTimeout(() => {
      smoothGlideToMessage();
    }, 1150);
  }, [cancelAutoScroll, smoothGlideToMessage]);

  const handleReplay = useCallback(() => {
    cancelAutoScroll();
    setIsComplete(false);
    setPetalsActive(false);
    setReplayKey((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [cancelAutoScroll]);

  const scrollToMessage = useCallback(() => {
    cancelAutoScroll();
    smoothGlideToMessage();
  }, [cancelAutoScroll, smoothGlideToMessage]);

  return (
    <main className="gift-stage">
      {/* Ambient warm golden backdrop glow */}
      <div className="ambient-glow" aria-hidden="true" />

      {/* Scene 1+: Floating golden dust particles */}
      <GoldenParticles active={true} />

      {/* Scene 4+: Gently falling sunflower petals */}
      <FloatingPetals active={petalsActive} />

      {/* Golden Hour background soundtrack (1:57 -> end, looping) */}
      <MusicPlayer />

      {/* Optional replay control after completion */}
      <ReplayButton visible={isComplete} onReplay={handleReplay} />

      {/* Main Sunflower Bouquet Animation */}
      <section className="bouquet-section" aria-label="Sunflower Bouquet">
        <SunflowerBouquet
          replayKey={replayKey}
          isComplete={isComplete}
          onBloomingStart={handleBloomingStart}
          onComplete={handleAnimationComplete}
        />

        <button
          type="button"
          className={`scroll-cue ${isComplete ? 'is-visible' : ''}`}
          onClick={scrollToMessage}
          tabIndex={isComplete ? 0 : -1}
        >
          <span>For you</span>
          <svg
            className="scroll-cue-arrow"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </section>

      {/* Personal Romantic Message revealed only after bouquet finishes */}
      <RomanticMessage visible={isComplete} />
    </main>
  );
}

export default App;
