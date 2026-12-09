import { useEffect, useRef } from "react";

const TEAM = [
  {
    name: "Neeraj Kumhar",
    role: "Founder",
    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80&auto=format&fit=crop&face",
    bio: "Leads Visuark's vision and creative direction.",
    email: "contact@visuark.com",
    link: "https://www.instagram.com/visuark.io",
  },
  {
    name: "Sunil Sharma",
    role: "CEO",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80&auto=format&fit=crop&face",
    bio: "Drives operations, growth, and client partnerships.",
    email: "contact@visuark.com",
    link: "https://www.instagram.com/visuark.io",
  },
];

const FLIP_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 0 0-15.5-6.2L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 15.5 6.2L21 16"/><path d="M21 21v-5h-5"/></svg>';

const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export default function TeamLanyard() {
  const rootRef = useRef(null);
  const stageRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

    stage.innerHTML = "";
    const cards = TEAM.map((p, i) => {
      const el = document.createElement("div");
      el.className = "idc-card";
      el.tabIndex = 0;
      el.setAttribute("role", "group");
      el.setAttribute("aria-label", p.name + ", " + p.role);
      el.innerHTML = `
      <div class="idc-strap"></div><div class="idc-clip"></div><div class="idc-slot"></div>
      <div class="idc-flipper">
        <div class="idc-face idc-front">
          <div class="idc-photo" style="background-image:url('${esc(p.img)}')"></div>
          <div class="idc-shade"></div>
          <span class="idc-id-pill">ID ${String(i + 1).padStart(4, "0")}</span>
          <span class="idc-tag">TEAM</span>
          <div class="idc-info">
            <div class="idc-name">${esc(p.name)}</div>
            <div class="idc-role">${esc(p.role)}</div>
          </div>
          <button class="idc-flip-btn" aria-label="Flip card" type="button">${FLIP_ICON}</button>
        </div>
        <div class="idc-face idc-back">
          <span class="idc-id-pill">ID ${String(i + 1).padStart(4, "0")}</span>
          <div class="idc-b-name">${esc(p.name)}</div>
          <div class="idc-b-role">${esc(p.role)}</div>
          <p class="idc-bio">${esc(p.bio)}</p>
          <div class="idc-links">
            <a href="mailto:${esc(p.email)}">${esc(p.email)}</a>
            <a href="${esc(p.link)}" target="_blank" rel="noreferrer">View profile</a>
          </div>
          <button class="idc-flip-btn" aria-label="Flip card back" type="button">${FLIP_ICON}</button>
        </div>
      </div>`;

      const photo = el.querySelector(".idc-photo");
      const probe = new Image();
      probe.onerror = () => {
        photo.classList.add("idc-fallback");
        photo.style.backgroundImage = "none";
        photo.textContent = p.name
          .split(" ")
          .map((w) => w[0])
          .slice(0, 2)
          .join("");
      };
      probe.src = p.img;

      el.addEventListener("mouseenter", () => setActive(i));
      el.addEventListener("focus", () => setActive(i));
      el.addEventListener("click", (e) => {
        if (e.target.closest(".idc-flip-btn")) {
          el.classList.toggle("flipped");
          return;
        }
        setActive(i);
      });
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          el.classList.toggle("flipped");
        }
      });
      stage.appendChild(el);
      return el;
    });

    let active = Math.floor(cards.length / 2);
    let spread = 150;

    function layout() {
      const n = cards.length;
      const mid = (n - 1) / 2;
      cards.forEach((el, i) => {
        const off = i - mid;
        let x = off * spread;
        let rot = off * 7;
        let y = Math.abs(off) * 8;
        let z = -Math.abs(off) * 20;
        let scale = 1;
        let ry = -off * 6;
        let zIndex = 10 - Math.abs(i - active);

        if (active !== null) {
          const d = i - active;
          if (d !== 0) {
            x += (Math.sign(d) * (spread * 0.55)) / Math.max(1, Math.abs(d) * 0.6);
            rot = rot * 0.8 + Math.sign(d) * 3;
            ry = -Math.sign(d) * 18;
            z -= 40;
          } else {
            rot = 0;
            ry = 0;
            y = 14;
            z = 90;
            scale = 1.1;
            zIndex = 50;
          }
        }
        el.style.zIndex = String(zIndex);
        el.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotate(${rot}deg) rotateY(${ry}deg) scale(${scale})`;
        el.classList.toggle("active", i === active);
        el.classList.toggle("edge", i === n - 1 && i !== active);
      });
    }

    function setActive(i) {
      if (active !== i) {
        active = i;
        layout();
      }
    }

    function fit() {
      const w = stage.clientWidth;
      const n = cards.length;
      const scaleDown = w < 520 ? 0.72 : w < 900 ? 0.82 : 1;
      root.style.setProperty("--card-w", 250 * scaleDown + "px");
      root.style.setProperty("--card-h", 340 * scaleDown + "px");
      spread = Math.min(150 * scaleDown, (w - 250 * scaleDown - 40) / Math.max(1, n - 1));
      layout();
    }
    window.addEventListener("resize", fit);
    fit();

    const onLeave = () => {
      active = Math.floor(cards.length / 2);
      layout();
    };
    stage.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("resize", fit);
      stage.removeEventListener("mouseleave", onLeave);
      stage.innerHTML = "";
    };
  }, []);

  return (
    <div className="team-idcards" ref={rootRef}>
      <div className="idc-layout">
        <div className="idc-left">
          <div className="idc-stage" id="stage" ref={stageRef}></div>
        </div>
        <div className="idc-right">
          <p className="idc-eyebrow">The team</p>
          <h2 className="idc-heading">
            The people
            <br />
            behind Visuark.
          </h2>
          <p className="idc-desc">
            Neeraj &amp; Sunil.
            <br />
            Building brands with design,
            <br />
            story, and craft.
          </p>
        </div>
      </div>

      <style>{`
  .team-idcards {
    --bg: #ffffff;
    --card-w: 250px;
    --card-h: 340px;
    --strap: #d9d9de;
    --text: #15445B;
    --muted: rgba(21,68,91,0.62);
    background: var(--bg);
    color: var(--text);
    font-family: "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif;
    width: 100%;
    margin: 0;
    padding: 0;
    overflow: hidden;
    position: relative;
  }
  .idc-layout {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
    align-items: center;
    min-height: calc(var(--card-h) + 220px);
    width: 100%;
  }
  .idc-left {
    min-width: 0;
  }
  .idc-right {
    padding: 48px 7vw 48px 24px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    min-width: 0;
  }
  .idc-eyebrow {
    margin: 0 0 20px;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: rgba(21,68,91,0.55);
  }
  .idc-heading {
    margin: 0;
    font-size: clamp(2.6rem, 5.2vw, 5rem);
    line-height: 0.95;
    font-weight: 500;
    letter-spacing: -0.04em;
    color: #15445B;
    max-width: 700px;
  }
  .idc-desc {
    margin: 28px 0 0;
    font-size: clamp(1rem, 1.5vw, 1.35rem);
    line-height: 1.55;
    color: rgba(21,68,91,0.65);
    font-weight: 400;
    max-width: 420px;
  }

  /* ---------- Stage ---------- */
  .idc-stage {
    position: relative;
    height: calc(var(--card-h) + 220px);
    perspective: 1400px;
    perspective-origin: 50% 30%;
    margin: 0;
    width: 100%;
    max-width: none;
  }

  /* ---------- Card (positioned by JS) ---------- */
  .idc-card {
    position: absolute;
    left: 50%;
    top: 140px;
    width: var(--card-w);
    height: var(--card-h);
    margin-left: calc(var(--card-w) / -2);
    transform-origin: 50% 0%;
    transform-style: preserve-3d;
    transition: transform .6s cubic-bezier(.2, .9, .25, 1.05), filter .4s;
    cursor: pointer;
    outline: none;
    will-change: transform;
  }
  .idc-card:focus-visible .idc-face { box-shadow: 0 0 0 3px #fff; }

  /* Lanyard strap + clip */
  .idc-strap {
    position: absolute;
    left: 50%;
    top: -130px;
    width: 26px;
    height: 140px;
    margin-left: -13px;
    background:
      repeating-linear-gradient(115deg, rgba(0,0,0,.14) 0 2px, transparent 2px 5px),
      linear-gradient(90deg, #a9a9b0, var(--strap) 40%, #f2f2f5 60%, #a9a9b0);
    -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 70%);
            mask-image: linear-gradient(to bottom, transparent 0, #000 70%);
    transform: translateZ(2px);
    pointer-events: none;
  }
  .idc-clip {
    position: absolute;
    left: 50%;
    top: -26px;
    width: 38px;
    height: 24px;
    margin-left: -19px;
    border-radius: 6px 6px 8px 8px;
    background: linear-gradient(180deg, #f5f5f8, #a8a8b0);
    box-shadow: 0 3px 6px rgba(0,0,0,.5), inset 0 -2px 0 rgba(0,0,0,.2);
    transform: translateZ(4px);
    pointer-events: none;
  }
  .idc-clip::after {
    content: "";
    position: absolute;
    left: 50%; bottom: -8px;
    width: 10px; height: 12px;
    margin-left: -5px;
    border-radius: 0 0 4px 4px;
    background: #8b8b94;
  }
  .idc-slot {
    position: absolute;
    left: 50%; top: 10px;
    width: 56px; height: 9px;
    margin-left: -28px;
    border-radius: 6px;
    background: #050506;
    box-shadow: inset 0 1px 3px rgba(0,0,0,.9), 0 1px 0 rgba(255,255,255,.15);
    z-index: 3;
    pointer-events: none;
  }

  /* ---------- Flip wrapper ---------- */
  .idc-flipper {
    position: absolute;
    inset: 0;
    transform-style: preserve-3d;
    transition: transform .7s cubic-bezier(.3, .8, .25, 1);
  }
  .idc-card.flipped .idc-flipper { transform: rotateY(180deg); }

  .idc-face {
    position: absolute;
    inset: 0;
    border-radius: 22px;
    overflow: hidden;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    background: #16161a;
    color: #f4f4f6;
    border: 1px solid rgba(255,255,255,.14);
    box-shadow: 0 24px 40px -18px rgba(15,23,42,.38), 0 8px 20px rgba(15,23,42,.12), 0 2px 0 rgba(255,255,255,.06) inset;
    transition: box-shadow .4s;
  }

  .idc-face.idc-front::before {
    content: "";
    position: absolute; inset: 0;
    border-radius: inherit;
    padding: 1.5px;
    background: conic-gradient(from 210deg, #7fffd4, #6ea8ff, #c77dff, #ff7eb6, #ffd27d, #7fffd4);
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
            mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
    opacity: 0;
    transition: opacity .4s;
    z-index: 5;
    pointer-events: none;
  }
  .idc-card.active .idc-face.idc-front::before { opacity: 1; }
  .idc-card.active .idc-face { box-shadow: 0 32px 54px -18px rgba(15,23,42,.42), 0 0 32px -6px rgba(55,158,210,.28); }

  .idc-photo {
    position: absolute; inset: 0;
    background-size: cover;
    background-position: center 20%;
    filter: grayscale(1) contrast(1.05) brightness(.85);
    transform: scale(1.02);
    transition: filter .5s, transform .8s cubic-bezier(.2,.8,.2,1);
  }
  .idc-card.active .idc-photo { filter: grayscale(0) contrast(1.02) brightness(1); transform: scale(1.1); }
  .idc-photo.idc-fallback {
    background: linear-gradient(160deg, #3a3a44, #121216);
    display: grid; place-items: center;
    font-size: 4rem; font-weight: 700; color: rgba(255,255,255,.35);
  }

  .idc-shade {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(0,0,0,.85) 0%, rgba(0,0,0,.25) 45%, rgba(0,0,0,0) 70%);
    pointer-events: none;
  }

  .idc-id-pill, .idc-tag {
    position: absolute;
    top: 16px;
    font-size: .68rem;
    letter-spacing: .08em;
    font-weight: 600;
    z-index: 3;
  }
  .idc-id-pill {
    left: 16px;
    padding: 5px 10px;
    border-radius: 999px;
    background: rgba(255,255,255,.18);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border: 1px solid rgba(255,255,255,.2);
  }
  .idc-tag {
    right: 18px;
    color: rgba(255,255,255,.85);
    opacity: 0;
    transition: opacity .3s;
  }
  .idc-card.active .idc-tag, .idc-card.edge .idc-tag { opacity: 1; }

  .idc-info {
    position: absolute;
    left: 20px; right: 64px; bottom: 22px;
    z-index: 3;
    transition: transform .4s;
  }
  .idc-name {
    font-size: 1.35rem;
    font-weight: 600;
    letter-spacing: -0.01em;
    line-height: 1.15;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    text-shadow: 0 2px 10px rgba(0,0,0,.6);
  }
  .idc-role {
    margin-top: 6px;
    font-size: .72rem;
    letter-spacing: .14em;
    text-transform: uppercase;
    color: #b8b8c0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .idc-card.active .idc-info { transform: translateY(-4px); }

  .idc-flip-btn {
    position: absolute;
    right: 14px; bottom: 16px;
    width: 38px; height: 38px;
    border-radius: 50%;
    display: grid; place-items: center;
    background: rgba(255,255,255,.14);
    border: 1px solid rgba(255,255,255,.22);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    color: #fff;
    cursor: pointer;
    z-index: 4;
    opacity: 0;
    transform: scale(.8);
    transition: opacity .3s, transform .3s, background .2s;
  }
  .idc-card.active .idc-flip-btn { opacity: 1; transform: scale(1); }
  .idc-flip-btn:hover { background: rgba(255,255,255,.28); }
  .idc-flip-btn:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
  .idc-flip-btn svg { width: 17px; height: 17px; }

  .idc-face.idc-back {
    transform: rotateY(180deg);
    background: linear-gradient(165deg, #1d1d24, #0e0e11);
    padding: 70px 22px 22px;
    display: flex; flex-direction: column; gap: 14px;
  }
  .idc-back .idc-b-name { font-size: 1.15rem; font-weight: 600; color: #f4f4f6; }
  .idc-back .idc-b-role { font-size: .72rem; letter-spacing: .14em; text-transform: uppercase; color: #b8b8c0; margin-top: -8px; }
  .idc-back .idc-bio { font-size: .88rem; line-height: 1.55; color: #cfcfd6; }
  .idc-back .idc-links { margin-top: auto; display: flex; flex-direction: column; gap: 8px; font-size: .82rem; }
  .idc-back .idc-links a {
    color: #fff; text-decoration: none;
    padding: 8px 12px; border-radius: 10px;
    background: rgba(255,255,255,.07);
    border: 1px solid rgba(255,255,255,.1);
    transition: background .2s;
  }
  .idc-back .idc-links a:hover { background: rgba(255,255,255,.16); }
  .idc-back .idc-flip-btn { opacity: 1; transform: none; }

  .idc-stage::after {
    content: "";
    position: absolute;
    left: 50%; bottom: 8px;
    width: 70%; height: 40px;
    transform: translateX(-50%);
    background: radial-gradient(closest-side, rgba(15,23,42,.12), transparent);
    pointer-events: none;
  }

  @media (max-width: 900px) {
    .idc-layout {
      grid-template-columns: 1fr;
      min-height: auto;
    }
    .idc-right {
      padding: 8px 24px 36px;
      order: 2;
    }
    .idc-left {
      order: 1;
    }
    .idc-stage {
      height: calc(var(--card-h) + 160px);
    }
  }
  @media (max-width: 640px) {
    .idc-card {
      top: 105px;
    }
    .idc-stage {
      height: calc(var(--card-h) + 140px);
    }
    .idc-right {
      padding: 4px 20px 24px;
    }
    .idc-desc {
      margin-top: 16px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .idc-card, .idc-flipper, .idc-photo { transition-duration: .01s; }
  }
      `}</style>
    </div>
  );
}
