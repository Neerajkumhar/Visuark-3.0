import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  ArrowUpRight, ChevronLeft, ChevronRight, Play,
  Menu, X, Phone, Mail, Film, Scissors, Code2,
  Smartphone, Palette, TrendingUp, Quote, MapPin, Globe, ExternalLink
} from "lucide-react";
import { BRAND, NAV, SERVICES, TEAM, CLIENT_LOGOS, WORK, TESTIMONIALS } from "./data";
import { Reveal } from "./Reveal";
import TeamLanyard from "./components/TeamLanyard";
import PerspectiveCards from "./components/PerspectiveCards";
import CardScroller3D from "./components/CardScroller3D";
import ClientSay from "./components/ClientSay";
import DesignStudioScroll from "./components/DesignStudioScroll";
import RingsGallery from "./components/RingsGallery";
import AnchorPreloader from "./components/AnchorPreloader";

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
function useDarkNavbar() {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    let raf = 0;
    const check = () => {
      const dsh = document.querySelector(".dsh-root");
      let isDark = false;
      if (dsh) {
        const r = dsh.getBoundingClientRect();
        const max = dsh.offsetHeight - window.innerHeight;
        const p = max > 0 ? Math.min(1, Math.max(0, -r.top / max)) : 1;
        if (r.bottom > 80 && p < 0.86) isDark = true;
      }
      if (!isDark) {
        const srg = document.querySelector(".srg-root");
        if (srg) {
          const sr = srg.getBoundingClientRect();
          if (sr.top <= 64 && sr.bottom > 64) isDark = true;
        }
      }
      setDark(isDark);
    };
    const onUpdate = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onUpdate, { passive: true });
    window.addEventListener("resize", onUpdate);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onUpdate);
      window.removeEventListener("resize", onUpdate);
    };
  }, []);
  return dark;
}

