"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useSpring } from "motion/react";

export default function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const cfg = { stiffness: 220, damping: 18, mass: 0.4 };
  const x = useSpring(0, cfg);
  const y = useSpring(0, cfg);
  if (reduce) return <>{children}</>;
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current!.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.25);
  };
  const leave = () => { x.set(0); y.set(0); };
  return (
    <motion.div ref={ref} style={{ x, y }} onPointerMove={move} onPointerLeave={leave} className="inline-block">
      {children}
    </motion.div>
  );
}