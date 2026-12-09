import { useEffect, useRef } from "react";

const DEF = [
  [["we"], ["are"], ["a"], ["design", "sel"], ["studio", "pill"]],
  [["creating", "caret"], ["websites", "dust irid"], ["with"]],
  [["that"], ["COOOL", "chrome"], ["effect"]],
];

const PAL = [
  ["#ff3d8b", "#ff9a3c"],
  ["#2d5bff", "#7a3cff"],
  ["#c9b6ff", "#ffffff"],
  ["#ffd43b", "#ff5fa2"],
  ["#3cff9a", "#2d8bff"],
  ["#ff4d2d", "#ff2d8b"],
  ["#7a3cff", "#ff6fd8"],
  ["#0b0b2a", "#ff3d8b"],
  ["#6fd0ff", "#c76bff"],
  ["#8dff5a", "#2dd4ff"],
  ["#ff9a3c", "#ffe45e"],
  ["#1d2bff", "#9fb4ff"],
];

const CH = "_-q#/aexz+*";

function clamp(v, a, b) {
  return Math.min(b, Math.max(a, v));
}

function ease(t) {
  return 1 - Math.pow(1 - t, 3);
}

function back(t) {
  const c = 1.9;
  return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
}

function rng(seed) {
  let s = seed | 0;
  return function () {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function DesignStudioScroll() {
  const secRef = useRef(null);
  const stageRef = useRef(null);
  const txtRef = useRef(null);
  const mosaicRef = useRef(null);
  const solidsRef = useRef(null);
  const cueRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const sec = secRef.current;
    const stage = stageRef.current;
    const txt = txtRef.current;
    const M = mosaicRef.current;
    const SO = solidsRef.current;
    const cue = cueRef.current;
    const dot = dotRef.current;
    if (!sec || !stage || !txt || !M || !SO || !cue || !dot) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const R = rng(11);

    txt.innerHTML = "";
    M.innerHTML = "";
    SO.innerHTML = "";

    /* ---------- headline ---------- */
    const words = [];
    const letters = [];
    const caret = document.createElement("span");
    caret.className = "dsh-caret";
    txt.appendChild(caret);

    DEF.forEach((line) => {
      const ln = document.createElement("div");
      ln.className = "dsh-ln";
      line.forEach((d) => {
        const w = { el: document.createElement("span"), type: d[1] || "", ls: [] };
        w.el.className = "dsh-w " + w.type;
        d[0].split("").forEach((ch) => {
          const l = document.createElement("span");
          l.className = "dsh-l" + (w.type === "chrome" ? " dsh-chrome" : "");
          l.setAttribute("data-t", ch);
          l.innerHTML = "<b>" + ch + "</b><i></i>";
          const o = {
            el: l,
            b: l.firstChild,
            i: l.lastChild,
            ch,
            w,
            rx: (R() - 0.5) * 130,
            ry: (R() - 0.5) * 130,
            idx: letters.length,
          };
          w.el.appendChild(l);
          w.ls.push(o);
          letters.push(o);
        });
        if (w.type === "sel") {
          w.sel = document.createElement("span");
          w.sel.className = "dsh-sel";
          w.sel.innerHTML =
            '<s></s><s></s><s></s><s></s><em></em><svg viewBox="0 0 16 16"><path d="M2 1l11 5-4.6 1.6L6.6 12z" fill="#fff" stroke="#000" stroke-width="1"/></svg>';
          w.el.appendChild(w.sel);
        }
        ln.appendChild(w.el);
        words.push(w);
      });
      txt.appendChild(ln);
    });

    let total = 0;
    {
      let c = 0;
      words.forEach((w) => {
        const inc =
          w.type === "chrome"
            ? 1.9
            : w.type === "sel" || w.type.indexOf("dust") > -1
              ? 1.3
              : w.type === "pill"
                ? 0.45
                : 0.9;
        const dur =
          w.type === "chrome"
            ? 3.4
            : w.type === "sel" || w.type.indexOf("dust") > -1
              ? 2.8
              : w.type === "pill"
                ? 3
                : 2;
        w.ls.forEach((l) => {
          l.start = c;
          l.dur = dur;
          c += inc;
          total = Math.max(total, l.start + l.dur);
        });
        c += w.type === "chrome" ? 1.2 : 1.4;
      });
    }

    function measure() {
      words.forEach((w) => {
        const W = w.el.offsetWidth;
        w.el.style.setProperty("--w", W * 1.6 + "px");
        w.ls.forEach((l) => {
          l.x = w.el.offsetLeft + l.el.offsetLeft;
          l.y = w.el.offsetTop + l.el.offsetTop;
          l.el.firstChild.style.setProperty("--ox", l.el.offsetLeft + "px");
          l.el.style.setProperty("--ox", l.el.offsetLeft + "px");
          l.el.style.setProperty("--w", W * 1.6 + "px");
        });
        if (w.sel) {
          w.sel.querySelector("em").textContent =
            Math.round(w.el.offsetWidth + 8) + " \u00d7 " + Math.round(w.el.offsetHeight);
        }
      });
    }

    /* ---------- 3D solids ---------- */
    const solids = [];
    function addSolid(ch, size, x, y, o) {
      const d = document.createElement("div");
      d.className = "dsh-solid";
      d.style.fontSize = size;
      d.style.left = x;
      d.style.top = y;
      let h = '<span class="sz">' + ch + "</span>";
      const N = 14;
      const a = [110, 92, 196];
      const b = [244, 240, 255];
      for (let i = 0; i < N; i++) {
        const k = i / (N - 1);
        const c = a.map((v, j) => Math.round(v + (b[j] - v) * k));
        h +=
          '<span class="ly' +
          (i === N - 1 ? " fr" : "") +
          '" style="transform:translateZ(' +
          (i - (N - 1)) * 3.2 +
          "px);color:rgb(" +
          c +
          ')">' +
          ch +
          "</span>";
      }
      d.innerHTML = h;
      SO.appendChild(d);
      o.el = d;
      solids.push(o);
    }

    addSolid("C", "52vh", "-12%", "-16%", { ghost: 1, ry: -24, rx: 12, rz: 0 });
    addSolid("C", "50vh", "46%", "-2%", { ry: -30, rx: 18, rz: 14, mx: 0.1, my: -0.1, dir: 1 });
    addSolid("O", "40vh", "78%", "46%", { ry: 20, rx: -14, rz: -10, mx: -0.12, my: 0.12, dir: -1 });
    addSolid("C", "34vh", "-3%", "54%", { ry: 40, rx: 16, rz: 10, mx: 0.1, my: 0.1, dir: 1 });
    addSolid("O", "24vh", "30%", "8%", { ry: 10, rx: -24, rz: 30, mx: -0.06, my: -0.14, dir: -1 });

    /* ---------- mosaic ---------- */
    let tiles = [];
    function buildMosaic() {
      M.innerHTML = "";
      tiles = [];
      const mr = rng(7);
      const W = M.offsetWidth;
      const H = M.offsetHeight;
      if (!W || !H) return;
      const minS = Math.max(36, W / 18);

      function split(x, y, w, h, dp) {
        if (w < minS * 1.7 || h < minS * 1.7 || (dp > 1 && mr() < 0.12 + dp * 0.07)) {
          const p = PAL[Math.floor(mr() * PAL.length)];
          const t = document.createElement("div");
          t.style.cssText =
            "left:" +
            x +
            "px;top:" +
            y +
            "px;width:" +
            (w + 1) +
            "px;height:" +
            (h + 1) +
            "px;background:linear-gradient(" +
            (mr() < 0.7 ? 180 : 0) +
            "deg," +
            p[0] +
            "," +
            p[1] +
            ")";
          M.appendChild(t);
          tiles.push({ el: t, r: mr() });
          return;
        }
        const v = w > h * 1.15 ? true : h > w * 1.15 ? false : mr() < 0.5;
        const r = 0.34 + mr() * 0.32;
        if (v) {
          split(x, y, w * r, h, dp + 1);
          split(x + w * r, y, w * (1 - r), h, dp + 1);
        } else {
          split(x, y, w, h * r, dp + 1);
          split(x, y + h * r, w, h * (1 - r), dp + 1);
        }
      }

      split(0, 0, W, H, 0);
    }

    /* ---------- frame update ---------- */
    let P = 0;
    let target = 0;
    let last = -1;

    function update(p, now) {
      const n = clamp((p - 0.025) / 0.435, 0, 1) * total;
      const t0 = Math.floor(now / 70);
      const done = p > 0.71;

      words.forEach((w) => {
        const ty = w.type;
        let wp = 0;
        w.ls.forEach((l) => {
          const t = clamp((n - l.start) / l.dur, 0, 1);
          const e = ease(t);
          wp += t;
          const el = l.el;
          const b = l.b;
          const i = l.i;

          if (ty === "sel") {
            el.style.opacity = t > 0.02 ? 1 : 0;
            el.style.transform = "none";
            b.style.opacity = 1;
            i.style.opacity = 0;
            el.classList.toggle("dsh-ol", t < 0.8);
          } else if (ty === "pill") {
            el.style.opacity = 1;
            el.style.transform = "none";
            b.style.opacity = 1;
            i.style.opacity = 0;
          } else if (ty.indexOf("dust") > -1) {
            el.style.opacity = t > 0.02 ? e : 0;
            el.style.transform =
              "translate(" +
              l.rx * (1 - e) +
              "px," +
              l.ry * (1 - e) +
              "px) scale(" +
              (0.4 + 0.6 * e) +
              ")";
            el.style.filter = t < 1 ? "blur(" + (1 - e) * 7 + "px)" : "none";
            b.style.opacity = 1;
            i.style.opacity = 0;
          } else if (ty === "chrome") {
            const s = back(t);
            el.style.opacity = t > 0.02 ? 1 : 0;
            el.style.transform =
              "translateY(" +
              (1 - e) * -0.5 +
              "em) rotateX(" +
              (1 - e) * 75 +
              "deg) scale(" +
              (0.15 + 0.85 * s) +
              ")";
            b.style.opacity = 1;
            i.style.opacity = 0;
            el.classList.toggle("on", t > 0.05);
          } else {
            const sc = t > 0.04 && t < 0.72;
            el.style.opacity = Math.min(1, t * 4);
            el.style.transform = "translateY(" + (1 - e) * 0.55 + "em)";
            b.style.opacity = t >= 0.72 ? 1 : 0;
            if (sc) {
              i.textContent = CH.charAt((t0 * 7 + l.idx * 13) % CH.length);
              i.style.opacity = 1;
            } else {
              i.style.opacity = 0;
            }
          }
        });

        wp /= w.ls.length;
        if (ty === "pill") {
          if (wp <= 0.005) {
            w.el.style.clipPath = "inset(0 100% 0 0)";
          } else if (wp >= 0.995) {
            w.el.style.clipPath = "none";
            w.el.style.setProperty("--pill", 0);
          } else {
            w.el.style.clipPath =
              "inset(-.2em " + (1 - ease(wp)) * 100 + "% -.2em 0 round .6em)";
            w.el.style.setProperty("--pill", (1 - wp) * 0.85);
          }
        }
        if (ty === "sel") {
          w.sel.style.opacity = wp > 0.03 ? 1 : 0;
        }
        if (ty === "caret") {
          const f = w.ls[0];
          const lt = w.ls[w.ls.length - 1];
          const shown = n > f.start && n < lt.start + lt.dur + 2.2;
          let cur = f;
          w.ls.forEach((l) => {
            if (n > l.start) cur = l;
          });
          caret.style.opacity = shown ? 1 : 0;
          caret.style.left =
            cur.x + cur.el.offsetWidth * clamp(((n - cur.start) / cur.dur) * 2, 0, 1) + 2 + "px";
          caret.style.top = cur.y + cur.el.offsetHeight * 0.12 + "px";
        }
      });

      txt.style.visibility = done ? "hidden" : "visible";
      stage.style.background = done ? "transparent" : "#000";
      stage.style.pointerEvents = p >= 0.92 ? "none" : "auto";
      sec.style.setProperty("--sh", -p * 420 - now * 0.02 + "px");
      txt.style.setProperty("--sh", -p * 420 - now * 0.02 + "px");

      /* intro ghost + cue */
      const intro = 1 - clamp(p / 0.05, 0, 1);
      cue.style.opacity = 0.55 * intro;

      /* mosaic: inner scale-in (0.54 -> 0.71), hold (0.71 -> 0.76), outer scale-out over next section (0.76 -> 0.94) */
      const mIn = clamp((p - 0.54) / 0.17, 0, 1);
      const mOut = clamp((p - 0.76) / 0.18, 0, 1);
      for (let k = 0; k < tiles.length; k++) {
        let scaleVal;
        if (p < 0.76) {
          const qIn = clamp(mIn * 1.45 - tiles[k].r * 0.45, 0, 1);
          scaleVal = ease(qIn);
        } else {
          const qOut = clamp(mOut * 1.45 - tiles[k].r * 0.45, 0, 1);
          scaleVal = 1 - ease(qOut);
        }
        tiles[k].el.style.transform = scaleVal >= 1 ? "none" : "scale(" + scaleVal + ")";
      }

      /* 3D solids: inner fly-in (0.57 -> 0.68), hold, outer fly-out (0.75 -> 0.89) */
      const spIn = clamp((p - 0.57) / 0.11, 0, 1);
      const spOut = clamp((p - 0.75) / 0.14, 0, 1);
      const s = ease(spIn) * (1 - ease(spOut));
      const secNow = reduce ? 0 : now / 1000;

      solids.forEach((o) => {
        if (o.ghost) {
          o.el.style.opacity = 0.3 * intro;
          o.el.style.transform =
            "rotateX(" + o.rx + "deg) rotateY(" + (o.ry + secNow * 6) + "deg)";
          return;
        }
        o.el.style.opacity = s;
        o.el.style.transform =
          "translate3d(" +
          (1 - s) * o.dir * 30 +
          "vw," +
          (p - 0.56) * o.my * 100 +
          "vh,0) rotateX(" +
          (o.rx + Math.sin(secNow) * 8) +
          "deg) rotateY(" +
          (o.ry + p * 520 + secNow * 14) +
          "deg) rotateZ(" +
          (o.rz + p * 60) +
          "deg) scale(" +
          (0.3 + 0.7 * s) +
          ")";
      });
    }

    function scrollP() {
      const r = sec.getBoundingClientRect();
      const max = sec.offsetHeight - window.innerHeight;
      target = max > 0 ? clamp(-r.top / max, 0, 1) : 0;
    }

    let mx = -50;
    let my = -50;
    let pointerInside = false;
    let rafId = 0;

    function loop(now) {
      P += (target - P) * (reduce ? 1 : 0.14);
      if (Math.abs(target - P) < 0.0001) P = target;
      if (P !== last || !reduce) {
        update(P, now);
        last = P;
      }
      dot.style.transform = "translate(" + mx + "px," + my + "px)";
      dot.style.opacity = pointerInside && P < 0.93 ? "1" : "0";
      rafId = requestAnimationFrame(loop);
    }

    const onMouseMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      const r = sec.getBoundingClientRect();
      pointerInside = r.top <= e.clientY && e.clientY <= r.bottom;
    };

    let rt = 0;
    const onResize = () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        measure();
        buildMosaic();
        scrollP();
      }, 150);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", scrollP, { passive: true });
    window.addEventListener("resize", onResize);

    let cancelled = false;
    function init() {
      if (cancelled) return;
      measure();
      buildMosaic();
      scrollP();
      P = target;
      rafId = requestAnimationFrame(loop);
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(init);
    } else {
      init();
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      clearTimeout(rt);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", scrollP);
      window.removeEventListener("resize", onResize);
      txt.innerHTML = "";
      M.innerHTML = "";
      SO.innerHTML = "";
    };
  }, []);

  return (
    <section
      className="dsh-root"
      ref={secRef}
      aria-label="We are a design studio creating websites with that cool effect"
    >
      <div className="dsh-stage" ref={stageRef}>
        <div className="dsh-cue" ref={cueRef} aria-hidden="true">
          C
        </div>
        <div className="dsh-txt" ref={txtRef} aria-hidden="true" />
        <div className="dsh-mosaic" ref={mosaicRef} aria-hidden="true" />
        <div className="dsh-solids" ref={solidsRef} aria-hidden="true" />
      </div>
      <div className="dsh-dot" ref={dotRef} aria-hidden="true" />

      <style>{`
.dsh-root {
  --bg: #000;
  --fg: #fff;
  --sel: #2f7bff;
  position: relative;
  height: 620vh;
  background: transparent;
  pointer-events: none;
  color: #fff;
  font-family: 'Inter Tight', 'Helvetica Neue', Arial, sans-serif;
}
.dsh-stage {
  position: sticky;
  top: 0;
  height: 100vh;
  height: 100svh;
  overflow: hidden;
  background: #000;
}

.dsh-txt {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
  font: 700 min(7.4vw, 6.2rem)/1.06 'Inter Tight', 'Helvetica Neue', Arial, sans-serif;
  letter-spacing: -0.045em;
}
.dsh-ln { white-space: nowrap; }
.dsh-w { display: inline-block; position: relative; margin-right: 0.24em; }
.dsh-w:last-child { margin-right: 0; }
.dsh-l { display: inline-block; position: relative; will-change: transform, opacity; opacity: 0; }
.dsh-l b { font-weight: inherit; position: relative; z-index: 1; opacity: 0; }
.dsh-l i { position: absolute; left: 0; top: 0; font-style: normal; color: #8d8d8d; opacity: 0; }

/* design: outline then fill */
.dsh-ol b { color: transparent; -webkit-text-stroke: 1.5px var(--sel); }
.dsh-sel {
  position: absolute;
  inset: -0.08em -0.12em -0.02em;
  border: 1px solid var(--sel);
  opacity: 0;
  pointer-events: none;
  letter-spacing: 0;
}
.dsh-sel s {
  position: absolute;
  width: 7px;
  height: 7px;
  background: #fff;
  border: 1px solid var(--sel);
}
.dsh-sel s:nth-child(1) { left: -4px; top: -4px; }
.dsh-sel s:nth-child(2) { right: -4px; top: -4px; }
.dsh-sel s:nth-child(3) { left: -4px; bottom: -4px; }
.dsh-sel s:nth-child(4) { right: -4px; bottom: -4px; }
.dsh-sel em {
  position: absolute;
  left: 50%;
  bottom: -32px;
  transform: translateX(-50%);
  font: 600 11px/1 system-ui, sans-serif;
  background: #1a6bff;
  color: #fff;
  padding: 4px 6px;
  border-radius: 3px;
  white-space: nowrap;
  font-style: normal;
}
.dsh-sel svg { position: absolute; right: -18px; bottom: -20px; width: 16px; height: 16px; }

/* studio: glass pill wipe */
.dsh-root .pill::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 999px;
  pointer-events: none;
  background: conic-gradient(from 200deg at 60% 50%, #0a0a0a, #2b6cff, #ffb347, #fff, #0a0a0a);
  opacity: var(--pill, 0);
}

/* websites: iridescent gradient */
.dsh-root .irid b {
  background: linear-gradient(100deg, #ff2fa0, #c8a5ff 22%, #efe6d4 42%, #5b8cff 62%, #d4ff5a 82%, #ff2fa0);
  background-size: var(--w, 300px) 100%;
  background-position: calc(var(--sh, 0px) - var(--ox, 0px)) 0;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* COOOL: 3D chrome */
.dsh-chrome { letter-spacing: -0.02em; }
.dsh-chrome::before {
  content: attr(data-t);
  position: absolute;
  left: 0;
  top: 0;
  z-index: 0;
  color: #8f7be0;
  text-shadow:
    1px 1px #8a77da, 2px 2px #8472d4, 3px 3px #7d6bcc, 4px 4px #7664c4,
    5px 5px #6f5dbc, 6px 6px #6756b3, 7px 7px #604fab, 8px 8px #5a49a3;
  opacity: 0;
}
.dsh-chrome.on::before { opacity: 1; }
.dsh-chrome b {
  background: linear-gradient(to top, #ff6a00 0%, #ff3d8b 24%, #fff 54%, #e4dbff 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.dsh-caret {
  position: absolute;
  width: 0.06em;
  height: 0.82em;
  background: var(--sel);
  opacity: 0;
  animation: dsh-bl 1s steps(2) infinite;
}
@keyframes dsh-bl { 50% { background: transparent; } }

.dsh-mosaic { position: absolute; inset: 0; z-index: 2; pointer-events: none; }
.dsh-mosaic div { position: absolute; transform: scale(0); will-change: transform; }
.dsh-solids { position: absolute; inset: 0; z-index: 3; pointer-events: none; perspective: 1100px; }
.dsh-solid {
  position: absolute;
  transform-style: preserve-3d;
  font: 900 20vh/0.9 'Inter Tight', Arial, sans-serif;
  opacity: 0;
  will-change: transform;
}
.dsh-solid .sz { visibility: hidden; display: block; }
.dsh-solid .ly { position: absolute; left: 0; top: 0; }
.dsh-solid .fr {
  background: linear-gradient(160deg, #fff 0%, #e7deff 45%, #b8a6f5 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.dsh-cue {
  position: absolute;
  left: 14vw;
  bottom: 22vh;
  z-index: 1;
  font: 900 clamp(2rem, 6vw, 4rem)/1 'Inter Tight', Arial, sans-serif;
  color: #777;
  filter: blur(7px);
  opacity: 0.55;
}
.dsh-dot {
  position: fixed;
  left: 0;
  top: 0;
  width: 8px;
  height: 8px;
  margin: -4px 0 0 -4px;
  border-radius: 50%;
  background: #fff;
  z-index: 40;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.15s ease;
}
@media (hover: none) { .dsh-dot { display: none; } }
@media (max-width: 640px) { .dsh-root { height: 420vh; } }
@media (prefers-reduced-motion: reduce) { .dsh-caret { animation: none; opacity: 1; } }
      `}</style>
    </section>
  );
}
