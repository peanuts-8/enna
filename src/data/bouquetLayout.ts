export interface LeafSpec {
  x: number;
  y: number;
  angle: number;
  scale: number;
  flip?: boolean;
  delayOffset: number;
}

export interface SunflowerSpec {
  id: string;
  cx: number;
  cy: number;
  scale: number;
  tilt: number;
  depth: 'back' | 'mid' | 'front';
  bloomOrder: number;
  stemPath: string;
  leaves: LeafSpec[];
}

/**
 * Curated 9-sunflower bouquet layout in a 600x680 coordinate space.
 * All stems converge gracefully through the ribbon tie-point around (300, 485)
 * and fan out to form a dense, balanced, professionally arranged bouquet.
 */
export const BOUQUET_FLOWERS: SunflowerSpec[] = [
  // Back layer (depth & silhouette)
  {
    id: 'sf-top-left',
    cx: 215,
    cy: 168,
    scale: 0.78,
    tilt: -14,
    depth: 'back',
    bloomOrder: 2,
    stemPath: 'M 308 648 C 306 580, 303 525, 298 485 C 282 375, 245 265, 215 168',
    leaves: [
      { x: 266, y: 348, angle: -48, scale: 0.85, delayOffset: 0.35 },
      { x: 240, y: 262, angle: 42, scale: 0.72, flip: true, delayOffset: 0.55 },
    ],
  },
  {
    id: 'sf-top-right',
    cx: 386,
    cy: 172,
    scale: 0.76,
    tilt: 15,
    depth: 'back',
    bloomOrder: 3,
    stemPath: 'M 292 648 C 295 580, 298 525, 302 485 C 320 375, 358 268, 386 172',
    leaves: [
      { x: 336, y: 350, angle: 46, scale: 0.84, flip: true, delayOffset: 0.38 },
      { x: 362, y: 264, angle: -40, scale: 0.7, delayOffset: 0.58 },
    ],
  },
  {
    id: 'sf-top-center',
    cx: 302,
    cy: 144,
    scale: 0.86,
    tilt: 2,
    depth: 'back',
    bloomOrder: 1,
    stemPath: 'M 300 652 C 300 585, 300 530, 300 485 C 300 370, 301 255, 302 144',
    leaves: [
      { x: 300, y: 332, angle: -44, scale: 0.88, delayOffset: 0.32 },
      { x: 301, y: 248, angle: 46, scale: 0.78, flip: true, delayOffset: 0.52 },
    ],
  },

  // Mid layer (volume & width)
  {
    id: 'sf-mid-left',
    cx: 154,
    cy: 256,
    scale: 0.82,
    tilt: -26,
    depth: 'mid',
    bloomOrder: 4,
    stemPath: 'M 314 646 C 310 580, 305 525, 296 485 C 266 402, 204 328, 154 256',
    leaves: [
      { x: 244, y: 396, angle: -56, scale: 0.92, delayOffset: 0.36 },
      { x: 192, y: 325, angle: 34, scale: 0.76, flip: true, delayOffset: 0.56 },
    ],
  },
  {
    id: 'sf-mid-right',
    cx: 446,
    cy: 258,
    scale: 0.82,
    tilt: 26,
    depth: 'mid',
    bloomOrder: 5,
    stemPath: 'M 286 646 C 290 580, 296 525, 304 485 C 336 402, 398 328, 446 258',
    leaves: [
      { x: 358, y: 396, angle: 56, scale: 0.92, flip: true, delayOffset: 0.38 },
      { x: 408, y: 324, angle: -34, scale: 0.76, delayOffset: 0.58 },
    ],
  },
  {
    id: 'sf-inner-left',
    cx: 228,
    cy: 296,
    scale: 0.88,
    tilt: -12,
    depth: 'mid',
    bloomOrder: 6,
    stemPath: 'M 305 648 C 303 582, 301 526, 298 485 C 284 420, 254 356, 228 296',
    leaves: [
      { x: 264, y: 404, angle: -42, scale: 0.82, delayOffset: 0.4 },
    ],
  },
  {
    id: 'sf-inner-right',
    cx: 374,
    cy: 298,
    scale: 0.88,
    tilt: 12,
    depth: 'mid',
    bloomOrder: 7,
    stemPath: 'M 295 648 C 297 582, 299 526, 302 485 C 318 420, 348 356, 374 298',
    leaves: [
      { x: 338, y: 404, angle: 42, scale: 0.82, flip: true, delayOffset: 0.42 },
    ],
  },

  // Front hero layer (focal point)
  {
    id: 'sf-hero-center',
    cx: 300,
    cy: 236,
    scale: 1.0,
    tilt: 0,
    depth: 'front',
    bloomOrder: 0,
    stemPath: 'M 300 654 C 300 584, 300 528, 300 485 C 300 400, 300 318, 300 236',
    leaves: [
      { x: 298, y: 392, angle: -46, scale: 0.9, delayOffset: 0.34 },
      { x: 302, y: 342, angle: 48, scale: 0.85, flip: true, delayOffset: 0.48 },
    ],
  },
  {
    id: 'sf-front-low',
    cx: 300,
    cy: 344,
    scale: 0.9,
    tilt: -3,
    depth: 'front',
    bloomOrder: 8,
    stemPath: 'M 302 650 C 301 584, 300 528, 300 485 C 300 436, 300 390, 300 344',
    leaves: [
      { x: 299, y: 428, angle: -50, scale: 0.86, delayOffset: 0.44 },
      { x: 301, y: 412, angle: 50, scale: 0.84, flip: true, delayOffset: 0.5 },
    ],
  },
];
