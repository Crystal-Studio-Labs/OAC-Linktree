import { useEffect, useRef } from 'react';

interface Snowflake {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  swaySpeed: number;
  swayAmp: number;
  swayOffset: number;
  kind: 'orb' | 'crystal' | 'frost';
}

const COS_6 = Array.from({ length: 6 }, (_, i) => Math.cos((i * Math.PI) / 3));
const SIN_6 = Array.from({ length: 6 }, (_, i) => Math.sin((i * Math.PI) / 3));

/**
 * Lightweight, GPU-friendly full-viewport snow & Christmas/New Year sparkle VFX overlay.
 * Avoids per-frame shadowBlur, radial gradient allocations, and nested canvas save/restore.
 */
export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let animationFrameId = 0;
    let isVisible = !document.hidden;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouseX = -1000;
    let mouseY = -1000;
    let pointerActive = false;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      pointerActive = true;
    };

    const handleMouseLeave = () => {
      pointerActive = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseX = e.touches[0].clientX;
        mouseY = e.touches[0].clientY;
        pointerActive = true;
      }
    };

    const handleTouchEnd = () => {
      pointerActive = false;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
      if (isVisible && !animationFrameId) {
        animationFrameId = requestAnimationFrame(render);
      } else if (!isVisible && animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const flakes: Snowflake[] = [];
    const flakeCount = Math.min(Math.max(Math.floor(width / 32), 26), 46);

    const colors = [
      'rgba(255, 255, 255, ',  // Crisp Snow White
      'rgba(255, 255, 255, ',  // Weighted extra white snow
      'rgba(226, 232, 240, ',  // Frost Silver
      'rgba(219, 234, 254, ',  // Ice Blue-White
      'rgba(243, 179, 52, ',   // New Year Gold Sparkle
      'rgba(217, 21, 21, ',    // Christmas Crimson Glint
    ];

    for (let i = 0; i < flakeCount; i++) {
      const rand = Math.random();
      const kind: Snowflake['kind'] = rand > 0.78 ? 'crystal' : rand > 0.25 ? 'orb' : 'frost';
      const depth = Math.random();
      const size = kind === 'crystal' ? 3.2 + depth * 2.4 : 1.5 + depth * 2.6;

      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size,
        speedX: (Math.random() - 0.5) * 0.22,
        speedY: 0.4 + depth * 1.0,
        opacity: 0.28 + depth * 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.012,
        swaySpeed: 0.008 + Math.random() * 0.014,
        swayAmp: 0.22 + Math.random() * 0.45,
        swayOffset: Math.random() * 100,
        kind,
      });
    }

    let tick = 0;

    const render = () => {
      if (!isVisible) {
        animationFrameId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      tick += 1;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.x += f.speedX + Math.sin(tick * f.swaySpeed + f.swayOffset) * f.swayAmp;
        f.y += f.speedY;
        f.rotation += f.rotationSpeed;

        if (pointerActive) {
          const dx = f.x - mouseX;
          const dy = f.y - mouseY;
          const distSq = dx * dx + dy * dy;
          if (distSq < 12100 && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (110 - dist) / 110;
            f.x += (dx / dist) * force * 1.6;
            f.y += (dy / dist) * force * 1.0;
          }
        }

        if (f.y > height + 16) {
          f.y = -16;
          f.x = Math.random() * width;
        } else if (f.x < -20) {
          f.x = width + 20;
        } else if (f.x > width + 20) {
          f.x = -20;
        }

        if (f.kind === 'crystal') {
          const r = f.size;
          const cosR = Math.cos(f.rotation);
          const sinR = Math.sin(f.rotation);
          ctx.strokeStyle = `${f.color}${f.opacity})`;
          ctx.lineWidth = 0.9;
          ctx.lineCap = 'round';
          ctx.beginPath();
          for (let arm = 0; arm < 6; arm++) {
            const ax = COS_6[arm] * cosR - SIN_6[arm] * sinR;
            const ay = COS_6[arm] * sinR + SIN_6[arm] * cosR;
            ctx.moveTo(f.x, f.y);
            ctx.lineTo(f.x + ax * r, f.y + ay * r);
          }
          ctx.stroke();
        } else if (f.kind === 'orb') {
          // Soft double-circle halo (zero per-frame gradient allocation)
          ctx.fillStyle = `${f.color}${f.opacity * 0.25})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.size * 1.45, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `${f.color}${f.opacity * 0.85})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Crisp twinkling frost dot (zero shadowBlur)
          ctx.fillStyle = `${f.color}${f.opacity * 0.28})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.size * 1.35, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `${f.color}${f.opacity})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.size * 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-30 opacity-90"
      aria-hidden="true"
    />
  );
}
