const Cactus = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#14110F" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M0 0V-190M0 -70H-34V-120M0 -105H34V-150" />
  </g>
);
export default function HeroBackground() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top,#14110F 0%,#4a1f14 18%,#B5502F 42%,#E0762B 62%,#E3B35B 80%,#F1E6D3 100%)" }} />
      <div className="sun absolute left-1/2 bottom-[26%] h-[46vmin] w-[46vmin] rounded-full" style={{ background: "radial-gradient(circle,#fff3d6 0%,#E3B35B 35%,rgba(224,118,43,0) 70%)", transform: "translateX(-50%)" }} />
      <svg className="absolute bottom-0 h-[55%] w-full" viewBox="0 0 1440 440" preserveAspectRatio="xMidYMax slice">
        <path d="M0 250C220 170 380 230 600 190S1000 120 1200 200 1380 190 1440 170V440H0Z" fill="#7a2f1b" opacity=".85" />
        <path d="M0 300C180 250 420 320 700 270S1120 230 1440 290V440H0Z" fill="#3a1810" />
        <Cactus x={250} y={330} s={1.1} /><Cactus x={1120} y={300} s={.8} /><Cactus x={1290} y={340} s={1.3} />
        <path d="M0 370C300 330 520 400 820 360S1250 340 1440 370V440H0Z" fill="#14110F" />
      </svg>
      <svg className="absolute inset-0 h-full w-full opacity-[.18] mix-blend-overlay"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" /></filter><rect width="100%" height="100%" filter="url(#g)" /></svg>
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-carbon/70 to-transparent" />
    </div>
  );
}
