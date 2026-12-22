import { useEffect, useRef } from 'react';

interface FloatingPetalsProps {
  active: boolean;
}

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  flutterPhase: number;
  flutterSpeed: number;
  alpha: number;
}

/**
 * Gently falling sunflower petals that drift around the bouquet
 * once blooming begins and continue softly afterwards.
 */
export function FloatingPetals({ active }: FloatingPetalsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let globalAlpha = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const count = width < 640 ? 10 : 16;

    const spawnPetal = (initial = false): Petal => ({
      x: Math.random() * width,
      y: initial ? -Math.random() * height : -24 - Math.random() * 60,
      size: 7 + Math.random() * 7,
      speedY: 0.45 + Math.random() * 0.55,
      speedX: (Math.random() - 0.5) * 0.35,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.018,
      flutterPhase: Math.random() * Math.PI * 2,
      flutterSpeed: 0.02 + Math.random() * 0.022,
      alpha: 0.45 + Math.random() * 0.4,
    });

    const petals: Petal[] = Array.from({ length: count }, () => spawnPetal(true));

    const drawPetal = (p: Petal, masterAlpha: number) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      const tilt = 0.55 + 0.45 * Math.cos(p.flutterPhase);
      ctx.scale(1, tilt);
      ctx.globalAlpha = p.alpha * masterAlpha;

      const s = p.size;
      const grad = ctx.createLinearGradient(0, -s, 0, s);
      grad.addColorStop(0, '#fde047');
      grad.addColorStop(0.55, '#f59e0b');
      grad.addColorStop(1, '#b45309');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.55, -s * 0.35, s * 0.5, s * 0.45, 0, s);
      ctx.bezierCurveTo(-s * 0.5, s * 0.45, -s * 0.55, -s * 0.35, 0, -s);
      ctx.closePath();
      ctx.fill();

      // Subtle central vein
      ctx.strokeStyle = 'rgba(146, 64, 14, 0.35)';
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.65);
      ctx.lineTo(0, s * 0.75);
      ctx.stroke();

      ctx.restore();
    };

    const render = () => {
      if (document.hidden) {
        animationId = requestAnimationFrame(render);
        return;
      }
      ctx.clearRect(0, 0, width, height);

      if (active && globalAlpha < 1) {
        globalAlpha = Math.min(1, globalAlpha + 0.012);
      } else if (!active && globalAlpha > 0) {
        globalAlpha = Math.max(0, globalAlpha - 0.04);
      }

      if (globalAlpha > 0.005) {
        for (let i = 0; i < petals.length; i++) {
          const p = petals[i];
          p.flutterPhase += p.flutterSpeed;
          p.y += p.speedY;
          p.x += p.speedX + Math.sin(p.flutterPhase) * 0.42;
          p.rotation += p.rotationSpeed;

          if (p.y > height + 30) {
            petals[i] = spawnPetal(false);
          }
          drawPetal(p, globalAlpha);
        }
      }

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 4,
      }}
    />
  );
}
