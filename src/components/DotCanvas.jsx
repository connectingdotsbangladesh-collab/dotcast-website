import { useEffect, useRef } from 'react';

// Fixed full-viewport cosmic starfield + floating 3D wireframe polyhedra (inspired by rajshamani.org)
export default function DotCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const stars = Array.from({ length: 130 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: i % 8 === 0 ? 1.8 : Math.random() * 1.1 + 0.4,
      vy: -(Math.random() * 0.25 + 0.08),
      vx: (Math.random() - 0.5) * 0.08,
      isLime: i % 7 === 0,
      alpha: Math.random() * 0.6 + 0.25,
    }));

    // 3D wireframe cubes/octahedra
    const cubeVerts = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
    ];
    const cubeEdges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];

    const shapes = [
      { cx: 0.16, cy: 0.28, size: 58, rx: 0.2, ry: 0.5, drx: 0.004, dry: 0.006, alpha: 0.16 },
      { cx: 0.84, cy: 0.24, size: 74, rx: 0.8, ry: 0.3, drx: -0.003, dry: 0.005, alpha: 0.14 },
      { cx: 0.78, cy: 0.75, size: 50, rx: 0.5, ry: 0.9, drx: 0.005, dry: -0.004, alpha: 0.12 },
    ];

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', onResize);

    const project = (v, rx, ry, size, ox, oy) => {
      let [x, y, z] = v;
      // Rotate Y
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;
      // Rotate X
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const scale = 3.2 / (4.5 - z2);
      return [ox + x1 * size * scale, oy + y2 * size * scale];
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Stars
      for (const s of stars) {
        s.y += s.vy;
        s.x += s.vx;
        if (s.y < 0) s.y = height;
        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.isLime
          ? `rgba(163, 230, 53, ${s.alpha})`
          : `rgba(255, 255, 255, ${s.alpha * 0.75})`;
        ctx.fill();
      }

      // 3D Wireframe Polyhedra
      for (const sh of shapes) {
        sh.rx += sh.drx;
        sh.ry += sh.dry;
        const ox = sh.cx * width;
        const oy = sh.cy * height;
        const pts = cubeVerts.map((v) => project(v, sh.rx, sh.ry, sh.size, ox, oy));

        ctx.beginPath();
        for (const [a, b] of cubeEdges) {
          ctx.moveTo(pts[a][0], pts[a][1]);
          ctx.lineTo(pts[b][0], pts[b][1]);
        }
        ctx.strokeStyle = `rgba(163, 230, 53, ${sh.alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
