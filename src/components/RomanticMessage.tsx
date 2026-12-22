import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ROMANTIC_MESSAGE } from '../config/message';

interface RomanticMessageProps {
  visible: boolean;
}

/**
 * Personal romantic message section revealed smoothly underneath
 * the bouquet once the full blooming animation completes.
 */
export function RomanticMessage({ visible }: RomanticMessageProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    if (!section || !card) return;

    if (!visible) {
      gsap.set(section, { autoAlpha: 0, display: 'none' });
      gsap.set(card, { y: 40, opacity: 0 });
      return;
    }

    gsap.set(section, { display: 'block', autoAlpha: 1 });
    const tween = gsap.fromTo(
      card,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.4,
        ease: 'power3.out',
        clearProps: 'transform',
      }
    );

    return () => {
      tween.kill();
    };
  }, [visible]);

  return (
    <section
      id="romantic-message"
      ref={sectionRef}
      className="message-section"
      aria-hidden={!visible}
      style={{ display: 'none', opacity: 0 }}
    >
      <div ref={cardRef} className="message-card">
        {/* Delicate decorative sunflower emblem */}
        <div className="message-emblem" aria-hidden="true">
          <svg width="38" height="38" viewBox="0 0 48 48">
            <defs>
              <linearGradient id="emblemPetal" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#fde047" />
              </linearGradient>
            </defs>
            {Array.from({ length: 14 }, (_, i) => (
              <path
                key={i}
                d="M 24 14 C 21.5 9, 22 4, 24 2 C 26 4, 26.5 9, 24 14 Z"
                fill="url(#emblemPetal)"
                transform={`rotate(${(i * 360) / 14} 24 24)`}
              />
            ))}
            <circle cx="24" cy="24" r="7.5" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
            <circle cx="24" cy="24" r="4" fill="#241004" />
          </svg>
        </div>

        <p className="message-small-heading">{ROMANTIC_MESSAGE.smallHeading}</p>
        <h1 className="message-main-heading">{ROMANTIC_MESSAGE.mainHeading}</h1>

        <div className="message-divider" aria-hidden="true" />

        <div className="message-body">
          {ROMANTIC_MESSAGE.paragraphs.map((paragraph, index) => (
            <p key={index} className="message-paragraph">
              {paragraph}
            </p>
          ))}
        </div>

        <p className="message-closing">{ROMANTIC_MESSAGE.closing}</p>
      </div>
    </section>
  );
}
