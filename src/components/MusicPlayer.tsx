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
      duration: 2.0,
      ease: 'power2.out',
    });
  }, []);

  const startFromTimestamp = useCallback(async () => {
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
      // Browser blocked unmuted autoplay on load/refresh; keep audio ready/muted
      // and unmute immediately on the user's first tap, click, scroll, or key.
      try {
        audio.muted = true;
        await audio.play();
        seekToStart(audio);
        setIsPlaying(true);
        setNeedsInteraction(true);
      } catch {
        setIsPlaying(false);
        setNeedsInteraction(true);
      }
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
      if (mounted && (audio.paused || audio.muted)) {
        void startFromTimestamp();
      }
    };

    const handlePageShow = () => {
      if (mounted) {
        void startFromTimestamp();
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

    // Try immediately if already buffered
    if (audio.readyState >= 2) {
      void startFromTimestamp();
    }

    const unlockAudio = () => {
      if (!mounted) return;
      if (audio.paused) {
        void startFromTimestamp();
      } else if (audio.muted) {
        seekToStart(audio);
        fadeInAudio(audio);
        setIsPlaying(true);
        setNeedsInteraction(false);
      }
    };

    window.addEventListener('pointerdown', unlockAudio);
    window.addEventListener('touchstart', unlockAudio);
    window.addEventListener('keydown', unlockAudio);
    window.addEventListener('click', unlockAudio);

    return () => {
      mounted = false;
      fadeTweenRef.current?.kill();
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      window.removeEventListener('pageshow', handlePageShow);
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
      window.removeEventListener('click', unlockAudio);
    };
  }, [fadeInAudio, seekToStart, startFromTimestamp]);

  const togglePlayback = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      const audio = audioRef.current;
      if (!audio) return;

      if (audio.paused || audio.muted) {
        void startFromTimestamp();
      } else {
        fadeTweenRef.current?.kill();
        audio.pause();
        setIsPlaying(false);
      }
    },
    [startFromTimestamp]
  );

  return (
    <>
      <audio
        ref={audioRef}
        src="/golden-hour.mp3#t=117"
        preload="auto"
        autoPlay
        playsInline
      />

      <button
        type="button"
        className={`music-pill ${isPlaying && !needsInteraction ? 'is-playing' : ''} ${needsInteraction ? 'needs-tap' : ''}`}
        onClick={togglePlayback}
        aria-label={isPlaying && !needsInteraction ? 'Pause Golden Hour' : 'Play Golden Hour'}
      >
        <span className="music-bars" aria-hidden="true">
          <span className="music-bar" />
          <span className="music-bar" />
          <span className="music-bar" />
        </span>
        <span className="music-label">
          {needsInteraction ? 'Tap anywhere for sound' : 'Golden Hour'}
        </span>
      </button>
    </>
  );
}
