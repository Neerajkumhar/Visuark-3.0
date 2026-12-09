import { useEffect, useMemo, useRef, useState } from "react";
import { BackgroundCubesGrid } from "@/components/ui/background-cubes-grid";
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
import TeamLanyard from "./components/TeamLanyard";
import PerspectiveCards from "./components/PerspectiveCards";
import CardScroller3D from "./components/CardScroller3D";
import ClientSay from "./components/ClientSay";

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

function WorkSection() {
  const filters = ["All", "Video", "Web", "Social", "Design"];
  const [active, setActive] = useState("All");
  const items = useMemo(() => (active === "All" ? WORK : WORK.filter((w) => w.filter === active)), [active]);
  return (
    <section id="work" className="pt-10 sm:pt-14 pb-20 sm:pb-28 relative overflow-hidden">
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
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-16">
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
          </div>
          <div>
            <Reveal delay={2}>
              <div className="mt-2 flex flex-wrap gap-3">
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
            <Reveal delay={3}>
              <div className="mt-8 glass rounded-2xl p-5 flex items-start gap-4 max-w-xl">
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
  const root = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.9 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);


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
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={root} className="min-h-screen bg-[#F3F8FB] text-ink font-sans">
      <Navbar />
      <main>
        <Hero />
        <PerspectiveCards />
        <CardScroller3D />
        <ClientSay />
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
