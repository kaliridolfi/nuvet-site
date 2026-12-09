import { useEffect, useRef } from 'react';

interface AuroraCanvasProps {
  reducedMotion?: boolean;
  theme?: 'dark' | 'light';
}

export default function AuroraCanvas({
  reducedMotion = false,
  theme = 'dark',
}: AuroraCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);

      const isLight = theme === 'light';
      const t = reducedMotion ? 0 : timeSec * 0.22;

      if (isLight) {
        // Luminous clinical porcelain-ice base with green -> blue aurora wash
        const baseGrad = ctx.createLinearGradient(0, 0, width, height);
        baseGrad.addColorStop(0, '#f4fbfa');
        baseGrad.addColorStop(0.52, '#eff6fb');
        baseGrad.addColorStop(1, '#f3f8f9');
        ctx.fillStyle = baseGrad;
        ctx.fillRect(0, 0, width, height);

        const lightBlobs = [
          {
            x: width * (0.22 + Math.sin(t * 0.7) * 0.08),
            y: height * (0.3 + Math.cos(t * 0.5) * 0.06),
            rx: width * 0.48,
            ry: height * 0.44,
            c0: 'rgba(0, 191, 165, 0.22)',
            c1: 'rgba(0, 191, 165, 0.08)',
          },
          {
            x: width * (0.78 + Math.cos(t * 0.6) * 0.09),
            y: height * (0.36 + Math.sin(t * 0.8) * 0.08),
            rx: width * 0.5,
            ry: height * 0.46,
            c0: 'rgba(8, 127, 194, 0.22)',
            c1: 'rgba(56, 189, 248, 0.09)',
          },
          {
            x: width * (0.52 + Math.sin(t * 0.45 + 1.2) * 0.07),
            y: height * (0.64 + Math.cos(t * 0.65) * 0.05),
            rx: width * 0.52,
            ry: height * 0.36,
            c0: 'rgba(14, 165, 233, 0.14)',
            c1: 'rgba(0, 191, 165, 0.05)',
          },
        ];

        ctx.save();
        for (const b of lightBlobs) {
          ctx.save();
          ctx.translate(b.x, b.y);
          ctx.scale(1, b.ry / Math.max(1, b.rx));
          const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, b.rx);
          grad.addColorStop(0, b.c0);
          grad.addColorStop(0.52, b.c1);
          grad.addColorStop(1, 'rgba(243, 248, 249, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, b.rx, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Subtle diagonal studio veil
        const beam = ctx.createLinearGradient(width * 0.12, 0, width * 0.88, height);
        beam.addColorStop(0, 'rgba(0, 191, 165, 0.04)');
        beam.addColorStop(0.5, 'rgba(8, 127, 194, 0.07)');
        beam.addColorStop(1, 'rgba(243, 248, 249, 0)');
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.moveTo(width * 0.05, 0);
        ctx.lineTo(width * 0.55, 0);
        ctx.lineTo(width * 0.98, height);
        ctx.lineTo(width * 0.35, height);
        ctx.closePath();
        ctx.fill();

        // Subtle architectural curved grid arcs
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.055)';
        ctx.lineWidth = 1;
        const centerX = width * 0.5;
        const centerY = height * 1.15;
        for (const r of [height * 0.65, height * 0.95, height * 1.25]) {
          ctx.beginPath();
          ctx.arc(centerX, centerY, r, Math.PI * 1.08, Math.PI * 1.92);
          ctx.stroke();
        }
        ctx.restore();

        // Bottom floor blend into light canvas
        const floorGrad = ctx.createLinearGradient(0, height * 0.72, 0, height);
        floorGrad.addColorStop(0, 'rgba(243, 248, 249, 0)');
        floorGrad.addColorStop(1, '#f3f8f9');
        ctx.fillStyle = floorGrad;
        ctx.fillRect(0, height * 0.72, width, height * 0.28);
        return;
      }

      // Deep obsidian-teal-to-navy base matching NUVET green -> blue identity
      const baseGrad = ctx.createLinearGradient(0, 0, width, height);
      baseGrad.addColorStop(0, '#041416');
      baseGrad.addColorStop(0.52, '#041422');
      baseGrad.addColorStop(1, '#030a10');
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, width, height);

      // Organic aurora ribbons sweeping from NUVET green (#00bfa5) to NUVET blue (#087fc2)
      const blobs = [
        {
          x: width * (0.24 + Math.sin(t * 0.7) * 0.08),
          y: height * (0.34 + Math.cos(t * 0.5) * 0.06),
          rx: width * 0.48,
          ry: height * 0.42,
          c0: 'rgba(0, 191, 165, 0.24)',
          c1: 'rgba(0, 127, 115, 0.11)',
        },
        {
          x: width * (0.74 + Math.cos(t * 0.6) * 0.09),
          y: height * (0.38 + Math.sin(t * 0.8) * 0.08),
          rx: width * 0.50,
          ry: height * 0.46,
          c0: 'rgba(8, 127, 194, 0.34)',
          c1: 'rgba(8, 127, 194, 0.14)',
        },
        {
          x: width * (0.54 + Math.sin(t * 0.45 + 1.2) * 0.07),
          y: height * (0.62 + Math.cos(t * 0.65) * 0.05),
          rx: width * 0.52,
          ry: height * 0.38,
          c0: 'rgba(14, 165, 233, 0.20)',
          c1: 'rgba(0, 191, 165, 0.08)',
        },
      ];

      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (const b of blobs) {
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.scale(1, b.ry / Math.max(1, b.rx));
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, b.rx);
        grad.addColorStop(0, b.c0);
        grad.addColorStop(0.5, b.c1);
        grad.addColorStop(1, 'rgba(3, 10, 16, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, b.rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Soft diagonal light veil sweeping green -> blue
      const beam = ctx.createLinearGradient(width * 0.12, 0, width * 0.88, height);
      beam.addColorStop(0, 'rgba(0, 229, 190, 0.05)');
      beam.addColorStop(0.48, 'rgba(14, 165, 233, 0.10)');
      beam.addColorStop(1, 'rgba(3, 10, 16, 0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(width * 0.05, 0);
      ctx.lineTo(width * 0.55, 0);
      ctx.lineTo(width * 0.98, height);
      ctx.lineTo(width * 0.35, height);
      ctx.closePath();
      ctx.fill();

      // Subtle architectural curved grid arcs
      ctx.strokeStyle = 'rgba(184, 245, 234, 0.045)';
      ctx.lineWidth = 1;
      const centerX = width * 0.5;
      const centerY = height * 1.15;
      const radii = [height * 0.65, height * 0.95, height * 1.25];
      for (const r of radii) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, r, Math.PI * 1.08, Math.PI * 1.92);
        ctx.stroke();
      }
      ctx.restore();

      // Bottom floor vignette
      const floorGrad = ctx.createLinearGradient(0, height * 0.68, 0, height);
      floorGrad.addColorStop(0, 'rgba(3, 10, 13, 0)');
      floorGrad.addColorStop(1, '#030a0d');
      ctx.fillStyle = floorGrad;
      ctx.fillRect(0, height * 0.68, width, height * 0.32);
    };

    resize();
    drawFrame(0);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const onResize = () => {
      resize();
      if (reducedMotion) drawFrame(0);
    };
    window.addEventListener('resize', onResize, { passive: true });

    const start = performance.now();
    const tick = (now: number) => {
      if (isVisible && !reducedMotion) {
        drawFrame((now - start) / 1000);
      }
      if (!reducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };
    if (!reducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [reducedMotion, theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
