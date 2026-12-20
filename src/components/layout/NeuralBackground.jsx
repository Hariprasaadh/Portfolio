import { useEffect, useRef } from "react";

// Lightweight 2D neural-network canvas: drifting nodes joined by fading synapses, nudged by the cursor.
export const NeuralBackground = () => {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mouse = { x: -999, y: -999 };
    let w, h, raf, nodes;
    const LINK = 140;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const n = Math.min(70, Math.floor((w * h) / 22000));
      nodes = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      }));
    };
    const onMove = (e) => ((mouse.x = e.clientX), (mouse.y = e.clientY));

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const a of nodes) {
        a.x = (a.x + a.vx + w) % w;
        a.y = (a.y + a.vy + h) % h;
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        ctx.fillStyle = dm < 160 ? "rgba(0,229,255,.9)" : "rgba(112,0,255,.55)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, dm < 160 ? 2.4 : 1.6, 0, 6.283);
        ctx.fill();
      }
      for (let i = 0; i < nodes.length; i++)
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (d < LINK) {
            ctx.strokeStyle = `rgba(0,229,255,${(1 - d / LINK) * 0.22})`;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="neural-bg" aria-hidden="true" />;
};

export default NeuralBackground;
