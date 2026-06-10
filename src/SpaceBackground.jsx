import React, { useEffect, useRef } from 'react';

const SpaceBackground = ({ isWarping }) => {
  const canvasRef = useRef(null);
  const starsRef = useRef([]);
  const shootingStarsRef = useRef([]);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const speedRef = useRef(1.2);
  const requestRef = useRef(null);

  // On mobile: completely disable canvas to save CPU/GPU (CursorStardust also disabled on mobile)
  const isMobileDevice =
    typeof window !== 'undefined' &&
    ('ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth <= 768);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = 
      typeof window !== 'undefined' && 
      ('ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth < 768);

    // On mobile: use lightweight 30fps throttled rendering
    let lastFrame = 0;
    const targetFPS = isMobile ? 30 : 60;
    const frameInterval = 1000 / targetFPS;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Track scroll velocity for hyperspace warp speed effect on scroll
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let scrollTimeout = null;

    const handleScrollVelocity = () => {
      const currentScrollY = window.scrollY;
      const diff = Math.abs(currentScrollY - lastScrollY);
      
      // Calculate scroll velocity and clamp it to avoid excessive warping
      scrollVelocity = Math.min(32, diff * 0.6); 
      lastScrollY = currentScrollY;

      // Clear previous timeout
      if (scrollTimeout) clearTimeout(scrollTimeout);
      
      // Decay velocity back to zero when scrolling stops
      scrollTimeout = setTimeout(() => {
        scrollVelocity = 0;
      }, 50);
    };

    window.addEventListener('scroll', handleScrollVelocity, { passive: true });

    // Initialize stars (Dual-layer setup: Background stars and Foreground stars)
    const maxDepth = 1000;
    const numStars = isMobile ? 60 : 200;
    const stars = [];
    for (let i = 0; i < numStars; i++) {
      const isForeground = !isMobile && Math.random() > 0.65;
      stars.push({
        x: (Math.random() - 0.5) * window.innerWidth * 1.6,
        y: (Math.random() - 0.5) * window.innerHeight * 1.6,
        z: Math.random() * maxDepth,
        size: isForeground ? 1.4 + Math.random() * 1.4 : 0.6 + Math.random() * 0.8,
        layer: isForeground ? 'fg' : 'bg',
        px: 0,
        py: 0
      });
    }
    starsRef.current = stars;

    const handleMouseMove = (e) => {
      if (isMobile) return;
      mouseRef.current.targetX = (e.clientX / window.innerWidth) - 0.5;
      mouseRef.current.targetY = (e.clientY / window.innerHeight) - 0.5;
    };

    if (!isMobile) {
      window.addEventListener('mousemove', handleMouseMove);
    }

    // Animation Loop
    const draw = (timestamp) => {
      // FPS throttle: on mobile cap at 30fps to save battery/CPU
      if (isMobile && timestamp - lastFrame < frameInterval) {
        requestRef.current = requestAnimationFrame(draw);
        return;
      }
      lastFrame = timestamp;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const width = canvas.width;
      const height = canvas.height;

      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;

      const centerX = width / 2 - mouse.x * (isMobile ? 0 : 50);
      const centerY = height / 2 - mouse.y * (isMobile ? 0 : 50);

      // targetSpeed is driven by BOTH manual navbar clicks (isWarping) and manual scroll velocity
      const targetSpeed = isWarping ? 36 : (1.2 + scrollVelocity);
      speedRef.current += (targetSpeed - speedRef.current) * 0.08;
      const speed = speedRef.current;

      // 1. UPDATE AND DRAW STARS
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];

        // Layer-dependent speed multipliers (Parallax depth)
        const speedMult = star.layer === 'fg' ? 1.45 : 0.65;
        star.z -= speed * speedMult;

        if (star.z <= 0) {
          star.z = maxDepth;
          star.x = (Math.random() - 0.5) * width * 1.6;
          star.y = (Math.random() - 0.5) * height * 1.6;
          star.px = 0;
          star.py = 0;
        }

        const k = 180.0 / star.z;
        const x = star.x * k + centerX;
        const y = star.y * k + centerY;

        const depthOpacity = Math.max(0, Math.min(1, 1 - star.z / maxDepth));

        // On mobile: always draw simple dots (no warp trails) to save render time
        if (!isMobile && star.px !== 0 && star.py !== 0 && speed > 5) {
          // Double-drawing laser glow trails for warp speed effects
          // Outer glow envelope (thick, transparent)
          ctx.strokeStyle = `rgba(255, 255, 255, ${depthOpacity * 0.16})`;
          ctx.lineWidth = star.layer === 'fg' ? 4.5 : 2.5;
          ctx.beginPath();
          ctx.moveTo(star.px, star.py);
          ctx.lineTo(x, y);
          ctx.stroke();

          // Inner core laser (thin, solid)
          ctx.strokeStyle = `rgba(255, 255, 255, ${depthOpacity * 0.95})`;
          ctx.lineWidth = star.layer === 'fg' ? 1.6 : 0.9;
          ctx.beginPath();
          ctx.moveTo(star.px, star.py);
          ctx.lineTo(x, y);
          ctx.stroke();
        } else {
          // Standard star representation
          ctx.fillStyle = `rgba(255, 255, 255, ${depthOpacity * (star.layer === 'fg' ? 0.9 : 0.6)})`;
          ctx.beginPath();
          ctx.arc(x, y, star.size * (k * 0.2 + 0.6), 0, Math.PI * 2);
          ctx.fill();
        }

        star.px = x;
        star.py = y;
      }

      // 2. UPDATE AND DRAW SHOOTING STARS (Desktop only)
      if (!isMobile) {
        const shootingStars = shootingStarsRef.current;

        // Spawn new shooting stars randomly (approx. 1.2% chance per frame)
        if (Math.random() < 0.012 && shootingStars.length < 3 && speed < 5) {
          shootingStars.push({
            x: Math.random() * width,
            y: Math.random() * height * 0.45,
            dx: (6 + Math.random() * 9) * (Math.random() > 0.5 ? 1 : -1),
            dy: 3 + Math.random() * 4,
            length: 80 + Math.random() * 120,
            opacity: 0.8,
            life: 25 + Math.random() * 25
          });
        }

        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const ss = shootingStars[i];
          ss.x += ss.dx;
          ss.y += ss.dy;
          ss.opacity -= 0.8 / ss.life;
          ss.life--;

          if (ss.life <= 0 || ss.opacity <= 0) {
            shootingStars.splice(i, 1);
            continue;
          }

          // Draw shooting star laser trail
          ctx.save();
          const grad = ctx.createLinearGradient(ss.x - ss.dx * ss.length * 0.1, ss.y - ss.dy * ss.length * 0.1, ss.x, ss.y);
          grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
          grad.addColorStop(0.8, `rgba(255, 255, 255, ${ss.opacity * 0.2})`);
          grad.addColorStop(1, `rgba(255, 255, 255, ${ss.opacity})`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(ss.x - ss.dx * ss.length * 0.1, ss.y - ss.dy * ss.length * 0.1);
          ctx.lineTo(ss.x, ss.y);
          ctx.stroke();
          ctx.restore();
        }
      }

      requestRef.current = requestAnimationFrame(draw);
    };

    draw(0);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('scroll', handleScrollVelocity);
      if (scrollTimeout) clearTimeout(scrollTimeout);
      if (!isMobile) {
        window.removeEventListener('mousemove', handleMouseMove);
      }
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [isWarping]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
        mixBlendMode: 'screen'
      }}
    />
  );
};

export default SpaceBackground;
