import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { BOUQUET_FLOWERS } from '../data/bouquetLayout';
import { AnimatedStem } from './AnimatedStem';
import { SunflowerBloom } from './SunflowerBloom';

interface SunflowerBouquetProps {
  replayKey: number;
  isComplete: boolean;
  onBloomingStart: () => void;
  onComplete: () => void;
}

/**
 * Main orchestrated sunflower bouquet SVG + GSAP 5-scene animation:
 * Scene 1: Dark screen + golden glow
 * Scene 2: Growing stems & unfurling leaves
 * Scene 3: Sunflower buds forming at stem tips
 * Scene 4: Staggered natural petal-by-petal blooming
 * Scene 5: Golden satin ribbon wrapping the bouquet
 */
export function SunflowerBouquet({
  replayKey,
  isComplete,
  onBloomingStart,
  onComplete,
}: SunflowerBouquetProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const onBloomingStartRef = useRef(onBloomingStart);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onBloomingStartRef.current = onBloomingStart;
    onCompleteRef.current = onComplete;
  }, [onBloomingStart, onComplete]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        onComplete: () => {
          onCompleteRef.current();
        },
      });

      // Prepare initial states
      const stemPaths = svg.querySelectorAll<SVGPathElement>('.stem-path, .stem-highlight');
      stemPaths.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: len,
          strokeDashoffset: len,
          opacity: 1,
        });
      });

      gsap.set('.stem-leaf', {
        scale: 0,
        opacity: 0,
        transformOrigin: '0px 0px',
      });

      gsap.set('.flower-bud', {
        scale: 0,
        opacity: 0,
        transformOrigin: '0px 0px',
      });

      gsap.set('.petal-outer, .petal-inner', {
        scaleY: 0.12,
        scaleX: 0.28,
        opacity: 0,
        transformOrigin: '0px 0px',
      });

      gsap.set('.flower-center', {
        scale: 0,
        opacity: 0,
        transformOrigin: '0px 0px',
      });

      gsap.set('.ribbon-group', {
        opacity: 0,
        scale: 0.88,
        transformOrigin: '300px 485px',
      });

      gsap.set('.ribbon-loop-left, .ribbon-loop-right', {
        scaleX: 0,
        opacity: 0,
        transformOrigin: '0px 0px',
      });

      gsap.set('.ribbon-tail', {
        scaleY: 0,
        opacity: 0,
        transformOrigin: '0px 0px',
      });

      // SCENE 1: Warm center glow awakening (0.0s - 1.3s)
      tl.fromTo(
        '.bouquet-core-glow',
        { opacity: 0, scale: 0.55, transformOrigin: '300px 300px' },
        { opacity: 1, scale: 1, duration: 1.4, ease: 'power2.inOut' },
        0
      );

      // SCENE 2: Growing stems & unfurling leaves (1.1s - 3.6s)
      const stemGroups = svg.querySelectorAll<SVGGElement>('.stem-group');
      stemGroups.forEach((group, index) => {
        const startAt = 1.05 + index * 0.14;
        const paths = group.querySelectorAll<SVGPathElement>('.stem-path, .stem-highlight');
        tl.to(
          paths,
          {
            strokeDashoffset: 0,
            duration: 1.85,
            ease: 'power2.out',
          },
          startAt
        );

        const leafAnchors = group.querySelectorAll<SVGGElement>('.stem-leaf-anchor');
        leafAnchors.forEach((anchor) => {
          const delayOffset = Number(anchor.dataset.delayOffset || 0.4);
          const leafEl = anchor.querySelector('.stem-leaf');
          if (leafEl) {
            tl.to(
              leafEl,
              {
                scale: 1,
                opacity: 1,
                duration: 0.85,
                ease: 'back.out(1.4)',
              },
              startAt + delayOffset * 1.4
            );
          }
        });
      });

      // SCENE 3 & 4: Buds swell, then sunflowers bloom one by one
      const flowerHeads = Array.from(svg.querySelectorAll<SVGGElement>('.sunflower-head')).sort(
        (a, b) => Number(a.dataset.bloomOrder || 0) - Number(b.dataset.bloomOrder || 0)
      );

      // Trigger floating petals as blooming hits full stride
      tl.call(
        () => {
          onBloomingStartRef.current();
        },
        [],
        4.8
      );

      flowerHeads.forEach((head, orderIdx) => {
        const budTime = 2.85 + orderIdx * 0.16;
        const bloomTime = 3.85 + orderIdx * 0.36;

        const bud = head.querySelector('.flower-bud');
        const budSepals = head.querySelectorAll('.bud-sepal');
        const center = head.querySelector('.flower-center');
        const outerPetals = head.querySelectorAll('.petal-outer');
        const innerPetals = head.querySelectorAll('.petal-inner');
        const halo = head.querySelector('.flower-halo');

        // Scene 3: Bud appears and swells
        if (bud) {
          tl.to(
            bud,
            {
              scale: 1,
              opacity: 1,
              duration: 0.75,
              ease: 'back.out(1.3)',
            },
            budTime
          );
        }

        // Scene 4: Sepals part, center emerges, petals unfurl naturally
        if (budSepals.length > 0) {
          tl.to(
            budSepals,
            {
              scale: 1.25,
              opacity: 0.35,
              duration: 0.7,
              ease: 'power2.out',
            },
            bloomTime
          );
        }

        if (halo) {
          tl.to(
            halo,
            {
              opacity: 0.55,
              duration: 1.1,
              ease: 'power2.out',
            },
            bloomTime + 0.15
          );
        }

        if (center) {
          tl.to(
            center,
            {
              scale: 1,
              opacity: 1,
              duration: 0.8,
              ease: 'back.out(1.2)',
            },
            bloomTime + 0.05
          );
        }

        if (outerPetals.length > 0) {
          tl.to(
            outerPetals,
            {
              scaleY: 1,
              scaleX: 1,
              opacity: 1,
              duration: 1.05,
              stagger: {
                each: 0.022,
                from: 'start',
              },
              ease: 'power3.out',
            },
            bloomTime + 0.12
          );
        }

        if (innerPetals.length > 0) {
          tl.to(
            innerPetals,
            {
              scaleY: 1,
              scaleX: 1,
              opacity: 1,
              duration: 1.0,
              stagger: {
                each: 0.02,
                from: 'edges',
              },
              ease: 'power3.out',
            },
            bloomTime + 0.28
          );
        }
      });

      // SCENE 5: Golden satin ribbon wraps around the bouquet (7.4s - 9.0s)
      const ribbonStart = 7.45;
      tl.to(
        '.ribbon-group',
        {
          opacity: 1,
          scale: 1,
          duration: 0.85,
          ease: 'power3.out',
        },
        ribbonStart
      );

      tl.to(
        '.ribbon-loop-left, .ribbon-loop-right',
        {
          scaleX: 1,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'back.out(1.25)',
        },
        ribbonStart + 0.25
      );

      tl.to(
        '.ribbon-tail',
        {
          scaleY: 1,
          opacity: 1,
          duration: 0.95,
          stagger: 0.12,
          ease: 'power3.out',
        },
        ribbonStart + 0.4
      );
    }, svg);

    return () => {
      ctx.revert();
    };
  }, [replayKey]);

  const backFlowers = BOUQUET_FLOWERS.filter((f) => f.depth === 'back');
  const midFlowers = BOUQUET_FLOWERS.filter((f) => f.depth === 'mid');
  const frontFlowers = BOUQUET_FLOWERS.filter((f) => f.depth === 'front');

  return (
    <div className={`bouquet-svg-wrap ${isComplete ? 'is-complete' : ''}`}>
      <svg
        ref={svgRef}
        className="bouquet-svg"
        viewBox="0 0 600 680"
        role="img"
        aria-label="An animated bouquet of golden sunflowers growing and blooming"
      >
        <defs>
          {/* Ambient golden glow inside SVG */}
          <radialGradient id="bouquetCoreGlow" cx="50%" cy="44%" r="48%">
            <stop offset="0%" stopColor="rgba(253, 224, 71, 0.22)" />
            <stop offset="45%" stopColor="rgba(245, 158, 11, 0.08)" />
            <stop offset="100%" stopColor="rgba(5, 5, 5, 0)" />
          </radialGradient>

          <radialGradient id="flowerHaloGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(253, 224, 71, 0.24)" />
            <stop offset="65%" stopColor="rgba(245, 158, 11, 0.06)" />
            <stop offset="100%" stopColor="rgba(245, 158, 11, 0)" />
          </radialGradient>

          {/* Botanical stem and leaf gradients */}
          <linearGradient id="stemGradient" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#1b3316" />
            <stop offset="45%" stopColor="#2f5a27" />
            <stop offset="100%" stopColor="#4c8038" />
          </linearGradient>

          <linearGradient id="leafGradient" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1f3b1a" />
            <stop offset="55%" stopColor="#35632a" />
            <stop offset="100%" stopColor="#4f883b" />
          </linearGradient>

          {/* Sunflower petal gradients */}
          <linearGradient id="petalOuterGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#b45309" />
            <stop offset="35%" stopColor="#d97706" />
            <stop offset="78%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#fde047" />
          </linearGradient>

          <linearGradient id="petalInnerGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#d97706" />
            <stop offset="30%" stopColor="#f59e0b" />
            <stop offset="75%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          {/* Sunflower disc center gradients */}
          <radialGradient id="centerRingGrad" cx="50%" cy="50%" r="50%">
            <stop offset="65%" stopColor="#78350f" />
            <stop offset="90%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#d97706" />
          </radialGradient>

          <radialGradient id="centerCoreGrad" cx="42%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#522408" />
            <stop offset="55%" stopColor="#331504" />
            <stop offset="100%" stopColor="#1c0a02" />
          </radialGradient>

          {/* Golden satin ribbon gradients */}
          <linearGradient id="ribbonBandGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7a5310" />
            <stop offset="28%" stopColor="#d49b35" />
            <stop offset="50%" stopColor="#fde68a" />
            <stop offset="72%" stopColor="#d49b35" />
            <stop offset="100%" stopColor="#6b470c" />
          </linearGradient>

          <linearGradient id="ribbonLoopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="35%" stopColor="#e6b042" />
            <stop offset="72%" stopColor="#9c6b17" />
            <stop offset="100%" stopColor="#5c3c09" />
          </linearGradient>

          <linearGradient id="ribbonTailGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8c5f14" />
            <stop offset="25%" stopColor="#e8b84b" />
            <stop offset="60%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#a8741c" />
          </linearGradient>
        </defs>

        {/* Scene 1 core golden glow */}
        <circle className="bouquet-core-glow" cx="300" cy="290" r="245" fill="url(#bouquetCoreGlow)" />

        {/* Stems rendered in depth order */}
        <g className="stems-layer">
          {backFlowers.map((flower) => (
            <AnimatedStem key={`stem-${flower.id}`} flower={flower} />
          ))}
          {midFlowers.map((flower) => (
            <AnimatedStem key={`stem-${flower.id}`} flower={flower} />
          ))}
          {frontFlowers.map((flower) => (
            <AnimatedStem key={`stem-${flower.id}`} flower={flower} />
          ))}
        </g>

        {/* Flower heads rendered back-to-front for natural overlapping */}
        <g className="flowers-layer">
          {backFlowers.map((flower) => (
            <SunflowerBloom key={flower.id} flower={flower} />
          ))}
          {midFlowers.map((flower) => (
            <SunflowerBloom key={flower.id} flower={flower} />
          ))}
          {frontFlowers.map((flower) => (
            <SunflowerBloom key={flower.id} flower={flower} />
          ))}
        </g>

        {/* Scene 5: Golden satin ribbon tied around the gathered stems */}
        <g className="ribbon-group">
          {/* Flowing ribbon tails */}
          <g transform="translate(292, 492)">
            <path
              className="ribbon-tail"
              d="M 0 0 C -12 36, -26 78, -36 122 L -18 112 L -6 126 C 2 84, 8 40, 10 0 Z"
              fill="url(#ribbonTailGrad)"
              stroke="rgba(254, 240, 138, 0.35)"
              strokeWidth="0.6"
            />
          </g>
          <g transform="translate(308, 492)">
            <path
              className="ribbon-tail"
              d="M 0 0 C 12 36, 28 78, 38 120 L 18 110 L 6 124 C -2 84, -8 40, -10 0 Z"
              fill="url(#ribbonTailGrad)"
              stroke="rgba(254, 240, 138, 0.35)"
              strokeWidth="0.6"
            />
          </g>

          {/* Satin wrap band around the stems */}
          <path
            d="M 275 478 Q 300 484, 325 478 L 323 496 Q 300 502, 277 496 Z"
            fill="url(#ribbonBandGrad)"
            stroke="rgba(254, 240, 138, 0.45)"
            strokeWidth="0.7"
          />
          {/* Subtle fold creases on wrap */}
          <path
            d="M 278 485 Q 300 490, 322 485"
            fill="none"
            stroke="rgba(92, 60, 9, 0.45)"
            strokeWidth="1"
          />

          {/* Left satin bow loop */}
          <g transform="translate(296, 487)">
            <path
              className="ribbon-loop-left"
              d="M 0 0 C -24 -26, -64 -24, -62 -2 C -60 18, -22 18, 0 4 Z"
              fill="url(#ribbonLoopGrad)"
              stroke="rgba(254, 240, 138, 0.4)"
              strokeWidth="0.7"
            />
            <path
              className="ribbon-loop-left"
              d="M -4 1 C -22 -11, -46 -10, -48 -1"
              fill="none"
              stroke="rgba(92, 60, 9, 0.48)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </g>

          {/* Right satin bow loop */}
          <g transform="translate(304, 487)">
            <path
              className="ribbon-loop-right"
              d="M 0 0 C 24 -26, 64 -24, 62 -2 C 60 18, 22 18, 0 4 Z"
              fill="url(#ribbonLoopGrad)"
              stroke="rgba(254, 240, 138, 0.4)"
              strokeWidth="0.7"
            />
            <path
              className="ribbon-loop-right"
              d="M 4 1 C 22 -11, 46 -10, 48 -1"
              fill="none"
              stroke="rgba(92, 60, 9, 0.48)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </g>

          {/* Center satin knot */}
          <rect
            x="291"
            y="479"
            width="18"
            height="17"
            rx="6"
            fill="url(#ribbonBandGrad)"
            stroke="rgba(254, 240, 138, 0.55)"
            strokeWidth="0.8"
          />
        </g>
      </svg>
    </div>
  );
}
