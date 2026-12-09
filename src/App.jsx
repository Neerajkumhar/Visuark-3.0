import { useEffect, useMemo, useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Play,
  Menu, X, Phone, Mail, Film, Scissors, Code2,
  Smartphone, Palette, TrendingUp, Quote, MapPin, Globe, ExternalLink
} from "lucide-react";
import { BRAND, NAV, SERVICES, TEAM, CLIENT_LOGOS, WORK, TESTIMONIALS } from "./data";
import { Reveal } from "./Reveal";

gsap.registerPlugin(ScrollTrigger);
const ICONS = { film: Film, scissors: Scissors, code: Code2, smartphone: Smartphone, palette: Palette, trending: TrendingUp };

function InstagramIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}
function useScrolled() {
  const [s, setS] = useState(false);
  useEffect(() => { const on = () => setS(window.scrollY > 20); on(); window.addEventListener("scroll", on, { passive: true }); return () => window.removeEventListener("scroll", on); }, []);
  return s;
}

/* ---------- 3D HERO (brand glass "V") ---------- */
function VMark({ scrollRef }) {
  const group = useRef();
  const mat = useRef();
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-1.35, 1.6); s.lineTo(-0.72, 1.6); s.lineTo(0, -0.15); s.lineTo(0.72, 1.6);
    s.lineTo(1.35, 1.6); s.lineTo(0.32, -1.55); s.lineTo(-0.32, -1.55); s.closePath();
    return s;
  }, []);
  const geoArgs = useMemo(() => [shape, { depth: 0.55, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.08, bevelSegments: 4, curveSegments: 28 }], [shape]);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const scroll = scrollRef?.current || 0;
    if (group.current) {
      group.current.rotation.y = Math.sin(t * 0.35) * 0.25 + scroll * 1.6;
      group.current.rotation.x = Math.cos(t * 0.25) * 0.08 - 0.12 + scroll * 0.25;
      group.current.position.y = Math.sin(t * 0.6) * 0.08 - scroll * 0.5;
      group.current.position.x = scroll * 0.4;
    }
    if (mat.current) mat.current.emissiveIntensity = 0.28 + Math.sin(t * 0.8) * 0.08;
  });
  return (
    <group ref={group} position={[0.2, 0.1, 0]}>
      <mesh castShadow receiveShadow>
        <extrudeGeometry args={geoArgs} />
        <meshPhysicalMaterial ref={mat} color="#8fd3ef" metalness={0.15} roughness={0.08} transmission={0.92}
          thickness={1.2} ior={1.45} clearcoat={1} clearcoatRoughness={0.08} envMapIntensity={2.2}
          emissive="#379ED2" emissiveIntensity={0.28} transparent opacity={0.96} />
      </mesh>
      <mesh scale={[1.01, 1.01, 1.01]}>
        <extrudeGeometry args={geoArgs} />
        <meshBasicMaterial color="#B4DBEE" wireframe transparent opacity={0.07} />
      </mesh>
    </group>
  );
}
function OrbitRing({ radius = 2.2, speed = 0.2, color = "#76BDE0", tilt = [1.2, 0.2, 0] }) {
  const ref = useRef();
  useFrame((state) => { const t = state.clock.getElapsedTime() * speed; if (ref.current) { ref.current.rotation.z = t; ref.current.rotation.x = tilt[0] + Math.sin(t * 0.5) * 0.05; ref.current.rotation.y = tilt[1]; } });
  return <mesh ref={ref}><torusGeometry args={[radius, 0.012, 16, 140]} /><meshBasicMaterial color={color} transparent opacity={0.35} /></mesh>;
}
function FloatingDot({ pos, color = "#B4DBEE", size = 0.05 }) {
  const ref = useRef();
  useFrame((state) => { const t = state.clock.getElapsedTime(); if (ref.current) ref.current.position.y = pos[1] + Math.sin(t * 1.2 + pos[0]) * 0.15; });
  return <mesh ref={ref} position={pos}><sphereGeometry args={[size, 20, 20]} /><meshBasicMaterial color={color} transparent opacity={0.8} /></mesh>;
}
function HeroScene({ scrollRef }) {
  const group = useRef();
  useFrame((state) => { const mx = state.pointer.x * 0.22; const my = state.pointer.y * 0.12; if (group.current) { group.current.rotation.y += (mx - group.current.rotation.y) * 0.03; group.current.rotation.x += (-my - group.current.rotation.x) * 0.03; } });
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 5, 4]} intensity={2.4} color="#dff3ff" />
      <pointLight position={[-4, 2, 3]} intensity={18} color="#379ED2" distance={12} />
      <pointLight position={[4, -2, 2]} intensity={10} color="#76BDE0" distance={10} />
      <spotLight position={[0, 6, 4]} intensity={8} angle={0.5} penumbra={1} color="#B4DBEE" />
      <group ref={group}>
        <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.35}><VMark scrollRef={scrollRef} /></Float>
        <OrbitRing radius={2.3} speed={0.18} color="#76BDE0" tilt={[1.1, 0.3, 0]} />
        <OrbitRing radius={2.7} speed={-0.12} color="#379ED2" tilt={[0.5, 1.1, 0]} />
        <FloatingDot pos={[-2.4, 1.2, -1]} color="#B4DBEE" size={0.05} />
        <FloatingDot pos={[2.5, -0.8, -0.5]} color="#76BDE0" size={0.04} />
        <FloatingDot pos={[1.8, 1.6, -1.5]} color="#379ED2" size={0.035} />
        <FloatingDot pos={[-1.8, -1.4, -0.8]} color="#D7EEF8" size={0.045} />
      </group>
      <ContactShadows position={[0, -2.2, 0]} opacity={0.35} scale={10} blur={2.2} far={4} color="#061a24" />
      <Environment preset="city" />
    </>
  );
}
function Hero3D({ scrollRef }) {
  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 6.2], fov: 45 }} dpr={[1, 1.7]} gl={{ antialias: true, alpha: true }}>
        <Suspense fallback={null}><HeroScene scrollRef={scrollRef} /></Suspense>
      </Canvas>
    </div>
  );
}

