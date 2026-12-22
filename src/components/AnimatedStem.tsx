import type { SunflowerSpec } from '../data/bouquetLayout';

interface AnimatedStemProps {
  flower: SunflowerSpec;
}

/**
 * Renders a single organic curved sunflower stem with botanical shading
 * and unfurling serrated leaves. Animated via GSAP in SunflowerBouquet.
 */
export function AnimatedStem({ flower }: AnimatedStemProps) {
  return (
    <g className="stem-group" data-flower-id={flower.id}>
      {/* Main stem with deep botanical green gradient */}
      <path
        className="stem-path"
        d={flower.stemPath}
        fill="none"
        stroke="url(#stemGradient)"
        strokeWidth={flower.depth === 'front' ? 6.5 : 5.5}
        strokeLinecap="round"
      />
      {/* Subtle sunlit highlight along the stem */}
      <path
        className="stem-highlight"
        d={flower.stemPath}
        fill="none"
        stroke="rgba(163, 217, 119, 0.25)"
        strokeWidth={1.6}
        strokeLinecap="round"
      />

      {/* Leaves growing naturally along the stem */}
      {flower.leaves.map((leaf, idx) => (
        <g
          key={`${flower.id}-leaf-${idx}`}
          className="stem-leaf-anchor"
          transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.angle}) scale(${leaf.flip ? -leaf.scale : leaf.scale}, ${leaf.scale})`}
          data-delay-offset={leaf.delayOffset}
        >
          <g className="stem-leaf">
            {/* Heart-shaped tapered sunflower leaf */}
            <path
              d="M 0 0 C -12 -14, -18 -36, -6 -52 C -2 -57, 2 -57, 6 -52 C 18 -36, 12 -14, 0 0 Z"
              fill="url(#leafGradient)"
              stroke="#1a3316"
              strokeWidth="0.9"
            />
            {/* Central leaf midrib */}
            <path
              d="M 0 -2 Q -1 -26, 0 -48"
              fill="none"
              stroke="rgba(176, 224, 130, 0.4)"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
            {/* Lateral leaf veins */}
            <path
              d="M 0 -18 Q -6 -24, -9 -30 M 0 -28 Q 6 -34, 8 -39 M 0 -36 Q -5 -41, -6 -45"
              fill="none"
              stroke="rgba(176, 224, 130, 0.24)"
              strokeWidth="0.7"
              strokeLinecap="round"
            />
          </g>
        </g>
      ))}
    </g>
  );
}