/* ---------- LAYOUT ---------- */
function Navbar() {
  const dark = useDarkNavbar();
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto max-w-7xl flex items-center justify-between gap-3 rounded-full px-3.5 sm:px-5 lg:px-6 py-2.5 sm:py-3 transition-all duration-300 ${
          dark ? "glass-nav-dark" : "glass-strong"
        }`}
      >
        <a href="#home" onClick={() => setOpen(false)} className="flex items-center gap-2 min-w-0 shrink-0" aria-label="Visuark home">
          <img
            src="/visuark-logo.png"
            alt="Visuark"
            className={`h-7 sm:h-8 lg:h-9 w-auto object-contain transition duration-300 ${
              dark ? "[filter:invert(1)_hue-rotate(180deg)_brightness(1.08)]" : ""
            }`}
          />
        </a>
        <ul className="hidden md:flex items-center gap-0.5 lg:gap-1">
          {NAV.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                className={`px-3 lg:px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap transition ${
                  dark
                    ? "text-white/80 hover:text-white hover:bg-white/10"
                    : "text-ink/75 hover:text-ink hover:bg-ink/[0.05]"
                }`}
              >
                {n.label}
              </a>
            </li>
          ))}
          <li className="ml-1.5 lg:ml-2">
            <a
              href={BRAND.whatsapp}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-full px-4 lg:px-5 py-2 text-sm font-semibold whitespace-nowrap transition ${
                dark
                  ? "bg-white text-[#111] hover:bg-white/90 shadow-[0_6px_20px_rgba(255,255,255,0.16)]"
                  : "btn-primary !py-2 !px-4 lg:!px-5 !text-sm"
              }`}
            >
              Let&apos;s talk <ArrowUpRight size={15} />
            </a>
          </li>
        </ul>
        <button
          type="button"
          className={`md:hidden h-10 w-10 inline-flex items-center justify-center rounded-full shrink-0 transition ${
            dark ? "text-white hover:bg-white/10" : "text-ink hover:bg-ink/[0.06]"
          }`}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && (
        <div
          id="mobile-nav"
          className={`md:hidden mx-auto max-w-7xl mt-2 rounded-3xl p-3 sm:p-4 transition-all duration-300 ${
            dark ? "glass-nav-dark" : "glass-strong"
          }`}
        >
          <ul className="flex flex-col gap-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className={`block px-4 py-3 rounded-2xl text-sm font-medium transition ${
                    dark
                      ? "text-white/85 hover:text-white hover:bg-white/10"
                      : "text-ink/85 hover:text-ink hover:bg-ink/[0.05]"
                  }`}
                >
                  {n.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={BRAND.whatsapp}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${
                  dark ? "bg-white text-[#111] hover:bg-white/90" : "btn-primary"
                }`}
              >
                Let&apos;s talk <ArrowUpRight size={16} />
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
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
    <section id="work" className="py-12 sm:pt-14 sm:pb-28 bg-white relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 sm:gap-6 mb-7 sm:mb-10">
            <div>
              <p className="section-label mb-3 sm:mb-4">Selected work</p>
              <h2 className="section-title">Selected work,<br className="hidden sm:block" /> <em>brand by brand.</em></h2>
              <p className="mt-4 sm:mt-5 text-ink/60 max-w-xl text-base sm:text-lg leading-relaxed">Shoots, edits, websites, and social creatives — organised by brand.</p>
            </div>
            <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-sea hover:text-ink transition shrink-0">
              Want work like this? <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>
        <Reveal>
          <div className="flex flex-wrap gap-2 mb-7 sm:mb-10">
            {filters.map((f) => (
              <button key={f} onClick={() => setActive(f)} className={`px-4 py-2 rounded-full text-sm font-semibold transition ${active === f ? "bg-ink text-white shadow-md" : "bg-white text-ink/65 hover:bg-ink/[0.04] border border-ink/[0.1]"}`}>{f}</button>
            ))}
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
          {items.map((item, i) => (
            <Reveal key={item.brand} delay={(i % 3) + 1}><CaseCard item={item} index={i} /></Reveal>
          ))}
        </div>
        <Reveal><p className="mt-6 sm:mt-8 text-sm text-ink/45 text-center">A few highlights across brands. Each project can include reels, posts, and web work.</p></Reveal>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-12 sm:py-24 bg-white text-ink border-y border-ink/[0.06] relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 relative">
        <Reveal>
          <div className="max-w-2xl mb-9 sm:mb-14">
            <p className="section-label mb-3 sm:mb-4">Services</p>
            <h2 className="section-title">What we <em>do.</em></h2>
            <p className="mt-4 sm:mt-5 text-ink/60 text-base sm:text-lg leading-relaxed">From the first shoot to the final website, one team handles it.</p>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <Reveal key={s.title} delay={(i % 3) + 1}>
                <div className="group relative rounded-3xl p-6 sm:p-7 h-full border border-ink/[0.08] bg-white shadow-[0_8px_28px_rgba(21,68,91,0.05)] hover:border-brand/35 hover:shadow-[0_16px_40px_rgba(21,68,91,0.1)] transition duration-300 card-lift">
                  <div className="flex items-start justify-between gap-4 mb-6 sm:mb-8">
                    <div className="h-12 w-12 rounded-2xl bg-brand/10 text-sea flex items-center justify-center">
                      <Icon size={22} />
                    </div>
                    <span className="font-display text-4xl text-ink/12 group-hover:text-brand/40 transition">0{i + 1}</span>
                  </div>
                  <h3 className="font-display text-2xl text-ink tracking-tight">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/65">{s.desc}</p>
                  <div className="mt-5 sm:mt-6 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span key={t} className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-ink/[0.04] text-ink/70 border border-ink/[0.07]">{t}</span>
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
    <section id="about" className="pt-12 pb-4 sm:pt-24 sm:pb-8 bg-white relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start mb-8 sm:mb-14">
          <div>
            <Reveal><p className="section-label mb-3 sm:mb-4">About</p></Reveal>
            <Reveal delay={1}><h2 className="section-title">A small team,<br /><em>serious about the work.</em></h2></Reveal>
            <Reveal delay={2}>
              <p className="mt-4 sm:mt-6 text-ink/65 text-base sm:text-lg leading-relaxed max-w-xl">
                Visuark is a digital agency built around a simple idea: your brand should look as good as the work you do.
                We bring design, development, video, and growth together so everything feels consistent.
              </p>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-3 sm:mt-4 text-ink/65 text-base sm:text-lg leading-relaxed max-w-xl">
                From a reel to a full website, we keep the work clear, considered, and useful.
              </p>
            </Reveal>
          </div>
          <div>
            <Reveal delay={2}>
              <div className="mt-1 sm:mt-2 flex flex-wrap gap-2.5 sm:gap-3">
                {["Design-first", "Build + Film", "Growth-ready"].map((p) => (
                  <span key={p} className="glass px-4 py-2 rounded-full text-sm font-medium text-ink/75">{p}</span>
                ))}
              </div>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-7 sm:mt-10 grid grid-cols-3 gap-4 max-w-md">
                {[{n:"11+",l:"Brands"},{n:"6",l:"Services"},{n:"1",l:"Focused team"}].map((s)=>(
                  <div key={s.l} className="border-l border-brand/30 pl-4">
                    <p className="font-display text-3xl text-ink">{s.n}</p>
                    <p className="text-xs tracking-wide uppercase text-ink/45 mt-1">{s.l}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-6 sm:mt-8 glass rounded-2xl p-4 sm:p-5 flex items-start gap-4 max-w-xl">
                <div className="h-10 w-10 rounded-xl bg-mist/60 text-sea flex items-center justify-center shrink-0"><Globe size={18} /></div>
                <p className="text-sm text-ink/60 leading-relaxed"><span className="font-semibold text-ink/80">A small, hands-on crew.</span> We also bring in trusted specialists for shoots, builds, and campaigns when a project needs it.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
      <div className="relative w-full overflow-hidden">
        <TeamLanyard />
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="py-12 sm:py-24 bg-white border-y border-ink/[0.06]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl mb-8 sm:mb-12">
            <p className="section-label mb-3 sm:mb-4">Clients</p>
            <h2 className="section-title">Good words from <em>good people.</em></h2>
            <p className="mt-4 sm:mt-5 text-ink/60 text-base sm:text-lg">A few notes from people we&apos;ve worked with.</p>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={i} delay={i + 1}>
              <div className="glass rounded-3xl p-6 sm:p-7 h-full flex flex-col card-lift">
                <Quote size={22} className="text-brand/50 mb-4" />
                <p className="text-ink/75 leading-relaxed text-[15px] flex-1">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-5 sm:mt-6 flex items-center gap-3">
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
    <section id="contact" className="py-12 sm:py-24 bg-white relative">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="relative rounded-[1.75rem] sm:rounded-[2rem] p-6 sm:p-12 lg:p-14 overflow-hidden bg-white text-ink border border-ink/[0.1] shadow-[0_20px_60px_rgba(21,68,91,0.08)]">
            <div className="relative grid lg:grid-cols-2 gap-8 lg:gap-10 items-start">
              <div>
                <p className="section-label mb-3 sm:mb-4">Contact</p>
                <h2 className="section-title">Have a project <em>in mind?</em></h2>
                <p className="mt-4 sm:mt-5 text-ink/65 text-base sm:text-lg leading-relaxed max-w-lg">
                  Got a brand to grow, a shoot to plan, or a website to build? Tell us what you need and we&apos;ll take it from there.
                </p>
                <div className="mt-6 sm:mt-8 flex flex-wrap gap-3 sm:gap-4">
                  <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="btn-primary">Message on WhatsApp <ArrowUpRight size={18} /></a>
                  <a href={BRAND.emailHref} className="btn-secondary-light">Email us <Mail size={18} /></a>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <a href={BRAND.phoneHref} className="rounded-2xl p-5 bg-white border border-ink/[0.08] shadow-[0_4px_16px_rgba(21,68,91,0.04)] hover:border-brand/35 hover:shadow-[0_10px_28px_rgba(21,68,91,0.08)] transition group">
                  <div className="h-10 w-10 rounded-xl bg-brand/10 text-sea flex items-center justify-center mb-3"><Phone size={18} /></div>
                  <p className="text-xs font-semibold text-ink/45 uppercase tracking-wider">Call us</p>
                  <p className="mt-1 text-sm font-semibold text-ink group-hover:text-sea transition">{BRAND.phone}</p>
                  <p className="text-sm text-ink/60 mt-0.5">{BRAND.phone2}</p>
                </a>
                <a href={BRAND.emailHref} className="rounded-2xl p-5 bg-white border border-ink/[0.08] shadow-[0_4px_16px_rgba(21,68,91,0.04)] hover:border-brand/35 hover:shadow-[0_10px_28px_rgba(21,68,91,0.08)] transition group">
                  <div className="h-10 w-10 rounded-xl bg-brand/10 text-sea flex items-center justify-center mb-3"><Mail size={18} /></div>
                  <p className="text-xs font-semibold text-ink/45 uppercase tracking-wider">Email</p>
                  <p className="mt-1 text-sm font-semibold text-ink group-hover:text-sea transition break-all">{BRAND.email}</p>
                </a>
                <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="rounded-2xl p-5 bg-white border border-ink/[0.08] shadow-[0_4px_16px_rgba(21,68,91,0.04)] hover:border-brand/35 hover:shadow-[0_10px_28px_rgba(21,68,91,0.08)] transition group">
                  <div className="h-10 w-10 rounded-xl bg-brand/10 text-sea flex items-center justify-center mb-3"><InstagramIcon size={18} /></div>
                  <p className="text-xs font-semibold text-ink/45 uppercase tracking-wider">Instagram</p>
                  <p className="mt-1 text-sm font-semibold text-ink group-hover:text-sea transition">{BRAND.instagramHandle}</p>
                </a>
                <div className="rounded-2xl p-5 bg-white border border-ink/[0.08] shadow-[0_4px_16px_rgba(21,68,91,0.04)]">
                  <div className="h-10 w-10 rounded-xl bg-brand/10 text-sea flex items-center justify-center mb-3"><MapPin size={18} /></div>
                  <p className="text-xs font-semibold text-ink/45 uppercase tracking-wider">Studio</p>
                  <p className="mt-1 text-sm font-semibold text-ink">India</p>
                  <p className="text-sm text-ink/60 mt-0.5">Working with brands everywhere</p>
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
    <footer className="pb-10 pt-2 bg-white">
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
  const root = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.9 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);


    const ctx = gsap.context(() => {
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
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={root} className="min-h-screen bg-white text-ink font-sans">
      <AnchorPreloader />
      <Navbar />
      <main>
        <div id="home" className="relative grid">
          <div className="[grid-area:1/1] self-start sticky top-0 z-10">
            <PerspectiveCards />
          </div>
          <div className="[grid-area:1/1] relative z-20 pointer-events-none">
            <DesignStudioScroll />
          </div>
        </div>
        <ClientSay />
        <CardScroller3D />
        <RingsGallery />
        <WorkSection />
        <Services />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
