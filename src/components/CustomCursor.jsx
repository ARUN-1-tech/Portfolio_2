import React, { useEffect, useRef } from 'react';

/**
 * Smooth particle trail cursor animation matched to the portfolio palette.
 */
export default function CustomCursor() {
  const canvasRef = useRef(null);
  const mouse = useRef({ x: -100, y: -100 });
  const lastMouse = useRef({ x: -100, y: -100 });
  const hasMoved = useRef(false);
  const isHovered = useRef(false);
  const isTouch = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onTouchStart = () => {
      isTouch.current = true;
      canvas.style.display = 'none';
    };

    const onMouseMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (!hasMoved.current) {
        hasMoved.current = true;
        lastMouse.current = { x: e.clientX, y: e.clientY };
      }
    };

    const onMouseOver = (e) => {
      const t = e.target;
      if (!t) return;
      isHovered.current = !!(
        t.closest('a, button, input, textarea, [role="button"], .glass-card, .tech-card, .mid-cert-card, .project-card')
      );
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);
    window.addEventListener('touchstart', onTouchStart, { passive: true });

    const particles = [];
    const maxParticles = 140;

    class TrailParticle {
      constructor(x, y, vx, vy, hovered) {
        this.x = x;
        this.y = y;
        this.vx = vx * 0.12 + (Math.random() - 0.5) * 0.9;
        this.vy = vy * 0.12 + (Math.random() - 0.5) * 0.9 - 0.25;
        this.size = hovered ? Math.random() * 3.6 + 2.2 : Math.random() * 2.6 + 1.4;
        this.maxLife = hovered ? 38 : 30;
        this.life = this.maxLife;
        // Alternate warm copper-sienna (#d0764c) and soft cream/teal highlights
        this.isWarm = Math.random() > 0.28;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vx *= 0.96;
        this.vy *= 0.96;
        this.life -= 1;
        this.size *= 0.965;
      }

      draw() {
        const alpha = Math.max(0, this.life / this.maxLife);
        if (alpha <= 0 || this.size <= 0.15) return;

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.isWarm
          ? `rgba(218, 128, 84, ${alpha * 0.9})`
          : `rgba(148, 184, 186, ${alpha * 0.75})`;
        ctx.fill();
      }
    }

    let rafId;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (isTouch.current || !hasMoved.current) {
        rafId = requestAnimationFrame(animate);
        return;
      }

      const dx = mouse.current.x - lastMouse.current.x;
      const dy = mouse.current.y - lastMouse.current.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 0.4) {
        const steps = Math.min(6, Math.ceil(dist / 4));
        for (let i = 0; i < steps; i++) {
          const t = i / steps;
          if (particles.length < maxParticles) {
            particles.push(
              new TrailParticle(
                lastMouse.current.x + dx * t,
                lastMouse.current.y + dy * t,
                dx,
                dy,
                isHovered.current
              )
            );
          }
        }
      }

      lastMouse.current = { ...mouse.current };

      ctx.globalCompositeOperation = 'lighter';
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();
        p.draw();
        if (p.life <= 0 || p.size <= 0.15) {
          particles.splice(i, 1);
        }
      }

      // Crisp minimal pointer core
      ctx.globalCompositeOperation = 'source-over';
      ctx.beginPath();
      ctx.arc(mouse.current.x, mouse.current.y, isHovered.current ? 4.5 : 3.2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(232, 160, 122, 0.95)';
      ctx.fill();

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      window.removeEventListener('touchstart', onTouchStart);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="custom-cursor-canvas"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 999999,
      }}
    />
  );
}
