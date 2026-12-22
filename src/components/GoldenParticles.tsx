import { useEffect, useRef } from 'react';

interface GoldenParticlesProps {
  active: boolean;
}

interface Particle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  phase: number;
  phaseSpeed: number;
  baseAlpha: number;
  hue: string;
}

/**
 * Floating golden dust particles that appear in Scene 1 and drift
 * gently throughout the entire experience.
 */
export function GoldenParticles({ active }: GoldenParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let opacityMultiplier = 0;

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

    const count = width < 640 ? 28 : 48;
    const hues = ['253, 224, 71', '245, 185, 66', '255, 243, 196'];

    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.9 + Math.random() * 2.1,
      speedY: -(0.12 + Math.random() * 0.28),
      speedX: (Math.random() - 0.5) * 0.18,
      phase: Math.random() * Math.PI * 2,
      phaseSpeed: 0.012 + Math.random() * 0.02,
      baseAlpha: 0.22 + Math.random() * 0.52,
      hue: hues[Math.floor(Math.random() * hues.length)],
    }));

    const render = () => {
      if (document.hidden) {
        animationId = requestAnimationFrame(render);
        return;
      }
      ctx.clearRect(0, 0, width, height);

      if (active && opacityMultiplier < 1) {
        opacityMultiplier = Math.min(1, opacityMultiplier + 0.015);
      } else if (!active && opacityMultiplier > 0) {
        opacityMultiplier = Math.max(0, opacityMultiplier - 0.03);
      }

      if (opacityMultiplier > 0.005) {
        for (const p of particles) {
          p.y += p.speedY;
          p.phase += p.phaseSpeed;
          p.x += p.speedX + Math.sin(p.phase) * 0.14;

          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;

          const twinkle = 0.55 + 0.45 * Math.sin(p.phase * 1.4);
          const alpha = p.baseAlpha * twinkle * opacityMultiplier;

          const glowRadius = p.radius * 4.5;
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowRadius);
          grad.addColorStop(0, `rgba(${p.hue}, ${alpha})`);
          grad.addColorStop(0.35, `rgba(${p.hue}, ${alpha * 0.45})`);
          grad.addColorStop(1, `rgba(${p.hue}, 0)`);

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, glowRadius, 0, Math.PI * 2);
          ctx.fill();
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
        zIndex: 1,
      }}
    />
  );
}
