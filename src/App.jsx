import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Play,
  Menu, X, Phone, Mail, Film, Scissors, Code2,
  Smartphone, Palette, TrendingUp, Quote, MapPin, Globe, ExternalLink
} from "lucide-react";

function InstagramIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}
import { BRAND, NAV, SERVICES, TEAM, CLIENT_LOGOS, WORK, TESTIMONIALS } from "./data";
import { Reveal } from "./Reveal";

const ICONS = { film: Film, scissors: Scissors, code: Code2, smartphone: Smartphone, palette: Palette, trending: TrendingUp };

function useScrolled() {
  const [s, setS] = useState(false);
  useEffect(() => {
    const on = () => setS(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return s;
}

function Navbar() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  useEffect(() => { if (!open) return; const on = (e) => e.key === "Escape" && setOpen(false); window.addEventListener("keydown", on); return () => window.removeEventListener("keydown", on); }, [open]);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 sm:px-6 pt-4">
      <nav className={`mx-auto max-w-7xl flex items-center justify-between rounded-full px-4 sm:px-6 py-3 transition-all duration-300 ${scrolled || open ? "glass-strong" : "bg-white/25 backdrop-blur-md border border-white/30"}`}>
        <a href="#home" className="flex items-center gap-2 min-w-0" aria-label="Visuark home">
          <img src="/visuark-logo.png" alt="Visuark" className="h-8 sm:h-9 w-auto object-contain" />
        </a>
        <ul className="hidden md:flex items-center gap-1">
          {NAV.map((n) => (
            <li key={n.href}><a href={n.href} className="px-4 py-2 text-sm font-medium text-ink/70 hover:text-ink rounded-full hover:bg-white/60 transition">{n.label}</a></li>
          ))}
          <li className="ml-2">
            <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="btn-primary !py-2.5 !px-5 !text-sm">Let&apos;s Talk <ArrowUpRight size={16} /></a>
          </li>
        </ul>
        <button className="md:hidden h-10 w-10 inline-flex items-center justify-center rounded-full text-ink hover:bg-white/60" onClick={() => setOpen((v) => !v)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && (
        <div className="md:hidden mx-auto max-w-7xl mt-2 glass-strong rounded-3xl p-4">
          <ul className="flex flex-col">
            {NAV.map((n) => (
              <li key={n.href}><a href={n.href} onClick={() => setOpen(false)} className="block px-4 py-3 rounded-2xl text-ink/80 font-medium hover:bg-white/70">{n.label}</a></li>
            ))}
            <li className="pt-2"><a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="btn-primary w-full justify-center">Let&apos;s Talk <ArrowUpRight size={16} /></a></li>
          </ul>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-[92vh] flex items-center pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_70%_30%,#d9eef8_0%,#F4F9FC_60%,#eef6fb_100%)]" />
      <div className="absolute -top-24 -right-24 h-[28rem] w-[28rem] rounded-full bg-brand/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-mist/50 blur-3xl" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-2 gap-12 items-center w-full">
        <div>
          <Reveal>
            <p className="section-label mb-5 flex items-center gap-3"><span className="inline-block h-px w-8 bg-brand" />Digital Agency</p>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="font-display font-bold tracking-[-0.04em] text-ink leading-[1.02] text-[clamp(2.4rem,6vw,4.6rem)]">
              We build, design
              <span className="text-brand"> &amp; film</span> brands that get noticed.
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-6 text-lg sm:text-xl text-ink/65 max-w-xl leading-relaxed">
              {BRAND.sub}
            </p>
          </Reveal>
          <Reveal delay={3}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#work" className="btn-primary">See our work <ArrowRight size={18} /></a>
              <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="btn-secondary">WhatsApp us <ArrowUpRight size={18} /></a>
            </div>
          </Reveal>
          <Reveal delay={3}>
            <div className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink/50 font-medium">
              {["Web & App", "Video & Shoot", "Design", "SMM · GMB · SEO"].map((t) => (
                <span key={t} className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-brand" />{t}</span>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={2} className="relative">
          <div className="glass rounded-[2rem] p-3 sm:p-4 shadow-xl">
            <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] rounded-[1.4rem] overflow-hidden bg-ink/5">
              <video
                className="absolute inset-0 h-full w-full object-cover"
                src="https://video-portfolio-puce.vercel.app/assets/videos/recent-work/recent-work-01-preview.mp4"
                poster="/work/recent-work-01-poster.jpg"
                autoPlay muted loop playsInline preload="metadata"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/0 to-ink/0" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                <div className="glass-dark rounded-2xl px-4 py-3 text-white">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-white/70">Showreel</p>
                  <p className="font-display font-semibold text-sm sm:text-base">Stories that move brands</p>
                </div>
                <a href="https://video-portfolio-puce.vercel.app/" target="_blank" rel="noreferrer" className="glass h-11 w-11 rounded-full flex items-center justify-center text-ink hover:scale-105 transition" aria-label="Open video portfolio">
                  <Play size={18} fill="currentColor" />
                </a>
              </div>
            </div>
          </div>
          <div className="hidden sm:flex absolute -left-6 top-10 glass rounded-2xl px-4 py-3 items-center gap-3 shadow-lg">
            <div className="h-10 w-10 rounded-full bg-brand/15 text-brand flex items-center justify-center"><Film size={18} /></div>
            <div><p className="text-xs text-ink/50">Full-service</p><p className="text-sm font-semibold text-ink">Build + Film + Grow</p></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function LogoStrip() {
  const logos = [...CLIENT_LOGOS, ...CLIENT_LOGOS];
  return (
    <section className="py-10 sm:py-14 border-y border-ink/[0.06] bg-white/40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="text-center text-sm font-semibold tracking-wide text-ink/45 mb-8">Brands we&apos;ve worked with</p>
        </Reveal>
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
    return (
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={slide.src}
        poster={slide.poster}
        muted loop autoPlay playsInline preload="metadata"
      />
    );
  }
  if (slide.kind === "web") {
    return (
      <a href={slide.src} target="_blank" rel="noreferrer" className="absolute inset-0 block group/web">
        <img src={slide.poster} alt={slide.label} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-ink/35 group-hover/web:bg-ink/45 transition" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white gap-3">
          <div className="h-14 w-14 rounded-full bg-white/20 backdrop-blur flex items-center justify-center border border-white/30"><Globe size={24} /></div>
          <span className="font-semibold text-sm tracking-wide">View website</span>
          <span className="text-xs text-white/70 flex items-center gap-1">Live project <ExternalLink size={12} /></span>
        </div>
      </a>
    );
  }
  return <img src={slide.src} alt={slide.label} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />;
}

function CaseCard({ item }) {
  const [idx, setIdx] = useState(0);
  const total = item.slides.length;
  const go = (d) => setIdx((i) => (i + d + total) % total);
  const slide = item.slides[idx];
  return (
    <div className="glass rounded-[1.75rem] p-3 sm:p-4 card-lift h-full flex flex-col">
      <div className="relative aspect-[4/5] rounded-[1.25rem] overflow-hidden bg-mist/30">
        <SlideMedia slide={slide} key={slide.src + idx} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="glass-dark text-white text-[11px] font-semibold px-3 py-1.5 rounded-full">{item.industry}</span>
        </div>
        <div className="absolute top-3 right-3 glass text-ink text-[11px] font-semibold px-3 py-1.5 rounded-full">
          {idx + 1} / {total}
        </div>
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
      <div className="pt-5 px-1 pb-1 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="font-display font-bold text-xl text-ink tracking-tight">{item.brand}</h3>
          <p className="text-sm text-ink/55 mt-1 leading-relaxed">{item.summary}</p>
        </div>
        <div className="flex flex-wrap gap-2 mt-auto pt-1">
          {item.workDone.map((t) => (
            <span key={t} className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-brand/10 text-sea">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function WorkSection() {
  const filters = ["All", "Video", "Web", "Social", "Design"];
  const [active, setActive] = useState("All");
  const items = useMemo(() => (active === "All" ? WORK : WORK.filter((w) => w.filter === active)), [active]);
  return (
    <section id="work" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              <p className="section-label mb-3">Selected work</p>
              <h2 className="section-title">Work that speaks<br className="hidden sm:block" /> for the brand.</h2>
              <p className="mt-4 text-ink/60 max-w-xl text-base sm:text-lg">A mix of shoots, edits, websites and social creatives — built brand by brand.</p>
            </div>
            <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-sea hover:text-ink transition shrink-0">
              Want work like this? <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>
        <Reveal>
          <div className="flex flex-wrap gap-2 mb-10">
            {filters.map((f) => (
              <button key={f} onClick={() => setActive(f)} className={`px-4 py-2 rounded-full text-sm font-semibold transition ${active === f ? "bg-ink text-white shadow-md" : "bg-white/70 text-ink/65 hover:bg-white border border-ink/[0.06]"}`}>
                {f}
              </button>
            ))}
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {items.map((item, i) => (
            <Reveal key={item.brand} delay={(i % 3) + 1}>
              <CaseCard item={item} />
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-8 text-sm text-ink/45 text-center">Featured highlights across brands. Each project can hold reels, posts, and web work in one place.</p>
        </Reveal>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-white/45 border-y border-ink/[0.05]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <p className="section-label mb-3">Services</p>
            <h2 className="section-title">Everything a brand needs,<br className="hidden sm:block" /> under one roof.</h2>
            <p className="mt-4 text-ink/60 text-base sm:text-lg">From the first shoot to the final website — we handle the craft and the growth.</p>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <Reveal key={s.title} delay={(i % 3) + 1}>
                <div className="glass rounded-3xl p-7 card-lift h-full">
                  <div className="h-12 w-12 rounded-2xl bg-brand/12 text-brand flex items-center justify-center mb-5">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-display font-semibold text-xl text-ink tracking-tight">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/60">{s.desc}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span key={t} className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-ink/[0.04] text-ink/55">{t}</span>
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
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <div>
          <Reveal>
            <p className="section-label mb-3">About</p>
            <h2 className="section-title">Small team.<br />Clean work. Real impact.</h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="mt-6 text-ink/65 text-base sm:text-lg leading-relaxed max-w-xl">
              Visuark is a digital agency built around one simple idea: your brand should look as good as the work you do.
              We bring design, development, video and growth together so everything feels consistent — and actually works.
            </p>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-4 text-ink/65 text-base sm:text-lg leading-relaxed max-w-xl">
              From a reel to a full website, we keep it thoughtful, fast, and made to get noticed.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Design-first", "Build + Film", "Growth-ready"].map((p) => (
                <span key={p} className="glass px-4 py-2 rounded-full text-sm font-medium text-ink/75">{p}</span>
              ))}
            </div>
          </Reveal>
        </div>
        <div>
          <Reveal>
            <p className="text-sm font-semibold text-ink/45 mb-5 tracking-wide">The people behind Visuark</p>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-5">
            {TEAM.map((m, i) => (
              <Reveal key={m.name} delay={i + 1}>
                <div className="glass rounded-3xl p-6 card-lift h-full">
                  <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-brand to-sea text-white flex items-center justify-center font-display font-bold text-xl shadow-md">
                    {m.initials}
                  </div>
                  <h3 className="mt-5 font-display font-semibold text-lg text-ink">{m.name}</h3>
                  <p className="text-sm font-medium text-brand mt-0.5">{m.role}</p>
                  <p className="mt-3 text-sm text-ink/55 leading-relaxed">{m.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={3}>
            <div className="mt-5 glass rounded-2xl p-5 flex items-start gap-4">
              <div className="h-10 w-10 rounded-xl bg-mist/60 text-sea flex items-center justify-center shrink-0"><Globe size={18} /></div>
              <p className="text-sm text-ink/60 leading-relaxed"><span className="font-semibold text-ink/80">A focused creative crew.</span> We collaborate with trusted specialists for shoots, builds and campaigns — so you get the right skill for every job.</p>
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
            <p className="section-label mb-3">Client love</p>
            <h2 className="section-title">Trusted by brands that care about quality.</h2>
            <p className="mt-4 text-ink/60 text-base sm:text-lg">Real feedback from people we&apos;ve built and created for.</p>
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
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="glass-strong rounded-[2rem] p-8 sm:p-12 lg:p-14 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-brand/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-mist/60 blur-3xl pointer-events-none" />
            <div className="relative grid lg:grid-cols-2 gap-10 items-start">
              <div>
                <p className="section-label mb-3">Contact</p>
                <h2 className="section-title">Let&apos;s build something worth noticing.</h2>
                <p className="mt-5 text-ink/60 text-base sm:text-lg leading-relaxed max-w-lg">
                  Got a brand to grow, a story to film, or a product to build? Tell us what you need — we&apos;ll take it from there.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="btn-primary">Chat on WhatsApp <ArrowUpRight size={18} /></a>
                  <a href={BRAND.emailHref} className="btn-secondary">Email us <Mail size={18} /></a>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <a href={BRAND.phoneHref} className="glass rounded-2xl p-5 hover:bg-white/80 transition group">
                  <div className="h-10 w-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center mb-3"><Phone size={18} /></div>
                  <p className="text-xs font-semibold text-ink/45 uppercase tracking-wider">Call us</p>
                  <p className="mt-1 text-sm font-semibold text-ink group-hover:text-sea transition">{BRAND.phone}</p>
                  <p className="text-sm text-ink/60 mt-0.5">{BRAND.phone2}</p>
                </a>
                <a href={BRAND.emailHref} className="glass rounded-2xl p-5 hover:bg-white/80 transition group">
                  <div className="h-10 w-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center mb-3"><Mail size={18} /></div>
                  <p className="text-xs font-semibold text-ink/45 uppercase tracking-wider">Email</p>
                  <p className="mt-1 text-sm font-semibold text-ink group-hover:text-sea transition break-all">{BRAND.email}</p>
                </a>
                <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="glass rounded-2xl p-5 hover:bg-white/80 transition group">
                  <div className="h-10 w-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center mb-3"><InstagramIcon size={18} /></div>
                  <p className="text-xs font-semibold text-ink/45 uppercase tracking-wider">Instagram</p>
                  <p className="mt-1 text-sm font-semibold text-ink group-hover:text-sea transition">{BRAND.instagramHandle}</p>
                </a>
                <div className="glass rounded-2xl p-5">
                  <div className="h-10 w-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center mb-3"><MapPin size={18} /></div>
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
    <footer className="pb-10 pt-4">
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
  return (
    <div className="min-h-screen bg-[#F4F9FC] text-ink font-sans">
      <Navbar />
      <main>
        <Hero />
        <LogoStrip />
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


