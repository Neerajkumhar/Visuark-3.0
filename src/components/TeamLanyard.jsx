import { motion, useMotionValue, useTransform, animate } from "motion/react";
import { useRef } from "react";

const PEOPLE = [
  {
    name: "Neeraj Kumhar",
    role: "Founder",
    initials: "NK",
    id: "VSK-001",
    note: "Leads Visuark's vision and creative direction.",
  },
  {
    name: "Sunil Sharma",
    role: "CEO",
    initials: "SS",
    id: "VSK-002",
    note: "Drives operations, growth, and client partnerships.",
  },
];

function LanyardCard({ person, delay = 0 }) {
  const cardRef = useRef(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    rotateY.set(px * 14);
    rotateX.set(-py * 14);
  };
  const handleLeave = () => {
    animate(rotateX, 0, { type: "spring", stiffness: 180, damping: 18 });
    animate(rotateY, 0, { type: "spring", stiffness: 180, damping: 18 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -60, rotate: -6 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center"
    >
      {/* lanyard strap */}
      <div className="relative flex flex-col items-center">
        <div className="w-[2px] h-16 sm:h-20 bg-gradient-to-b from-[#76BDE0]/10 via-[#76BDE0]/70 to-[#B4DBEE]" />
        <div className="w-10 h-3 rounded-sm bg-[#1a3a4a] border border-[#76BDE0]/30 shadow-sm" />
        <div className="w-[2px] h-4 bg-[#B4DBEE]/80" />
        <div className="w-5 h-5 rounded-full border-2 border-[#B4DBEE]/70 bg-[#0C2A3A] -mt-1 z-10 shadow-[0_0_0_3px_rgba(12,42,58,0.6)]" />
      </div>

      {/* swing wrapper */}
      <motion.div
        animate={{ rotate: [0, 1.2, 0, -1.2, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay }}
        style={{ transformOrigin: "top center" }}
        className="w-full max-w-[300px]"
      >
        <motion.div
          ref={cardRef}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative rounded-[1.4rem] overflow-hidden border border-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.35)] bg-[#102f41]"
        >
          {/* card top / photo area */}
          <div className="relative h-[320px] sm:h-[340px] bg-gradient-to-b from-[#1a4f68] via-[#123d53] to-[#0e2f40] overflow-hidden">
            <div className="absolute inset-0 opacity-30" style={{backgroundImage:"radial-gradient(circle at 20% 20%, #76BDE0 0, transparent 45%), radial-gradient(circle at 80% 30%, #379ED2 0, transparent 35%)"}} />
            <div className="absolute inset-0" style={{backgroundImage:"linear-gradient(rgba(180,219,238,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(180,219,238,0.06) 1px, transparent 1px)", backgroundSize:"28px 28px"}} />
            {/* big initial / avatar */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <div className="absolute -inset-6 rounded-full bg-brand/20 blur-2xl" />
                <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-full bg-gradient-to-br from-[#76BDE0] to-[#23729A] flex items-center justify-center text-white font-display text-5xl sm:text-6xl shadow-[0_10px_30px_rgba(55,158,210,0.35)] border border-white/20">
                  {person.initials}
                </div>
              </div>
            </div>
            {/* top badges */}
            <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
              <div className="glass-dark rounded-lg px-2.5 py-1.5">
                <img src="/visuark-logo.png" alt="Visuark" className="h-4 w-auto object-contain brightness-110" />
              </div>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#B4DBEE]/60 font-semibold">{person.id}</span>
            </div>
            {/* bottom fade */}
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#102f41] to-transparent" />
          </div>

          {/* card details */}
          <div className="px-6 pb-6 pt-2 relative">
            <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-sky/70 mb-2">Visuark Team</p>
            <h3 className="font-display text-3xl text-white leading-none tracking-tight">{person.name}</h3>
            <div className="mt-3 flex items-center justify-between gap-3">
              <span className="inline-flex items-center rounded-full bg-brand/20 border border-brand/30 px-3 py-1 text-xs font-semibold text-[#9DD4EE]">
                {person.role}
              </span>
              <span className="h-px flex-1 bg-white/10" />
              <span className="text-[10px] tracking-[0.16em] uppercase text-white/35">Visuark</span>
            </div>
            <p className="mt-4 text-sm text-[#CFE6F2]/60 leading-relaxed">{person.note}</p>

            {/* barcode-ish footer */}
            <div className="mt-5 pt-4 border-t border-white/10 flex items-end justify-between gap-4">
              <div className="flex items-end gap-[2px] h-8 opacity-45" aria-hidden="true">
                {[2,1,3,1,2,4,1,2,1,3,2,1,4,1,2,3,1,2,1,1,3,2,1,2,4,1,2].map((w,i) => (
                  <span key={i} style={{width:w, height: `${40 + ((i*17)%50)}%`}} className="bg-[#D7EEF8] rounded-[1px]" />
                ))}
              </div>
              <p className="text-[9px] tracking-[0.18em] uppercase text-white/30">visuark.in</p>
            </div>
          </div>

          {/* gloss overlay */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.02)_28%,transparent_50%,rgba(255,255,255,0.05)_100%)]" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function TeamLanyard() {
  return (
    <div className="grid sm:grid-cols-2 gap-10 sm:gap-8 lg:gap-12 items-start max-w-3xl mx-auto">
      {PEOPLE.map((p, i) => (
        <LanyardCard key={p.id} person={p} delay={i * 0.18} />
      ))}
    </div>
  );
}
