interface ReplayButtonProps {
  visible: boolean;
  onReplay: () => void;
}

/**
 * Subtle floating replay button shown after the bouquet animation finishes.
 */
export function ReplayButton({ visible, onReplay }: ReplayButtonProps) {
  return (
    <button
      type="button"
      className={`replay-button ${visible ? 'is-visible' : ''}`}
      onClick={onReplay}
      aria-label="Replay sunflower animation"
      tabIndex={visible ? 0 : -1}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
        <path d="M3 3v5h5" />
      </svg>
      <span>Replay</span>
    </button>
  );
}
