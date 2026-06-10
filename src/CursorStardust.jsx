import React, { useEffect, useRef } from 'react';

const CursorStardust = () => {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const mouseRef = useRef({ x: 0, y: 0, lastX: 0, lastY: 0, speed: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isTouch = 
      'ontouchstart' in window || 
      navigator.maxTouchPoints > 0 || 
      window.innerWidth < 768;

    // Completely disable on mobile to ensure zero performance impact
    if (isTouch) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Glow colors: Cyan, Indigo/Purple, Emerald green, and pure stardust White
    const colors = [
      '#00f2fe', // Cyan
      '#6366f1', // Indigo
      '#10b981', // Emerald
      '#ffffff'  // Stardust White
    ];

    const handleMouseMove = (e) => {
      const mouse = mouseRef.current;
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      // Calculate speed based on distance since last frame
      const dx = mouse.x - mouse.lastX;
      const dy = mouse.y - mouse.lastY;
      mouse.speed = Math.sqrt(dx * dx + dy * dy);

      mouse.lastX = mouse.x;
      mouse.lastY = mouse.y;

      // Spawn particles based on movement speed
      const spawnCount = Math.min(5, Math.floor(mouse.speed / 4) + 1);
      
      for (let i = 0; i < spawnCount; i++) {
        // Spawn inside a small area around the cursor
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 4;
        
        // Random velocity drifting outward
        const vx = (Math.random() - 0.5) * 1.5 + (dx * 0.12);
        const vy = (Math.random() - 0.5) * 1.5 + (dy * 0.12) - 0.25; // drift slightly upward
        
        particlesRef.current.push({
          x: mouse.x + Math.cos(angle) * radius,
          y: mouse.y + Math.sin(angle) * radius,
          vx,
          vy,
          size: 2.2 + Math.random() * 2.5,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 1.0,
          decay: 0.015 + Math.random() * 0.02
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    let animationId;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const particles = particlesRef.current;

      // Limit particle count to avoid any bottleneck
      if (particles.length > 250) {
        particlesRef.current = particles.slice(particles.length - 200);
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        
        // Update position
        p.x += p.vx;
        p.y += p.vy;
        
        // Fade & shrink
        p.alpha -= p.decay;
        p.size -= p.decay * 1.5;

        // Remove dead particles
        if (p.alpha <= 0 || p.size <= 0.2) {
          particles.splice(i, 1);
          continue;
        }

        // Draw particle
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        
        // Add a soft glow effect
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 999999,
        pointerEvents: 'none',
        mixBlendMode: 'screen'
      }}
    />
  );
};

export default CursorStardust;