/* ---------- LAYOUT ---------- */
function Navbar() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  useEffect(() => { if (!open) return; const on = (e) => e.key === "Escape" && setOpen(false); window.addEventListener("keydown", on); return () => window.removeEventListener("keydown", on); }, [open]);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 sm:px-6 pt-4">
      <nav className={`mx-auto max-w-7xl flex items-center justify-between rounded-full px-4 sm:px-6 py-3 transition-all duration-300 ${scrolled || open ? "glass-strong" : "glass-nav-dark"}`}>
        <a href="#home" className="flex items-center gap-2 min-w-0" aria-label="Visuark home">
          <img src="/visuark-logo.png" alt="Visuark" className="h-8 sm:h-9 w-auto object-contain" />
        </a>
        <ul className="hidden md:flex items-center gap-1">
          {NAV.map((n) => (
            <li key={n.href}><a href={n.href} className={`px-4 py-2 text-sm font-medium rounded-full transition ${scrolled ? "text-ink/70 hover:text-ink hover:bg-ink/[0.04]" : "text-white/75 hover:text-white hover:bg-white/10"}`}>{n.label}</a></li>
          ))}
          <li className="ml-2"><a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="btn-primary !py-2.5 !px-5 !text-sm">Let&apos;s talk <ArrowUpRight size={16} /></a></li>
        </ul>
        <button className={`md:hidden h-10 w-10 inline-flex items-center justify-center rounded-full ${scrolled ? "text-ink hover:bg-ink/[0.05]" : "text-white hover:bg-white/10"}`} onClick={() => setOpen((v) => !v)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && (
        <div className="md:hidden mx-auto max-w-7xl mt-2 glass-strong rounded-3xl p-4">
          <ul className="flex flex-col">
            {NAV.map((n) => (<li key={n.href}><a href={n.href} onClick={() => setOpen(false)} className="block px-4 py-3 rounded-2xl text-ink/80 font-medium hover:bg-white/70">{n.label}</a></li>))}
            <li className="pt-2"><a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="btn-primary w-full justify-center">Let&apos;s talk <ArrowUpRight size={16} /></a></li>
          </ul>
        </div>
      )}
    </header>
  );
}

