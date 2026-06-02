import React, { useEffect, useRef, useState } from 'react';

const generateSphere = (rings = 6, pointsPerRing = 10) => {
  const verts = [];
  const edges = [];
  verts.push({ x: 0, y: -1, z: 0 }); // Top pole (index 0)
  verts.push({ x: 0, y: 1, z: 0 });  // Bottom pole (index 1)

  for (let r = 1; r < rings; r++) {
    const theta = (Math.PI * r) / rings;
    const sinTheta = Math.sin(theta);
    const cosTheta = Math.cos(theta);

    for (let p = 0; p < pointsPerRing; p++) {
      const phi = (2 * Math.PI * p) / pointsPerRing;
      verts.push({
        x: sinTheta * Math.cos(phi),
        y: cosTheta,
        z: sinTheta * Math.sin(phi)
      });
    }
  }

  for (let p = 0; p < pointsPerRing; p++) {
    const curr = 2 + p;
    const next = 2 + ((p + 1) % pointsPerRing);
    edges.push([0, curr]);
    edges.push([curr, next]);
  }

  for (let r = 1; r < rings - 1; r++) {
    const rOffset1 = 2 + (r - 1) * pointsPerRing;
    const rOffset2 = 2 + r * pointsPerRing;
    for (let p = 0; p < pointsPerRing; p++) {
      const curr1 = rOffset1 + p;
      const curr2 = rOffset2 + p;
      const next2 = rOffset2 + ((p + 1) % pointsPerRing);
      edges.push([curr1, curr2]);
      edges.push([curr2, next2]);
    }
  }

  const lastRingOffset = 2 + (rings - 2) * pointsPerRing;
  for (let p = 0; p < pointsPerRing; p++) {
    const curr = lastRingOffset + p;
    edges.push([1, curr]);
  }

  return { vertices: verts, edges };
};

const generateTorus = (majorSegments = 10, minorSegments = 7, R = 0.9, r = 0.4) => {
  const verts = [];
  const edges = [];

  for (let i = 0; i < majorSegments; i++) {
    const u = (2 * Math.PI * i) / majorSegments;
    const cosU = Math.cos(u);
    const sinU = Math.sin(u);

    for (let j = 0; j < minorSegments; j++) {
      const v = (2 * Math.PI * j) / minorSegments;
      const cosV = Math.cos(v);
      const sinV = Math.sin(v);

      verts.push({
        x: (R + r * cosV) * cosU,
        y: (R + r * cosV) * sinU,
        z: r * sinV
      });
    }
  }

  for (let i = 0; i < majorSegments; i++) {
    const nextI = (i + 1) % majorSegments;
    for (let j = 0; j < minorSegments; j++) {
      const nextJ = (j + 1) % minorSegments;

      const currIdx = i * minorSegments + j;
      const nextMinorIdx = i * minorSegments + nextJ;
      const nextMajorIdx = nextI * minorSegments + j;

      edges.push([currIdx, nextMinorIdx]);
      edges.push([currIdx, nextMajorIdx]);
    }
  }

  return { vertices: verts, edges };
};

const shapesData = {
  cube: {
    vertices: [
      { x: -0.7, y: -0.7, z: -0.7 },
      { x: 0.7, y: -0.7, z: -0.7 },
      { x: 0.7, y: 0.7, z: -0.7 },
      { x: -0.7, y: 0.7, z: -0.7 },
      { x: -0.7, y: -0.7, z: 0.7 },
      { x: 0.7, y: -0.7, z: 0.7 },
      { x: 0.7, y: 0.7, z: 0.7 },
      { x: -0.7, y: 0.7, z: 0.7 }
    ],
    edges: [
      [0, 1], [1, 2], [2, 3], [3, 0], // back
      [4, 5], [5, 6], [6, 7], [7, 4], // front
      [0, 4], [1, 5], [2, 6], [3, 7]  // bridge
    ]
  },
  octahedron: {
    vertices: [
      { x: 0, y: -1.1, z: 0 }, // top
      { x: 0, y: 1.1, z: 0 },  // bottom
      { x: -0.8, y: 0, z: -0.8 },
      { x: 0.8, y: 0, z: -0.8 },
      { x: 0.8, y: 0, z: 0.8 },
      { x: -0.8, y: 0, z: 0.8 }
    ],
    edges: [
      [0, 2], [0, 3], [0, 4], [0, 5], // top connections
      [1, 2], [1, 3], [1, 4], [1, 5], // bottom connections
      [2, 3], [3, 4], [4, 5], [5, 2]  // ring
    ]
  },
  sphere: generateSphere(7, 12),
  torus: generateTorus(12, 8, 0.85, 0.38)
};

