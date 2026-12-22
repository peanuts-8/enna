import { useCallback, useState } from 'react';
import { FloatingPetals } from './components/FloatingPetals';
import { GoldenParticles } from './components/GoldenParticles';
import { ReplayButton } from './components/ReplayButton';
import { RomanticMessage } from './components/RomanticMessage';
import { SunflowerBouquet } from './components/SunflowerBouquet';

export function App() {
  const [replayKey, setReplayKey] = useState(0);
  const [petalsActive, setPetalsActive] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleBloomingStart = useCallback(() => {
    setPetalsActive(true);
  }, []);

  const handleAnimationComplete = useCallback(() => {
    setIsComplete(true);
  }, []);

  const handleReplay = useCallback(() => {
    setIsComplete(false);
    setPetalsActive(false);
    setReplayKey((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const scrollToMessage = useCallback(() => {
    const el = document.getElementById('romantic-message');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  return (
    <main className="gift-stage">
      {/* Ambient warm golden backdrop glow */}
      <div className="ambient-glow" aria-hidden="true" />

      {/* Scene 1+: Floating golden dust particles */}
      <GoldenParticles active={true} />

      {/* Scene 4+: Gently falling sunflower petals */}
      <FloatingPetals active={petalsActive} />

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
