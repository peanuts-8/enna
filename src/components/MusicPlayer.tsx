import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const START_TIME_SECONDS = 117; // 1:57
const TARGET_VOLUME = 0.78;

/**
 * Plays "Golden Hour" automatically starting from 1:57 to the end and loops
 * that segment seamlessly on every site load or refresh.
 */
export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTweenRef = useRef<gsap.core.Tween | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [needsInteraction, setNeedsInteraction] = useState(false);

  const seekToStart = useCallback((audio: HTMLAudioElement) => {
    if (audio.readyState >= 1 && audio.currentTime < START_TIME_SECONDS) {
      audio.currentTime = START_TIME_SECONDS;
    }
  }, []);

  const fadeInAudio = useCallback((audio: HTMLAudioElement) => {
    fadeTweenRef.current?.kill();
    audio.muted = false;
    audio.volume = 0;
    fadeTweenRef.current = gsap.to(audio, {
      volume: TARGET_VOLUME,
      duration: 1.8,
      ease: 'power2.out',
    });
  }, []);

  const startUnmuted = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    seekToStart(audio);

    try {
      audio.muted = false;
      audio.volume = 0;
      await audio.play();
      seekToStart(audio);
      fadeInAudio(audio);
      setIsPlaying(true);
      setNeedsInteraction(false);
    } catch {
      // Browser blocked unmuted autoplay on this load/refresh.
      // Keep audio primed and show a subtle tap-anywhere prompt.
      setIsPlaying(false);
      setNeedsInteraction(true);
    }
  }, [fadeInAudio, seekToStart]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let mounted = true;

    const handleLoadedMetadata = () => {
      seekToStart(audio);
    };

    const handleCanPlay = () => {
      seekToStart(audio);
      if (mounted && audio.paused) {
        void startUnmuted();
      }
    };

    const handlePageShow = () => {
      if (mounted && audio.paused) {
        void startUnmuted();
      }
    };

    const handleEnded = () => {
      audio.currentTime = START_TIME_SECONDS;
      audio.play().catch(() => {});
    };

    const handleTimeUpdate = () => {
      if (!audio.paused && audio.currentTime < START_TIME_SECONDS - 0.5) {
        audio.currentTime = START_TIME_SECONDS;
      }
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    window.addEventListener('pageshow', handlePageShow);

    // Attempt immediate unmuted autoplay on mount
    void startUnmuted();

    const unlockOnGesture = () => {
      if (!mounted) return;
      if (audio.paused || audio.muted) {
        void startUnmuted();
      }
    };

    window.addEventListener('pointerdown', unlockOnGesture, { capture: true });
    window.addEventListener('touchstart', unlockOnGesture, { capture: true });
    window.addEventListener('click', unlockOnGesture, { capture: true });
    window.addEventListener('keydown', unlockOnGesture, { capture: true });

    return () => {
      mounted = false;
      fadeTweenRef.current?.kill();
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      window.removeEventListener('pageshow', handlePageShow);
      window.removeEventListener('pointerdown', unlockOnGesture, { capture: true });
      window.removeEventListener('touchstart', unlockOnGesture, { capture: true });
      window.removeEventListener('click', unlockOnGesture, { capture: true });
      window.removeEventListener('keydown', unlockOnGesture, { capture: true });
    };
  }, [seekToStart, startUnmuted]);

  const togglePlayback = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      const audio = audioRef.current;
      if (!audio) return;

      if (audio.paused || audio.muted) {
        void startUnmuted();
      } else {
        fadeTweenRef.current?.kill();
        audio.pause();
        setIsPlaying(false);
      }
    },
    [startUnmuted]
  );

  return (
    <>
      <audio
        ref={audioRef}
        src="/golden-hour.mp3"
        preload="auto"
        autoPlay
        playsInline
      />

      <button
        type="button"
        className={`music-pill ${isPlaying ? 'is-playing' : ''} ${needsInteraction ? 'needs-tap' : ''}`}
        onClick={togglePlayback}
        aria-label={isPlaying ? 'Pause Golden Hour' : 'Play Golden Hour'}
      >
        <span className="music-bars" aria-hidden="true">
          <span className="music-bar" />
          <span className="music-bar" />
          <span className="music-bar" />
        </span>
        <span className="music-label">
          {needsInteraction ? 'Tap anywhere for Golden Hour' : 'Golden Hour'}
        </span>
      </button>
    </>
  );
}
