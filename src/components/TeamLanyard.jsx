import { motion, useMotionValue, useSpring, useTransform, animate } from "motion/react";
import { useRef } from "react";

const PEOPLE = [
  { name: "Neeraj", fullName: "Neeraj Kumhar", role: "Founder", handle: "@visuark.io", id: "001", note: "Creative direction & vision" },
  { name: "Sunil", fullName: "Sunil Sharma", role: "CEO", handle: "@visuark.io", id: "002", note: "Operations & growth" },
];

function Badge({ person, index }) {
  const wrapRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rot = useTransform(x, [-140, 140], [-10, 10]);
  const rotX = useTransform(y, [-120, 120], [10, -10]);
  const glareX = useTransform(x, [-140, 140], [20, 80]);
  const glareY = useTransform(y, [-120, 120], [20, 80]);

  const strapH = 150;
  const cardW = 268;
  const cardH = 390;

  return (
    <motion.div
      initial={{ opacity: 0, y: -80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1, delay: index * 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center select-none"
      style={{ minHeight: strapH + cardH + 60 }}
    >
      {/* strap */}
      <div className="relative flex flex-col items-center" style={{ width: 34 }}>
        <div className="w-[30px] rounded-t-[2px] overflow-hidden relative" style={{ height: strapH, background: "linear-gradient(180deg,#1a6a90 0%,#23729A 100%)" }}>
          <div className="absolute inset-0 opacity-25" style={{backgroundImage:"repeating-linear-gradient(180deg, rgba(0,0,0,0.25) 0px, rgba(0,0,0,0.25) 2px, transparent 2px, transparent 8px)"}} />
          <div className="absolute inset-y-0 left-[4px] w-[2px] bg-black/15" />
          <div className="absolute inset-y-0 right-[4px] w-[2px] bg-black/15" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[9px] font-bold tracking-[0.35em] text-[#D9F0FA]/80" style={{writingMode:"vertical-rl", transform:"rotate(180deg)"}}>VISUARK</span>
          </div>
        </div>
        {/* metal clip */}
        <div className="w-[34px] h-[18px] bg-[#2a2a2d] rounded-b-[4px] rounded-t-[2px] border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]" />
        <div className="w-[10px] h-[18px] bg-gradient-to-b from-[#8a8a8e] to-[#4a4a4e] rounded-[2px] border-x border-white/10" />
        {/* ring */}
        <div className="relative -mt-[2px]">
          <svg width="34" height="28" viewBox="0 0 34 28" fill="none" aria-hidden="true">
            <path d="M17 2 C24 2 29 7 29 14 C29 21 24 26 17 26 C10 26 5 21 5 14 C5 7 10 2 17 2" stroke="#9a9a9e" strokeWidth="3.2" strokeLinecap="round"/>
            <path d="M17 2 C24 2 29 7 29 14 C29 21 24 26 17 26 C10 26 5 21 5 14 C5 7 10 2 17 2" stroke="#d0d0d4" strokeWidth="1.2" strokeLinecap="round" strokeDasharray="2 6" opacity="0.5"/>
          </svg>
        </div>
      </div>

      {/* draggable card */}
      <motion.div
        ref={wrapRef}
        drag
        dragConstraints={{ left: -90, right: 90, top: -40, bottom: 60 }}
        dragElastic={0.12}
        dragTransition={{ bounceStiffness: 260, bounceDamping: 18 }}
        style={{ x, y, rotate: rot, rotateX: rotX, transformPerspective: 900, width: cardW, cursor: "grab" }}
        whileDrag={{ cursor: "grabbing", scale: 1.01 }}
        className="relative touch-none"
      >
        {/* hole */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[14px] w-[14px] h-[14px] rounded-full bg-[#081c27] shadow-[inset_0_2px_4px_rgba(0,0,0,0.8),0_0_0_2px_rgba(255,255,255,0.06)] z-20" />

        <div className="relative rounded-[18px] overflow-hidden border border-white/10" style={{ height: cardH, background: "#0E1F2A", boxShadow: "0 30px 70px rgba(0,0,0,0.45), 0 2px 0 rgba(255,255,255,0.05) inset" }}>
          {/* art bg */}
          <div className="absolute inset-0">
            <div className="absolute inset-0" style={{background:"radial-gradient(ellipse 80% 50% at 75% 80%, rgba(55,158,210,0.75) 0%, transparent 70%), radial-gradient(ellipse 60% 45% at 15% 95%, rgba(118,189,224,0.35) 0%, transparent 70%), linear-gradient(180deg, #0d2230 0%, #102a38 55%, #0c1e2a 100%)"}} />
            <div className="absolute inset-0 opacity-[0.07]" style={{backgroundImage:"linear-gradient(rgba(180,219,238,1) 1px, transparent 1px), linear-gradient(90deg, rgba(180,219,238,1) 1px, transparent 1px)", backgroundSize:"26px 26px"}} />
          </div>

          {/* gloss */}
          <motion.div className="pointer-events-none absolute inset-0 z-20 mix-blend-soft-light" style={{background: useTransform([glareX, glareY], ([gx, gy]) => `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.0) 55%)`)}} />
          <div className="pointer-events-none absolute inset-0 z-20 bg-[linear-gradient(135deg,rgba(255,255,255,0.10)_0%,transparent_35%,transparent_65%,rgba(255,255,255,0.04)_100%)]" />

          {/* content */}
          <div className="relative z-10 h-full flex flex-col px-5 pt-10 pb-5 text-[#F2F8FB]">
            {/* header */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-[3px] bg-[#76BDE0]" />
                <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#EAF6FB]">Visuark</span>
              </div>
              <span className="text-[10px] tracking-[0.2em] text-white/45 font-mono">2026</span>
            </div>

            {/* photo area */}
            <div className="relative rounded-[12px] overflow-hidden border border-white/10 bg-[#132b3a] aspect-[4/4.6] mb-5">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-24 w-24 rounded-full bg-gradient-to-br from-[#76BDE0]/80 to-[#23729A]/80 flex items-center justify-center font-display text-5xl text-white border border-white/15 shadow-[0_10px_30px_rgba(55,158,210,0.25)]">
                  {person.name.charAt(0)}
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1F2A] via-transparent to-transparent opacity-70" />
              <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-[#0c1e2a]/70 backdrop-blur-sm border border-white/10 rounded-full px-2.5 py-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4fd18a] shadow-[0_0_0_3px_rgba(79,209,138,0.18)]" />
                <span className="text-[9px] tracking-[0.12em] uppercase text-white/80">Visuark team</span>
              </div>
            </div>

            {/* name / role */}
            <div className="mt-auto">
              <p className="font-display text-[44px] leading-[0.95] tracking-[-0.03em] text-white">{person.name}</p>
              <div className="mt-3 flex items-center gap-3">
                <span className="h-px w-5 bg-[#76BDE0]" />
                <span className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#76BDE0]">{person.role}</span>
              </div>

              {/* tear line */}
              <div className="mt-5 relative">
                <div className="border-t border-dashed border-white/20" />
                <span className="absolute -left-7 -top-[7px] w-[14px] h-[14px] rounded-full bg-[#0C2A3A]" />
                <span className="absolute -right-7 -top-[7px] w-[14px] h-[14px] rounded-full bg-[#0C2A3A]" />
              </div>

              {/* stub */}
              <div className="mt-4 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[8px] tracking-[0.2em] uppercase text-white/40 mb-1">Handle</p>
                  <p className="text-[11px] tracking-[0.08em] text-white/85 font-medium">{person.handle}</p>
                </div>
                <div>
                  <p className="text-[8px] tracking-[0.2em] uppercase text-white/40 mb-1">Pass no.</p>
                  <p className="text-[11px] tracking-[0.08em] text-white/85 font-mono">{person.id}</p>
                </div>
                <div className="flex items-end gap-[2px] h-7 opacity-70 ml-auto" aria-hidden="true">
                  {[2,1,3,1,2,4,1,2,1,3,2,1,4,1,2,3,1,2].map((w,i) => (
                    <span key={i} style={{width:w, height: `${35 + ((i*19)%55)}%`}} className="bg-[#EAF6FB] rounded-[1px]" />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* edge highlight */}
          <div className="pointer-events-none absolute inset-0 rounded-[18px] ring-1 ring-inset ring-white/10" />
        </div>
        
      </motion.div>
    </motion.div>
  );
}

export default function TeamLanyard() {
  return (
    <div className="grid sm:grid-cols-2 gap-6 sm:gap-10 lg:gap-16 items-start justify-items-center max-w-4xl mx-auto">
      {PEOPLE.map((p, i) => (
        <Badge key={p.id} person={p} index={i} />
      ))}
    </div>
  );
}

