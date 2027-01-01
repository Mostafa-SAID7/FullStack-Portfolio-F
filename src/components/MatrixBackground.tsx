import { useEffect, useRef } from 'react';

interface MatrixBackgroundProps {
  isDark: boolean;
}

const CHARS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン01アイウエ</>{}[]()=+*#@!;:,.?ABCDEFabcdef0123456789';

export function MatrixBackground({ isDark }: MatrixBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const fontSize = 13;
    let columns = 0;
    let drops: number[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns = Math.floor(canvas.width / fontSize);
      drops = Array.from({ length: columns }, () => Math.random() * -100);
    };

    resize();
    window.addEventListener('resize', resize);

    let animId = 0;
    let lastFrameTime = 0;
    let isRunning = false;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const draw = (time: number) => {
      if (time - lastFrameTime >= 1000 / 30) {
        lastFrameTime = time;
        ctx.fillStyle = isDark
          ? 'rgba(10, 10, 10, 0.06)'
          : 'rgba(255, 255, 255, 0.07)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < drops.length; i++) {
          const char = CHARS[Math.floor(Math.random() * CHARS.length)];
          const y = drops[i] * fontSize;

          if (Math.random() > 0.95) {
            ctx.fillStyle = isDark ? 'rgba(255,255,255,0.9)' : 'rgba(30,30,30,0.85)';
          } else {
            const opacity = Math.random() * 0.4 + 0.15;
            ctx.fillStyle = isDark
              ? `rgba(220, 38, 38, ${opacity})`
              : `rgba(185, 28, 28, ${opacity})`;
          }

          ctx.font = `${fontSize}px monospace`;
          ctx.fillText(char, i * fontSize, y);

          if (y > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i] += 0.4;
        }
      }

      if (isRunning) animId = requestAnimationFrame(draw);
    };

    const start = () => {
      if (!isRunning && !document.hidden && !prefersReducedMotion) {
        isRunning = true;
        animId = requestAnimationFrame(draw);
      }
    };
    const stop = () => {
      isRunning = false;
      cancelAnimationFrame(animId);
    };
    const handleVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    if (prefersReducedMotion) draw(1000 / 30);
    else {
      document.addEventListener('visibilitychange', handleVisibilityChange);
      start();
    }

    return () => {
      stop();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', resize);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: isDark ? 0.55 : 0.35 }}
    />
  );
}