// Premium Neon-Glow Colors for Space Theme (Matching project categories)
const colorsData = {
  octahedron: { r: 16, g: 185, b: 129 }, // CornAI: Emerald Green
  cube: { r: 99, g: 102, b: 241 },       // Tabayun: Cyber Indigo/Purple
  torus: { r: 6, g: 182, b: 212 },       // Hoax Detection: Cyan
  sphere: { r: 255, g: 255, b: 255 }      // Hero Globe: Pure Platinum White
};

const Interactive3DShape = ({ type = 'cube', size = 130 }) => {
  const canvasRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const anglesRef = useRef({ x: Math.random() * Math.PI, y: Math.random() * Math.PI, z: 0 });
  const mouseRef = useRef({ x: 0, y: 0 });
  const requestRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const scaleRatio = window.devicePixelRatio || 1;
    canvas.width = size * scaleRatio;
    canvas.height = size * scaleRatio;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;

    const shape = shapesData[type] || shapesData.cube;
    const color = colorsData[type] || colorsData.sphere;
    const fov = 400; // Focal length

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(scaleRatio, scaleRatio);

      const halfSize = size / 2;

      // Accelerate rotation when user hovers
      const speedMultiplier = isHovered ? 3.8 : 1.0;
      const rx = 0.007 * speedMultiplier;
      const ry = 0.013 * speedMultiplier;
      const rz = 0.004 * speedMultiplier;

      const angles = anglesRef.current;
      angles.x += rx + mouseRef.current.y * 0.06;
      angles.y += ry + mouseRef.current.x * 0.06;
      angles.z += rz;

      // Friction dampening
      mouseRef.current.x *= 0.95;
      mouseRef.current.y *= 0.95;

      const cosX = Math.cos(angles.x);
      const sinX = Math.sin(angles.x);
      const cosY = Math.cos(angles.y);
      const sinY = Math.sin(angles.y);
      const cosZ = Math.cos(angles.z);
      const sinZ = Math.sin(angles.z);

      const projected = [];

      // Calculate base projection scale with hover pulse/expansion micro-animations
      let baseScale = size * 0.35;
      if (isHovered) {
        // Slow organic breath pulse
        baseScale *= 1.08 + Math.sin(Date.now() * 0.005) * 0.02;
      }

      for (let i = 0; i < shape.vertices.length; i++) {
        const v = shape.vertices[i];

        const x = v.x * baseScale;
        const y = v.y * baseScale;
        const z = v.z * baseScale;

        // Apply rotation matrices
        let y1 = y * cosX - z * sinX;
        let z1 = y * sinX + z * cosX;

        let x2 = x * cosY + z1 * sinY;
        let z2 = -x * sinY + z1 * cosY;

        let x3 = x2 * cosZ - y1 * sinZ;
        let y3 = x2 * sinZ + y1 * cosZ;

        const distance = 250;
        const scaleK = fov / (fov + z2 + distance);
        const projX = x3 * scaleK + halfSize;
        const projY = y3 * scaleK + halfSize;

        projected.push({ x: projX, y: projY, z: z2 });
      }

      // Draw projected edges using dual-pass laser glow simulation on hover
      for (let i = 0; i < shape.edges.length; i++) {
        const edge = shape.edges[i];
        const p1 = projected[edge[0]];
        const p2 = projected[edge[1]];

        const avgZ = (p1.z + p2.z) / 2;
        const maxRange = baseScale;
        const opacity = Math.max(0.18, Math.min(0.9, 0.6 - avgZ / (maxRange * 2.5)));

        if (isHovered) {
          // Pass 1: Semi-transparent outer neon glow envelope
          ctx.strokeStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${opacity * 0.28})`;
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }

        // Pass 2: High-contrast inner laser core
        ctx.strokeStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${opacity * (isHovered ? 1.0 : 0.72)})`;
        ctx.lineWidth = isHovered ? 1.5 : 1.1;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }

      ctx.restore();
      requestRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [type, size, isHovered]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / size - 0.5;
    const y = (e.clientY - rect.top) / size - 0.5;
    mouseRef.current = { x, y };
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        mouseRef.current = { x: 0, y: 0 };
      }}
      onMouseMove={handleMouseMove}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      <canvas ref={canvasRef} />
    </div>
  );
};

export default Interactive3DShape;