function Hero({ scrollRef }) {
  return (
    <section id="home" className="hero-section relative min-h-[108vh] flex items-end overflow-hidden bg-[#0C2A3A]">
      <div className="absolute inset-0">
        <Hero3D scrollRef={scrollRef} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#0C2A3A]/88 via-[#0C2A3A]/45 to-[#0C2A3A]/10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0C2A3A] via-transparent to-[#0C2A3A]/20 pointer-events-none" />
      <div className="grid-lines" />
      <div className="grain absolute inset-0" />
      <div className="glow-orb w-[30rem] h-[30rem] bg-brand/20 -top-20 right-[10%]" />
      <div className="glow-orb w-[18rem] h-[18rem] bg-sky/10 bottom-20 left-[10%]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 w-full pt-36 pb-16 sm:pb-20">
        <div className="max-w-3xl hero-copy">
          <p className="hero-kicker inline-flex items-center gap-3 text-[12px] font-semibold tracking-[0.22em] uppercase text-sky/90 mb-7">
            <span className="inline-block h-px w-8 bg-sky/80" />Digital Agency / India
          </p>
          <h1 className="hero-title font-display text-white">
            <span className="block hero-line">We design, build,</span>
            <span className="block hero-line text-[#8ED0EC] italic">and film</span>
            <span className="block hero-line">for brands.</span>
          </h1>
          <p className="hero-sub mt-7 text-base sm:text-lg text-[#CFE6F2]/78 max-w-xl leading-relaxed">
            {BRAND.sub}
          </p>
          <div className="hero-cta mt-9 flex flex-wrap items-center gap-4">
            <a href="#work" className="btn-primary">See our work <ArrowRight size={18} /></a>
            <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="btn-secondary">WhatsApp us <ArrowUpRight size={18} /></a>
          </div>
          <div className="hero-tags mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#CFE6F2]/55 font-medium">
            {["Web & App", "Video & Shoot", "Design", "SMM / GMB / SEO"].map((t) => (
              <span key={t} className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-sky" />{t}</span>
            ))}
          </div>
        </div>

        <div className="mt-14 sm:mt-16 flex items-end justify-between gap-6">
          <div className="flex items-center gap-4 text-[#CFE6F2]/55">
            <div className="scroll-line" />
            <span className="text-[11px] tracking-[0.2em] uppercase">Scroll</span>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-right">
            <div>
              <p className="font-display text-3xl text-white">11<span className="text-brand">+</span></p>
              <p className="text-[11px] tracking-[0.14em] uppercase text-[#CFE6F2]/50 mt-1">Brands worked with</p>
            </div>
            <div className="w-px h-10 bg-white/15" />
            <div>
              <p className="font-display text-3xl text-white">6</p>
              <p className="text-[11px] tracking-[0.14em] uppercase text-[#CFE6F2]/50 mt-1">Services under one roof</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LogoStrip() {
  const logos = [...CLIENT_LOGOS, ...CLIENT_LOGOS];
  return (
    <section className="py-10 sm:py-14 border-y border-ink/[0.06] bg-white/50">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal><p className="text-center text-[12px] font-semibold tracking-[0.18em] uppercase text-ink/40 mb-8">Brands we&apos;ve worked with</p></Reveal>
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="marquee-track gap-12 sm:gap-16 items-center">
            {logos.map((l, i) => (
              <div key={`${l.name}-${i}`} className="shrink-0 flex items-center justify-center h-12 sm:h-14 w-28 sm:w-36" aria-hidden={i >= CLIENT_LOGOS.length ? "true" : undefined}>
                <img src={l.src} alt={i < CLIENT_LOGOS.length ? l.name : ""} className="max-h-10 sm:max-h-12 w-auto max-w-[120px] object-contain grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition duration-300" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SlideMedia({ slide }) {
  if (slide.kind === "video") {
    return <video className="absolute inset-0 h-full w-full object-cover" src={slide.src} poster={slide.poster} muted loop autoPlay playsInline preload="metadata" />;
  }
  if (slide.kind === "web") {
    return (
      <a href={slide.src} target="_blank" rel="noreferrer" className="absolute inset-0 block group/web">
        <img src={slide.poster} alt={slide.label} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover/web:scale-[1.03]" loading="lazy" />
        <div className="absolute inset-0 bg-ink/35 group-hover/web:bg-ink/45 transition" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white gap-3">
          <div className="h-14 w-14 rounded-full bg-white/15 backdrop-blur flex items-center justify-center border border-white/30"><Globe size={24} /></div>
          <span className="font-semibold text-sm tracking-wide">View website</span>
          <span className="text-xs text-white/70 flex items-center gap-1">Live project <ExternalLink size={12} /></span>
        </div>
      </a>
    );
  }
  return <img src={slide.src} alt={slide.label} className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-[1.02]" loading="lazy" />;
}

function CaseCard({ item, index }) {
  const [idx, setIdx] = useState(0);
  const total = item.slides.length;
  const go = (d) => setIdx((i) => (i + d + total) % total);
  const slide = item.slides[idx];
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
  };
  const onLeave = () => { const el = ref.current; if (el) el.style.transform = ""; };
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className="glass rounded-[1.75rem] p-3 sm:p-4 h-full flex flex-col transition-transform duration-300 ease-out will-change-transform" style={{ transformStyle: "preserve-3d" }}>
      <div className="relative aspect-[4/5] rounded-[1.25rem] overflow-hidden bg-mist/30">
        <SlideMedia slide={slide} key={slide.src + idx} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="glass-dark text-white text-[11px] font-semibold px-3 py-1.5 rounded-full">{item.industry}</span>
        </div>
        <div className="absolute top-3 right-3 glass text-ink text-[11px] font-semibold px-3 py-1.5 rounded-full">{idx + 1} / {total}</div>
        {total > 1 && (
          <>
            <button onClick={() => go(-1)} aria-label="Previous slide" className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full glass flex items-center justify-center text-ink hover:bg-white transition"><ChevronLeft size={18} /></button>
            <button onClick={() => go(1)} aria-label="Next slide" className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full glass flex items-center justify-center text-ink hover:bg-white transition"><ChevronRight size={18} /></button>
          </>
        )}
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
          {item.slides.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} aria-label={`Go to slide ${i + 1}`} className={`h-1.5 rounded-full transition-all ${i === idx ? "w-5 bg-white" : "w-1.5 bg-white/55 hover:bg-white/80"}`} />
          ))}
        </div>
      </div>
      <div className="pt-4 px-1 pb-1 flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-ink/70">{slide.label}</p>
        <span className="text-[11px] text-ink/35 font-medium tabular-nums">0{index + 1}</span>
      </div>
    </div>
  );
}

function WorkSection() {
  const filters = ["All", "Video", "Web", "Social", "Design"];
  const [active, setActive] = useState("All");
  const items = useMemo(() => (active === "All" ? WORK : WORK.filter((w) => w.filter === active)), [active]);
  return (
    <section id="work" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-brand/[0.04] rounded-full blur-3xl pointer-events-none" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              <p className="section-label mb-4">Selected work</p>
              <h2 className="section-title">Selected work,<br className="hidden sm:block" /> <em>brand by brand.</em></h2>
              <p className="mt-5 text-ink/60 max-w-xl text-base sm:text-lg leading-relaxed">Shoots, edits, websites, and social creatives — organised by brand.</p>
            </div>
            <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-sea hover:text-ink transition shrink-0">
              Want work like this? <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>
        <Reveal>
          <div className="flex flex-wrap gap-2 mb-10">
            {filters.map((f) => (
              <button key={f} onClick={() => setActive(f)} className={`px-4 py-2 rounded-full text-sm font-semibold transition ${active === f ? "bg-ink text-white shadow-md" : "bg-white/70 text-ink/65 hover:bg-white border border-ink/[0.06]"}`}>{f}</button>
            ))}
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {items.map((item, i) => (
            <Reveal key={item.brand} delay={(i % 3) + 1}><CaseCard item={item} index={i} /></Reveal>
          ))}
        </div>
        <Reveal><p className="mt-8 text-sm text-ink/45 text-center">A few highlights across brands. Each project can include reels, posts, and web work.</p></Reveal>
      </div>
    </section>
  );
}

function MarqueeBand() {
  const items = ["Design", "Build", "Film", "Grow", "Web", "Apps", "Social", "Strategy"];
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className="py-5 bg-[#0C2A3A] border-y border-white/10 overflow-hidden">
      <div className="marquee-track gap-8 items-center">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8 text-sm sm:text-[15px] font-medium tracking-[0.14em] uppercase text-[#B4DBEE]/60">
            <span>{t}</span><span className="h-1 w-1 rounded-full bg-brand" />
          </span>
        ))}
      </div>
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-[#0f3447] text-white relative overflow-hidden grain">
      <div className="grid-lines opacity-40" />
      <div className="glow-orb w-[26rem] h-[26rem] bg-brand/15 -top-10 -left-10" />
      <div className="glow-orb w-[18rem] h-[18rem] bg-sky/10 bottom-0 right-10" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 relative">
        <Reveal>
          <div className="max-w-2xl mb-14">
            <p className="section-label !text-sky mb-4">Services</p>
            <h2 className="section-title !text-white">What we <em className="!text-[#8ED0EC]">do.</em></h2>
            <p className="mt-5 text-[#CFE6F2]/65 text-base sm:text-lg leading-relaxed">From the first shoot to the final website, one team handles it.</p>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <Reveal key={s.title} delay={(i % 3) + 1}>
                <div className="group relative rounded-3xl p-7 h-full border border-white/10 bg-white/[0.04] backdrop-blur-sm hover:bg-white/[0.08] hover:border-sky/30 transition duration-300 card-lift">
                  <div className="flex items-start justify-between gap-4 mb-8">
                    <div className="h-12 w-12 rounded-2xl bg-brand/20 text-sky flex items-center justify-center">
                      <Icon size={22} />
                    </div>
                    <span className="font-display text-4xl text-white/10 group-hover:text-sky/25 transition">0{i + 1}</span>
                  </div>
                  <h3 className="font-display text-2xl text-white tracking-tight">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#CFE6F2]/62">{s.desc}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span key={t} className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/[0.06] text-[#CFE6F2]/70 border border-white/[0.06]">{t}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <div>
          <Reveal><p className="section-label mb-4">About</p></Reveal>
          <Reveal delay={1}><h2 className="section-title">A small team,<br /><em>serious about the work.</em></h2></Reveal>
          <Reveal delay={2}>
            <p className="mt-6 text-ink/65 text-base sm:text-lg leading-relaxed max-w-xl">
              Visuark is a digital agency built around a simple idea: your brand should look as good as the work you do.
              We bring design, development, video, and growth together so everything feels consistent.
            </p>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-4 text-ink/65 text-base sm:text-lg leading-relaxed max-w-xl">
              From a reel to a full website, we keep the work clear, considered, and useful.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Design-first", "Build + Film", "Growth-ready"].map((p) => (
                <span key={p} className="glass px-4 py-2 rounded-full text-sm font-medium text-ink/75">{p}</span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={3}>
            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              {[{n:"11+",l:"Brands"},{n:"6",l:"Services"},{n:"1",l:"Focused team"}].map((s)=>(
                <div key={s.l} className="border-l border-brand/30 pl-4">
                  <p className="font-display text-3xl text-ink">{s.n}</p>
                  <p className="text-xs tracking-wide uppercase text-ink/45 mt-1">{s.l}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <div>
          <Reveal><p className="text-sm font-semibold text-ink/45 mb-5 tracking-wide">The people behind Visuark</p></Reveal>
          <div className="grid sm:grid-cols-2 gap-5">
            {TEAM.map((m, i) => (
              <Reveal key={m.name} delay={i + 1}>
                <div className="glass rounded-3xl p-6 card-lift h-full relative overflow-hidden">
                  <div className="absolute -top-10 -right-10 h-28 w-28 rounded-full bg-brand/10 blur-2xl" />
                  <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-brand to-sea text-white flex items-center justify-center font-display text-2xl shadow-md">
                    {m.initials}
                  </div>
                  <h3 className="mt-5 font-display text-xl text-ink">{m.name}</h3>
                  <p className="text-sm font-medium text-brand mt-0.5">{m.role}</p>
                  <p className="mt-3 text-sm text-ink/55 leading-relaxed">{m.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={3}>
            <div className="mt-5 glass rounded-2xl p-5 flex items-start gap-4">
              <div className="h-10 w-10 rounded-xl bg-mist/60 text-sea flex items-center justify-center shrink-0"><Globe size={18} /></div>
              <p className="text-sm text-ink/60 leading-relaxed"><span className="font-semibold text-ink/80">A small, hands-on crew.</span> We also bring in trusted specialists for shoots, builds, and campaigns when a project needs it.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-white/45 border-y border-ink/[0.05]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <p className="section-label mb-4">Clients</p>
            <h2 className="section-title">Good words from <em>good people.</em></h2>
            <p className="mt-5 text-ink/60 text-base sm:text-lg">A few notes from people we&apos;ve worked with.</p>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5 sm:gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={i} delay={i + 1}>
              <div className="glass rounded-3xl p-7 h-full flex flex-col card-lift">
                <Quote size={22} className="text-brand/50 mb-4" />
                <p className="text-ink/75 leading-relaxed text-[15px] flex-1">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-brand/12 text-sea flex items-center justify-center font-semibold text-sm">{t.avatar}</div>
                  <div>
                    <p className="text-sm font-semibold text-ink">{t.name}</p>
                    <p className="text-xs text-ink/50">{t.company}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28 relative">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="relative rounded-[2rem] p-8 sm:p-12 lg:p-14 overflow-hidden bg-[#0C2A3A] text-white grain">
            <div className="grid-lines opacity-30" />
            <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-brand/20 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-sky/10 blur-3xl pointer-events-none" />
            <div className="relative grid lg:grid-cols-2 gap-10 items-start">
              <div>
                <p className="section-label !text-sky mb-4">Contact</p>
                <h2 className="section-title !text-white">Have a project <em className="!text-[#8ED0EC]">in mind?</em></h2>
                <p className="mt-5 text-[#CFE6F2]/68 text-base sm:text-lg leading-relaxed max-w-lg">
                  Got a brand to grow, a shoot to plan, or a website to build? Tell us what you need and we&apos;ll take it from there.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="btn-primary">Message on WhatsApp <ArrowUpRight size={18} /></a>
                  <a href={BRAND.emailHref} className="btn-secondary">Email us <Mail size={18} /></a>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <a href={BRAND.phoneHref} className="rounded-2xl p-5 bg-white/[0.05] border border-white/10 hover:bg-white/[0.09] transition group">
                  <div className="h-10 w-10 rounded-xl bg-brand/20 text-sky flex items-center justify-center mb-3"><Phone size={18} /></div>
                  <p className="text-xs font-semibold text-[#CFE6F2]/45 uppercase tracking-wider">Call us</p>
                  <p className="mt-1 text-sm font-semibold text-white group-hover:text-sky transition">{BRAND.phone}</p>
                  <p className="text-sm text-[#CFE6F2]/60 mt-0.5">{BRAND.phone2}</p>
                </a>
                <a href={BRAND.emailHref} className="rounded-2xl p-5 bg-white/[0.05] border border-white/10 hover:bg-white/[0.09] transition group">
                  <div className="h-10 w-10 rounded-xl bg-brand/20 text-sky flex items-center justify-center mb-3"><Mail size={18} /></div>
                  <p className="text-xs font-semibold text-[#CFE6F2]/45 uppercase tracking-wider">Email</p>
                  <p className="mt-1 text-sm font-semibold text-white group-hover:text-sky transition break-all">{BRAND.email}</p>
                </a>
                <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="rounded-2xl p-5 bg-white/[0.05] border border-white/10 hover:bg-white/[0.09] transition group">
                  <div className="h-10 w-10 rounded-xl bg-brand/20 text-sky flex items-center justify-center mb-3"><InstagramIcon size={18} /></div>
                  <p className="text-xs font-semibold text-[#CFE6F2]/45 uppercase tracking-wider">Instagram</p>
                  <p className="mt-1 text-sm font-semibold text-white group-hover:text-sky transition">{BRAND.instagramHandle}</p>
                </a>
                <div className="rounded-2xl p-5 bg-white/[0.05] border border-white/10">
                  <div className="h-10 w-10 rounded-xl bg-brand/20 text-sky flex items-center justify-center mb-3"><MapPin size={18} /></div>
                  <p className="text-xs font-semibold text-[#CFE6F2]/45 uppercase tracking-wider">Studio</p>
                  <p className="mt-1 text-sm font-semibold text-white">India</p>
                  <p className="text-sm text-[#CFE6F2]/60 mt-0.5">Working with brands everywhere</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="pb-10 pt-2 bg-[#F3F8FB]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-t border-ink/[0.08] pt-8">
          <div className="flex items-center gap-4">
            <img src="/visuark-logo.png" alt="Visuark" className="h-8 w-auto object-contain" />
            <p className="text-sm text-ink/45">© {new Date().getFullYear()} Visuark. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-sm text-ink/55">
            <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="hover:text-ink transition inline-flex items-center gap-1.5"><InstagramIcon size={15} /> {BRAND.instagramHandle}</a>
            <a href={BRAND.emailHref} className="hover:text-ink transition inline-flex items-center gap-1.5"><Mail size={15} /> {BRAND.email}</a>
            <a href={BRAND.phoneHref} className="hover:text-ink transition inline-flex items-center gap-1.5"><Phone size={15} /> {BRAND.phone}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const scrollRef = useRef(0);
  const root = useRef(null);
  const [reduceMotion, setReduceMotion] = useState(() => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    if (reduceMotion) return;
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.9 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current = max > 0 ? Math.min(window.scrollY / Math.max(max * 0.35, 1), 1) : 0;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const ctx = gsap.context(() => {
      gsap.from(".hero-kicker", { y: 20, opacity: 0, duration: 0.8, ease: "power3.out", delay: 0.1 });
      gsap.from(".hero-line", { y: 90, opacity: 0, duration: 1.05, ease: "power3.out", stagger: 0.12, delay: 0.2 });
      gsap.from(".hero-sub, .hero-cta, .hero-tags", { y: 24, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.12, delay: 0.6 });

      gsap.utils.toArray(".reveal").forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 86%",
          onEnter: () => el.classList.add("show"),
        });
      });
    }, root);

    return () => {
      ctx.revert();
      window.removeEventListener("scroll", onScroll);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (!reduceMotion) return;
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("show"));
  }, [reduceMotion]);

  return (
    <div ref={root} className="min-h-screen bg-[#F3F8FB] text-ink font-sans">
      <Navbar />
      <main>
        <Hero scrollRef={scrollRef} />
        <MarqueeBand />
        <LogoStrip />
        <WorkSection />
        <Services />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <button
        onClick={() => setReduceMotion((v) => !v)}
        className="fixed bottom-5 right-5 z-50 glass rounded-full px-4 py-2 text-[11px] font-semibold text-ink/70 hover:text-ink shadow-lg"
        aria-pressed={reduceMotion}
      >
        {reduceMotion ? "Motion: off" : "Reduce motion"}
      </button>
    </div>
  );
}
