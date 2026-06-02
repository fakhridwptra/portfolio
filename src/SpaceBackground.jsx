import React, { useEffect, useRef } from 'react';

const SpaceBackground = ({ isWarping }) => {
  const canvasRef = useRef(null);
  const starsRef = useRef([]);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const speedRef = useRef(1.2);
  const requestRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Detect touch device/mobile
    const isMobile = 
      typeof window !== 'undefined' && 
      ('ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth < 768);

    // Set dimensions
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize stars
    const maxDepth = 1000;
    const numStars = isMobile ? 60 : 180;
    const stars = [];
    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: (Math.random() - 0.5) * window.innerWidth * 1.5,
        y: (Math.random() - 0.5) * window.innerHeight * 1.5,
        z: Math.random() * maxDepth,
        size: 0.6 + Math.random() * 1.6,
        px: 0,
        py: 0
      });
    }
    starsRef.current = stars;

    // Track mouse on desktop
    const handleMouseMove = (e) => {
      if (isMobile) return;
      // Calculate normalized coords (-0.5 to 0.5)
      mouseRef.current.targetX = (e.clientX / window.innerWidth) - 0.5;
      mouseRef.current.targetY = (e.clientY / window.innerHeight) - 0.5;
    };

    if (!isMobile) {
      window.addEventListener('mousemove', handleMouseMove);
    }

    // Animation Loop
    const draw = () => {
      // Clear canvas with a transparent slate to allow App.css radial nebula gradients to show through
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const width = canvas.width;
      const height = canvas.height;

      // Smoothly interpolate mouse coordinates for organic parallax lag
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Set projection centers with subtle cursor-driven camera panning
      const centerX = width / 2 - mouse.x * (isMobile ? 0 : 60);
      const centerY = height / 2 - mouse.y * (isMobile ? 0 : 60);

      // Smoothly interpolate speed for cinematic acceleration/deceleration
      const targetSpeed = isWarping ? 32 : 1.2;
      speedRef.current += (targetSpeed - speedRef.current) * 0.08;
      const speed = speedRef.current;

      ctx.fillStyle = '#ffffff';
      
      // Select stroke styles for warp tails
      ctx.strokeStyle = `rgba(255, 255, 255, ${isWarping ? 0.4 : 0})`;
      ctx.lineWidth = 1.5;

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];

        // Move star closer along Z-axis (forward movement)
        star.z -= speed;

        // Reset star if it passes the camera viewport
        if (star.z <= 0) {
          star.z = maxDepth;
          star.x = (Math.random() - 0.5) * width * 1.5;
          star.y = (Math.random() - 0.5) * height * 1.5;
          // Reset previous positions to prevent visual glitches on warp resets
          star.px = 0;
          star.py = 0;
        }

        // 3D Perspective Projection
        const k = 180.0 / star.z;
        const x = star.x * k + centerX;
        const y = star.y * k + centerY;

        // Calculate opacity based on Z depth (closer = brighter, farther = faint)
        const depthOpacity = Math.max(0, Math.min(1, 1 - star.z / maxDepth));

        if (star.px !== 0 && star.py !== 0 && isWarping) {
          // Hyperspace warp stretch: Draw line from previous projection to current projection
          ctx.strokeStyle = `rgba(255, 255, 255, ${depthOpacity * 0.65})`;
          ctx.beginPath();
          ctx.moveTo(star.px, star.py);
          ctx.lineTo(x, y);
          ctx.stroke();
        } else {
          // Faint star glow representation: Draw simple circles/squares
          ctx.fillStyle = `rgba(255, 255, 255, ${depthOpacity})`;
          ctx.beginPath();
          ctx.arc(x, y, star.size * (k * 0.25 + 0.55), 0, Math.PI * 2);
          ctx.fill();
        }

        // Cache coordinates to create motion blur vectors in the next frame
        star.px = x;
        star.py = y;
      }

      requestRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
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
