"use client";
import { useEffect, useRef } from "react";
const LAYERS = [
  { c: "#D2763F", y: 0.60, amp: 0.045, f: 2.1, sp: 0.020, px: 8 },
  { c: "#B5532E", y: 0.67, amp: 0.055, f: 1.7, sp: -0.030, px: 16 },
  { c: "#86391F", y: 0.74, amp: 0.060, f: 2.6, sp: 0.040, px: 28 },
  { c: "#4A2416", y: 0.82, amp: 0.050, f: 1.9, sp: -0.050, px: 44 },
  { c: "#17120F", y: 0.91, amp: 0.040, f: 3.1, sp: 0.060, px: 64 },
];
export default function DuneCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, g = c.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let w = 0, h = 0, step = 8, raf = 0, mx = 0, tx = 0, visible = true;
    const stars = Array.from({ length: 80 }, () => ({ x: Math.random(), y: Math.random() * 0.42, r: Math.random() + 0.3, p: Math.random() * 6 }));
    const resize = () => {
      w = c.clientWidth; h = c.clientHeight; step = w < 768 ? 14 : 8;
      const dpr = Math.min(devicePixelRatio || 1, w < 768 ? 1.5 : 2); // tope en celulares
      c.width = w * dpr; c.height = h * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); draw(performance.now());
    };
    const move = (e: PointerEvent) => { tx = e.clientX / w - 0.5; };
    function draw(ms: number) {
      const t = ms / 1000; mx += (tx - mx) * 0.05;
      const sky = g.createLinearGradient(0, 0, 0, h * 0.8);
      [[0, "#17120F"], [0.3, "#3A1A12"], [0.55, "#B5532E"], [0.75, "#E8782A"], [1, "#E2B563"]].forEach(([o, col]) => sky.addColorStop(o as number, col as string));
      g.fillStyle = sky; g.fillRect(0, 0, w, h);
      stars.forEach((s) => { g.globalAlpha = Math.max(0, (0.35 + 0.35 * Math.sin(t * 1.2 + s.p)) * (1 - s.y * 2)); g.fillStyle = "#F2E8D5"; g.beginPath(); g.arc(s.x * w, s.y * h, s.r, 0, 7); g.fill(); });
      g.globalAlpha = 1;
      const sx = w * (w < 768 ? 0.62 : 0.72) - mx * 20, sy = h * (0.55 + Math.sin(t * 0.25) * 0.01), r = Math.min(w, h) * 0.17;
      const glow = g.createRadialGradient(sx, sy, r * 0.4, sx, sy, r * 4);
      glow.addColorStop(0, "rgba(255,200,110,.75)"); glow.addColorStop(1, "rgba(232,120,42,0)");
      g.fillStyle = glow; g.fillRect(0, 0, w, h);
      const disc = g.createLinearGradient(0, sy - r, 0, sy + r);
      disc.addColorStop(0, "#F6D589"); disc.addColorStop(1, "#E8782A");
      g.fillStyle = disc; g.beginPath(); g.arc(sx, sy, r, 0, 7); g.fill();
      LAYERS.forEach((L, i) => {
        const off = mx * -L.px, base = h * L.y;
        g.beginPath(); g.moveTo(0, h);
        for (let x = 0; x <= w + step; x += step) {
          const u = ((x + off) / w) * L.f * Math.PI * 2 + t * L.sp + i * 1.7;
          g.lineTo(x, base + (Math.sin(u) + 0.55 * Math.sin(u * 2.3 + i) + 0.25 * Math.sin(u * 5.1)) * L.amp * h);
        }
        g.lineTo(w, h); g.closePath(); g.fillStyle = L.c; g.fill();
        if (i < 3) { const hz = g.createLinearGradient(0, base - h * 0.08, 0, base + h * 0.1); hz.addColorStop(0, "rgba(226,181,99,0)"); hz.addColorStop(1, "rgba(226,181,99,.16)"); g.fillStyle = hz; g.fill(); }
      });
    }
    const loop = (ms: number) => { draw(ms); if (!still && visible && !document.hidden) raf = requestAnimationFrame(loop); };
    const kick = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); }); io.observe(c);
    resize(); kick();
    addEventListener("resize", resize); document.addEventListener("visibilitychange", kick);
    if (fine) addEventListener("pointermove", move, { passive: true });
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", resize); removeEventListener("pointermove", move); document.removeEventListener("visibilitychange", kick); };
  }, []);
  return <canvas ref={ref} className="canvas-in absolute inset-0 h-full w-full" aria-hidden />;
}
