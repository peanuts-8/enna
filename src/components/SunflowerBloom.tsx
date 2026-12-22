import { useMemo } from 'react';
import type { SunflowerSpec } from '../data/bouquetLayout';

interface SunflowerBloomProps {
  flower: SunflowerSpec;
}

const OUTER_PETAL_COUNT = 22;
const INNER_PETAL_COUNT = 22;
const DISC_SEED_COUNT = 42;

/**
 * Detailed SVG sunflower with:
 * - Layered green calyx/bud sepals (Scene 3)
 * - Outer and inner rings of individually animated ray petals (Scene 4)
 * - Fibonacci spiral disc florets & rich brown velvety center
 */
export function SunflowerBloom({ flower }: SunflowerBloomProps) {
  const outerPetals = useMemo(
    () =>
      Array.from({ length: OUTER_PETAL_COUNT }, (_, i) => {
        const angle = (i * 360) / OUTER_PETAL_COUNT;
        const lengthVar = 62 + ((i * 7) % 5) * 1.4;
        const widthVar = 10.5 + ((i * 3) % 3) * 0.8;
        return { angle, length: lengthVar, width: widthVar };
      }),
    []
  );

  const innerPetals = useMemo(
    () =>
      Array.from({ length: INNER_PETAL_COUNT }, (_, i) => {
        const angle = (i * 360) / INNER_PETAL_COUNT + 360 / (INNER_PETAL_COUNT * 2);
        const lengthVar = 54 + ((i * 5) % 4) * 1.4;
        const widthVar = 9.2 + ((i * 7) % 3) * 0.7;
        return { angle, length: lengthVar, width: widthVar };
      }),
    []
  );

  // Fibonacci golden-angle seed distribution for realistic sunflower center
  const seeds = useMemo(() => {
    const goldenAngle = 137.508 * (Math.PI / 180);
    return Array.from({ length: DISC_SEED_COUNT }, (_, i) => {
      const r = 3.2 * Math.sqrt(i + 0.5);
      const theta = i * goldenAngle;
      return {
        x: Math.cos(theta) * r,
        y: Math.sin(theta) * r,
        r: i < 12 ? 1.3 : i < 26 ? 1.6 : 1.9,
        color:
          i < 10
            ? '#241004'
            : i < 24
              ? '#451a03'
              : i < 34
                ? '#78350f'
                : '#b45309',
      };
    });
  }, []);

  return (
    <g
      className="sunflower-head"
      data-flower-id={flower.id}
      data-bloom-order={flower.bloomOrder}
      transform={`translate(${flower.cx}, ${flower.cy}) rotate(${flower.tilt}) scale(${flower.scale})`}
    >
      {/* Subtle warm halo behind each flower head */}
      <circle
        className="flower-halo"
        cx="0"
        cy="0"
        r="74"
        fill="url(#flowerHaloGrad)"
        opacity="0"
      />

      {/* Scene 3: Green calyx bud at the tip of the stem */}
      <g className="flower-bud">
        <circle cx="0" cy="0" r="16" fill="#274a22" stroke="#183015" strokeWidth="1.2" />
        {Array.from({ length: 8 }, (_, i) => (
          <path
            key={i}
            className="bud-sepal"
            d="M 0 0 C -6 -8, -5 -22, 0 -28 C 5 -22, 6 -8, 0 0 Z"
            fill={i % 2 === 0 ? '#36612d' : '#26471f'}
            stroke="#162b13"
            strokeWidth="0.6"
            transform={`rotate(${i * 45})`}
          />
        ))}
        {/* Tiny golden tip peeking from the closed bud */}
        <circle cx="0" cy="0" r="7" fill="#d97706" opacity="0.85" />
      </g>

      {/* Scene 4: Outer ring of warm amber-gold petals */}
      <g className="petals-outer-ring">
        {outerPetals.map((p, idx) => (
          <g key={idx} transform={`rotate(${p.angle})`}>
            <g className="petal-outer">
              <path
                d={`M 0 -16 C ${-p.width} ${-p.length * 0.42}, ${-p.width * 0.72} ${-p.length * 0.85}, 0 ${-p.length} C ${p.width * 0.72} ${-p.length * 0.85}, ${p.width} ${-p.length * 0.42}, 0 -16 Z`}
                fill="url(#petalOuterGrad)"
                stroke="rgba(146, 64, 14, 0.32)"
                strokeWidth="0.55"
              />
              <path
                d={`M 0 -20 L 0 ${-p.length * 0.82}`}
                stroke="rgba(180, 83, 9, 0.25)"
                strokeWidth="0.6"
                strokeLinecap="round"
              />
            </g>
          </g>
        ))}
      </g>

      {/* Scene 4: Inner ring of bright luminous sunflower-yellow petals */}
      <g className="petals-inner-ring">
        {innerPetals.map((p, idx) => (
          <g key={idx} transform={`rotate(${p.angle})`}>
            <g className="petal-inner">
              <path
                d={`M 0 -15 C ${-p.width} ${-p.length * 0.4}, ${-p.width * 0.68} ${-p.length * 0.84}, 0 ${-p.length} C ${p.width * 0.68} ${-p.length * 0.84}, ${p.width} ${-p.length * 0.4}, 0 -15 Z`}
                fill="url(#petalInnerGrad)"
                stroke="rgba(217, 119, 6, 0.28)"
                strokeWidth="0.5"
              />
              <path
                d={`M 0 -18 L 0 ${-p.length * 0.78}`}
                stroke="rgba(217, 119, 6, 0.28)"
                strokeWidth="0.55"
                strokeLinecap="round"
              />
            </g>
          </g>
        ))}
      </g>

      {/* Rich textured brown center */}
      <g className="flower-center">
        {/* Outer pollen ring */}
        <circle cx="0" cy="0" r="24" fill="url(#centerRingGrad)" />
        {/* Deep espresso-brown disc */}
        <circle cx="0" cy="0" r="20.5" fill="url(#centerCoreGrad)" />
        {/* Fibonacci disc florets */}
        {seeds.map((s, idx) => (
          <circle key={idx} cx={s.x} cy={s.y} r={s.r} fill={s.color} opacity="0.92" />
        ))}
        {/* Soft golden pollen rim highlight */}
        <circle
          cx="0"
          cy="0"
          r="21.5"
          fill="none"
          stroke="rgba(251, 191, 36, 0.45)"
          strokeWidth="1.2"
          strokeDasharray="2 3"
        />
      </g>
    </g>
  );
}
