import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ROMANTIC_MESSAGE } from '../config/message';

interface RomanticMessageProps {
  visible: boolean;
}

/**
 * Personal romantic message section revealed smoothly underneath
 * the bouquet once the full blooming animation completes, with
 * staggered paragraph animations.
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
      gsap.set(card, { y: 44, opacity: 0 });
      return;
    }

    gsap.set(section, { display: 'block', autoAlpha: 1 });

    const tl = gsap.timeline();

    tl.fromTo(
      card,
      { y: 44, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.3,
        ease: 'power3.out',
        clearProps: 'transform',
      }
    );

    const emblem = card.querySelector('.message-emblem');
    const headings = card.querySelectorAll('.message-small-heading, .message-main-heading');
    const divider = card.querySelector('.message-divider');
    const paragraphs = card.querySelectorAll('.message-paragraph');
    const closing = card.querySelector('.message-closing');

    if (emblem) {
      tl.fromTo(
        emblem,
        { scale: 0.5, opacity: 0, rotation: -25 },
        { scale: 1, opacity: 1, rotation: 0, duration: 0.9, ease: 'back.out(1.4)' },
        0.2
      );
    }

    if (headings.length > 0) {
      tl.fromTo(
        headings,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.14, ease: 'power3.out' },
        0.35
      );
    }

    if (divider) {
      tl.fromTo(
        divider,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.8, ease: 'power2.out' },
        0.6
      );
    }

    if (paragraphs.length > 0) {
      tl.fromTo(
        paragraphs,
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power2.out',
          clearProps: 'transform',
        },
        0.75
      );
    }

    if (closing) {
      tl.fromTo(
        closing,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power2.out' },
        '-=0.3'
      );
    }

    return () => {
      tl.kill();
    };
  }, [visible]);

  const renderParagraph = (text: string) => {
    const isHighlighted = text.startsWith('**') && text.endsWith('**');
    const cleanText = isHighlighted ? text.slice(2, -2) : text;
    return { cleanText, isHighlighted };
  };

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
          {ROMANTIC_MESSAGE.paragraphs.map((paragraph, index) => {
            const { cleanText, isHighlighted } = renderParagraph(paragraph);
            return (
              <p
                key={index}
                className={`message-paragraph ${isHighlighted ? 'is-highlighted' : ''}`}
              >
                {cleanText}
              </p>
            );
          })}
        </div>

        <p className="message-closing">{ROMANTIC_MESSAGE.closing}</p>
      </div>
    </section>
  );
}
