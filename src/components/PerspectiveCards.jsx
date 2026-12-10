import { useEffect, useRef } from "react";

const CARDS = [
  { title: "Studio Kit",    x: 13,   y: 16, tx: 9,     ty: 17, mx: 6,     my: 15, w: 11.5, ar: "4/5", rx: 10, ry: -20, rz: -5, depth: 1.25, g: ["#e9a36b", "#3b6fa0"], img: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=900&q=80&auto=format&fit=crop" },
  { title: "Tide Maker",    x: 33,   y: 9,  tx: 31,    ty: 11, mx: 29,    my: 11, w: 9,    ar: "4/5", rx: -4, ry: -8,  rz: 3,  depth: 0.85, g: ["#2547d0", "#8e5bd8"], img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=80&auto=format&fit=crop" },
  { title: "Sequence Lab",  x: 56,   y: 9,  tx: 56.85, ty: 11, mx: 56.15, my: 11, w: 9,    ar: "4/5", rx: 4,  ry: 8,   rz: -3, depth: 0.85, g: ["#f3f3f3", "#cfd2d8"], img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=700&q=80&auto=format&fit=crop" },
  { title: "Live Insights", x: 74,   y: 16, tx: 75.5,  ty: 17, mx: 75,    my: 15, w: 11.5, ar: "4/5", rx: 10, ry: 20,  rz: 5,  depth: 1.25, g: ["#a9aeb4", "#6d7279"], img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&q=80&auto=format&fit=crop" },
  { title: "Texture Star",  x: 16,   y: 62, tx: 13,    ty: 66, mx: 11,    my: 69, w: 11.5, ar: "4/5", rx: -10,ry: -18, rz: -5, depth: 1.25, g: ["#2a4b7c", "#d8a48b"], img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900&q=80&auto=format&fit=crop" },
  { title: "Essentials",    x: 45.5, y: 67, tx: 43.9,  ty: 70, mx: 42.55, my: 72, w: 9,    ar: "4/5", rx: -3, ry: 0,   rz: 2,  depth: 0.9,  g: ["#f4f1ee", "#c9c3bd"], img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=80&auto=format&fit=crop" },
  { title: "Iconic Study",  x: 71,   y: 62, tx: 71.5,  ty: 66, mx: 70,    my: 69, w: 11.5, ar: "4/5", rx: -10,ry: 18,  rz: 5,  depth: 1.25, g: ["#8fa39c", "#2b2625"], img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=900&q=80&auto=format&fit=crop" }
];

export default function PerspectiveCards() {
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const lbRef = useRef(null);
  const lbImgRef = useRef(null);
  const lbCapRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const lb = lbRef.current;
    const lbImg = lbImgRef.current;
    const lbCap = lbCapRef.current;
    if (!root || !stage || !lb || !lbImg || !lbCap) return;

    stage.querySelectorAll(".pc-card").forEach((n) => n.remove());
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const bg = (c) => (c.img ? `url("${c.img}"), ` : "") + `linear-gradient(145deg, ${c.g[0]}, ${c.g[1]})`;
    const els = CARDS.map((c, i) => {
      const el = document.createElement("div");
      el.className = "pc-card";
      el.tabIndex = 0;
      el.setAttribute("role", "button");
      el.setAttribute("aria-label", "Open " + c.title);
      el.style.cssText = `--x:${c.x};--y:${c.y};--tx:${c.tx};--ty:${c.ty};--mx:${c.mx};--my:${c.my};--w:${c.w};--ar:${c.ar};--i:${i}`;
      const inner = document.createElement("div");
      inner.className = "pc-inner";
      const pic = document.createElement("div");
      pic.className = "pc-pic";
      pic.style.backgroundImage = bg(c);
      const cap = document.createElement("div");
      cap.className = "pc-cap";
      cap.textContent = c.title;
      inner.append(pic, cap);
      el.append(inner);
      el.addEventListener("click", () => openLB(i));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLB(i);
        }
      });
      stage.append(el);
      return el;
    });
    requestAnimationFrame(() => requestAnimationFrame(() => els.forEach((el) => el.classList.add("in"))));

    /* ---------- Parallax + float ---------- */
    let tx = 0, ty = 0, mx = 0, my = 0, pointerActive = false, lbOpen = false;
    let pinnedIndex = -1; // freeze card while open/closing so it returns to the same spot
    let raf = 0;

    const onPointerMove = (e) => {
      if (e.pointerType === "touch") return;
      pointerActive = true;
      const rect = stage.getBoundingClientRect();
      tx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ty = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };
    const onPointerLeave = () => { pointerActive = false; };
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerleave", onPointerLeave);

    function frame(t) {
      if (!pointerActive) {          // gentle ambient drift when there is no cursor
        tx = Math.sin(t * 0.00035) * 0.35;
        ty = Math.cos(t * 0.00028) * 0.25;
      }
      mx += (tx - mx) * 0.06;
      my += (ty - my) * 0.06;
      if (!reduce) {
        const scaleMotion = Math.min(1, stage.clientWidth / 1000);
        els.forEach((el, i) => {
          if (i === pinnedIndex) return; // keep source card fixed during open/close
          const c = CARDS[i];
          const d = c.depth;
          const bob = Math.sin(t * 0.0009 + i * 1.7) * 6 * d * scaleMotion;
          const rx = c.rx - my * 10 * d;
          const ry = c.ry + mx * 14 * d;
          const rz = c.rz + mx * 1.5;
          const x = -mx * 26 * d * scaleMotion;
          const y = -my * 18 * d * scaleMotion + bob;
          const z = d * 30 - 20;
          el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
        });
      } else {
        els.forEach((el, i) => {
          if (i === pinnedIndex) return;
          const c = CARDS[i];
          el.style.transform = `rotateX(${c.rx}deg) rotateY(${c.ry}deg) rotateZ(${c.rz}deg)`;
        });
      }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    /* ---------- Lightbox (card expands to centre) ---------- */
    let cur = -1;

    function targetRect() {
      const arParts = CARDS[cur] ? CARDS[cur].ar.split("/") : ["4", "5"];
      const arW = Number(arParts[0]) || 4;
      const arH = Number(arParts[1]) || 5;
      const ratio = arW / arH;
      const maxH = window.innerHeight * 0.76;
      const maxW = window.innerWidth * 0.86;
      let h = Math.min(maxH, maxW / ratio);
      let w = h * ratio;
      if (w > maxW) { w = maxW; h = w / ratio; }
      return { left: (window.innerWidth - w) / 2, top: (window.innerHeight - h) / 2 - 14, width: w, height: h };
    }
    function setRect(r, radius) {
      lbImg.style.left = r.left + "px";
      lbImg.style.top = r.top + "px";
      lbImg.style.width = r.width + "px";
      lbImg.style.height = r.height + "px";
      if (radius !== undefined) lbImg.style.borderRadius = radius + "px";
    }
    function placeCaption() {
      const r = targetRect();
      lbCap.style.top = (r.top + r.height + 16) + "px";
      lbCap.textContent = CARDS[cur].title;
    }
    function cardRect(i) {
      const r = els[i].querySelector(".pc-pic").getBoundingClientRect();
      return { left: r.left, top: r.top, width: r.width, height: r.height };
    }

    function openLB(i) {
      if (lbOpen) return;
      pinnedIndex = i; // freeze this card at its exact spot so close returns here
      lbOpen = true; cur = i;
      lb.setAttribute("aria-hidden", "false");
      lbImg.style.backgroundImage = bg(CARDS[i]);
      lbImg.classList.add("no-anim");
      setRect(cardRect(i), 10);
      lbImg.classList.add("show");
      void lbImg.offsetWidth;
      els[i].classList.add("hidden");
      lbImg.classList.remove("no-anim");
      lb.classList.add("open");
      setRect(targetRect(), 14);
      placeCaption();
      root.querySelector(".pc-lb-close").focus({ preventScroll: true });
    }

    function closeLB() {
      if (!lbOpen) return;
      lbOpen = false;
      const done = cur;
      lb.classList.remove("open");
      lb.setAttribute("aria-hidden", "true");
      lbImg.classList.remove("no-anim");
      // animate back to the same (frozen) card position
      setRect(cardRect(done), 10);
      setTimeout(() => {
        if (lbOpen) return;
        els[done].classList.remove("hidden");
        lbImg.classList.remove("show");
        pinnedIndex = -1; // resume floating only after it lands back
        els[done].focus({ preventScroll: true });
      }, 620);
    }

    function go(dir) {
      if (!lbOpen) return;
      const next = (cur + dir + CARDS.length) % CARDS.length;
      const prev = cur;
      lbImg.classList.add("swap", dir > 0 ? "from-right" : "from-left");
      setTimeout(() => {
        els[prev].classList.remove("hidden");
        els[next].classList.add("hidden");
        pinnedIndex = next; // keep the current card pinned for a clean close
        cur = next;
        lbImg.style.backgroundImage = bg(CARDS[next]);
        placeCaption();
        lbImg.classList.remove("swap", "from-right", "from-left");
      }, 220);
    }

    const closeBtn = root.querySelector(".pc-lb-close");
    const prevBtn = root.querySelector(".pc-lb-prev");
    const nextBtn = root.querySelector(".pc-lb-next");
    const bgEl = root.querySelector(".pc-lb-bg");

    const onClose = () => closeLB();
    const onPrev = () => go(-1);
    const onNext = () => go(1);
    const onBg = () => closeLB();
    const onImg = () => closeLB();
    const onKey = (e) => {
      if (!lbOpen) return;
      if (e.key === "Escape") closeLB();
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    const onResize = () => {
      if (lbOpen) {
        lbImg.classList.add("no-anim");
        setRect(targetRect(), 14);
        placeCaption();
        void lbImg.offsetWidth;
        lbImg.classList.remove("no-anim");
      }
    };

    closeBtn.addEventListener("click", onClose);
    prevBtn.addEventListener("click", onPrev);
    nextBtn.addEventListener("click", onNext);
    bgEl.addEventListener("click", onBg);
    lbImg.addEventListener("click", onImg);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
      closeBtn.removeEventListener("click", onClose);
      prevBtn.removeEventListener("click", onPrev);
      nextBtn.removeEventListener("click", onNext);
      bgEl.removeEventListener("click", onBg);
      lbImg.removeEventListener("click", onImg);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      stage.querySelectorAll(".pc-card").forEach((n) => n.remove());
    };
  }, []);

  return (
    <section className="pc-root" ref={rootRef} aria-label="Perspective cards">
      <div className="pc-stage" ref={stageRef}>
        <div className="pc-hero">
          <h1>Everything you need,<br />in one place</h1>
          <p>A growing library of tools, guides and resources made to help you build better, move faster and create with confidence.</p>
        </div>
      </div>

      <div className="pc-lb" ref={lbRef} aria-hidden="true">
        <div className="pc-lb-bg"></div>
        <div className="pc-lb-img" ref={lbImgRef}></div>
        <div className="pc-lb-cap" ref={lbCapRef}></div>
        <button className="pc-lb-btn pc-lb-close" aria-label="Close" type="button">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
        <button className="pc-lb-btn pc-lb-prev" aria-label="Previous" type="button">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7"/></svg>
        </button>
        <button className="pc-lb-btn pc-lb-next" aria-label="Next" type="button">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7"/></svg>
        </button>
      </div>

      <style>{`
  .pc-root {
    --bg: #ffffff;
    --ink: #111113;
    --muted: #8a8a90;
    --ease: cubic-bezier(.2, .8, .2, 1);
    background: var(--bg);
    color: var(--ink);
    font-family: "Inter", "DM Sans", system-ui, -apple-system, "Segoe UI", Arial, sans-serif;
    position: relative;
    width: 100%;
    margin: 0;
    padding: 0;
    overflow: hidden;
  }

  /* ---------- Stage ---------- */
  .pc-stage {
    position: relative;
    width: 100%;
    height: 100vh;
    height: 100dvh;
    min-height: 700px;
    perspective: 1200px;
    perspective-origin: 50% 50%;
    overflow: hidden;
  }

  .pc-hero {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 24px 20px;
    pointer-events: none;
    z-index: 1;
  }
  .pc-hero h1 {
    font-size: clamp(1.8rem, 3vw, 2.8rem);
    font-weight: 500;
    letter-spacing: -0.035em;
    line-height: 1.1;
  }
  .pc-hero p {
    margin: 16px auto 0;
    max-width: 34ch;
    font-size: clamp(.75rem, .95vw, .9rem);
    line-height: 1.6;
    color: var(--muted);
  }

  /* ---------- Cards ---------- */
  .pc-card {
    position: absolute;
    left: calc(var(--x) * 1%);
    top: calc(var(--y) * 1%);
    width: calc(var(--w) * 1vw);
    z-index: 2;
    will-change: transform;
    cursor: pointer;
    outline: none;
    -webkit-tap-highlight-color: transparent;
  }
  .pc-card .pc-inner {
    opacity: 0;
    transform: translateY(40px) scale(.7);
    transition: transform .25s var(--ease), opacity .01s;
  }
  .pc-card.in .pc-inner {
    animation: pc-arrive .9s var(--ease) both;
    animation-delay: calc(var(--i) * 70ms);
  }
  @keyframes pc-arrive {
    from { opacity: 0; transform: translateY(60px) scale(.6); filter: blur(8px); }
    to   { opacity: 1; transform: none; filter: blur(0); }
  }
  .pc-card.in:hover .pc-inner { transform: scale(1.07); }
  .pc-card.in:active .pc-inner { transform: scale(1.02); }
  .pc-card:focus-visible .pc-pic { box-shadow: 0 0 0 3px #111; }
  .pc-card.hidden .pc-inner { visibility: hidden; }

  .pc-pic {
    width: 100%;
    aspect-ratio: var(--ar);
    border-radius: 10px;
    background-size: cover;
    background-position: center;
    box-shadow: 0 18px 30px -16px rgba(0,0,0,.35), 0 2px 6px rgba(0,0,0,.08);
    transition: box-shadow .3s;
  }
  .pc-card:hover .pc-pic { box-shadow: 0 30px 44px -18px rgba(0,0,0,.45), 0 2px 6px rgba(0,0,0,.1); }
  .pc-cap {
    margin-top: 10px;
    text-align: center;
    font-size: clamp(.6rem, .72vw, .74rem);
    color: var(--muted);
    transition: color .2s;
    letter-spacing: 0.01em;
  }
  .pc-card:hover .pc-cap { color: var(--ink); }

  /* ---------- Lightbox ---------- */
  .pc-lb { position: fixed; inset: 0; z-index: 80; pointer-events: none; }
  .pc-lb.open { pointer-events: auto; }
  .pc-lb-bg {
    position: absolute; inset: 0;
    background: rgba(28, 28, 31, .6);
    -webkit-backdrop-filter: blur(0px);
            backdrop-filter: blur(0px);
    opacity: 0;
    transition: opacity .5s var(--ease), backdrop-filter .5s var(--ease), -webkit-backdrop-filter .5s var(--ease);
  }
  .pc-lb.open .pc-lb-bg {
    opacity: 1;
    -webkit-backdrop-filter: blur(18px);
            backdrop-filter: blur(18px);
  }
  .pc-lb-img {
    position: fixed;
    border-radius: 10px;
    background-size: cover;
    background-position: center;
    box-shadow: 0 40px 80px -20px rgba(0,0,0,.6);
    visibility: hidden;
    transition: left .6s var(--ease), top .6s var(--ease), width .6s var(--ease), height .6s var(--ease), border-radius .6s var(--ease), opacity .25s, transform .35s var(--ease);
  }
  .pc-lb-img.show { visibility: visible; }
  .pc-lb-img.swap { opacity: 0; }
  .pc-lb-img.swap.from-left  { transform: translateX(-36px); }
  .pc-lb-img.swap.from-right { transform: translateX(36px); }
  .pc-lb-img.no-anim { transition: none; }
  .pc-lb-cap {
    position: fixed;
    left: 0; right: 0;
    text-align: center;
    color: #fff;
    font-size: .9rem;
    font-weight: 500;
    opacity: 0;
    transform: translateY(8px);
    transition: opacity .4s var(--ease) .2s, transform .4s var(--ease) .2s;
    pointer-events: none;
  }
  .pc-lb.open .pc-lb-cap { opacity: 1; transform: none; }

  .pc-lb-btn {
    position: fixed;
    width: 38px; height: 38px;
    border-radius: 50%;
    border: 1px solid rgba(255,255,255,.22);
    background: rgba(255,255,255,.12);
    color: #fff;
    display: grid; place-items: center;
    cursor: pointer;
    opacity: 0;
    transition: opacity .4s var(--ease) .25s, background .2s;
  }
  .pc-lb.open .pc-lb-btn { opacity: 1; }
  .pc-lb-btn:hover { background: rgba(255,255,255,.26); }
  .pc-lb-btn:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
  .pc-lb-btn svg { width: 16px; height: 16px; }
  .pc-lb-close { top: 20px; right: 20px; }
  .pc-lb-prev { left: 20px; top: 50%; margin-top: -19px; }
  .pc-lb-next { right: 20px; top: 50%; margin-top: -19px; }

  @media (max-width: 900px) {
    .pc-stage { height: 100vh; height: 100dvh; min-height: 620px; }
    .pc-card { left: calc(var(--tx) * 1%); top: calc(var(--ty) * 1%); width: calc(var(--w) * 1.35vw); }
  }
  @media (max-width: 640px) {
    .pc-stage { height: 100vh; height: 100dvh; min-height: 540px; }
    .pc-card { left: calc(var(--mx) * 1%); top: calc(var(--my) * 1%); width: calc(var(--w) * 1.65vw); }
    .pc-hero { padding: 16px 20px; }
    .pc-hero h1 { font-size: clamp(1.55rem, 6.2vw, 1.95rem); }
    .pc-hero p { margin-top: 12px; max-width: 28ch; font-size: 0.82rem; }
  }
  @media (prefers-reduced-motion: reduce) {
    .pc-card.in .pc-inner { animation-duration: .01s; animation-delay: 0s; }
    .pc-lb-img, .pc-lb-bg { transition-duration: .01s; }
  }
      `}</style>
    </section>
  );
}
