import { useEffect, useRef } from "react";

const BADGES = [
  { src: "/logos/monster-detailing-logo.png", alt: "Monster Detailing", note: "Great work" },
  { src: "/logos/rajbaan-logo.png", alt: "Rajbaan", note: "Loved the visuals" },
  { src: "/logos/chitrasparsh-logo.png", alt: "Chitrasparsh", note: "Creative and fast" },
  { src: "/logos/vr-aqua-logo.png", alt: "VR Aqua", note: "Very professional" },
  { src: "/logos/satlaa-logo.png", alt: "Satlaa", note: "Highly recommended" },
];

export default function ClientSay() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    var st = root.querySelector(".cs-stage");
    var hb = root.querySelector("#cs-hb");
    var badges = [].slice.call(st.querySelectorAll(".cs-badge"));
    var N = badges.length;
    var flyers = [].slice.call(st.querySelectorAll(".cs-fly"));
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var T = 15, A0 = 178, A1 = 2, RAD = Math.PI / 180; // T = seconds for one badge to cross the arc
    var COL = [["#34c759", "#0b0b0b", 0], ["#0a84ff", "#fff", 0], ["#7a2cff", "#fff", 1]]; // colour, text colour, pill shape?
    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

    // notes for badges
    badges.forEach(function (b) {
      var n = b.dataset.note;
      if (n) { var el = document.createElement("div"); el.className = "cs-note"; el.textContent = n; b.appendChild(el); b._note = el; }
    });

    var W, H, cx, cy, R, k, sz, hx, hy;
    function layout() {
      W = st.clientWidth; H = st.clientHeight;
      k = clamp(W / 1150, .78, 1); sz = 72 * k;
      st.style.setProperty("--k", k);
      cx = W / 2; cy = H * .82;
      R = W < 700 ? W * .28 : Math.min(W * .2, cy - sz * 0.5);
      var s = st.getBoundingClientRect(), h = hb.getBoundingClientRect();
      hx = h.left - s.left + h.width / 2; hy = h.top - s.top + h.height / 2;
    }
    layout();
    window.addEventListener("resize", layout);
    var fontsReady = null;
    if (document.fonts && document.fonts.ready) fontsReady = document.fonts.ready.then(layout);

    function setBub(el, c) {
      el.style.setProperty("--c", c[0]); el.style.color = c[1]; el.classList.toggle("pill", !!c[2]);
    }
    function bez(p0, c, p2, q) { var a = 1 - q; return a * a * p0 + 2 * a * q * c + q * q * p2; }

    var raf = 0;
    function frame(ms) {
      var t = reduce ? 6 : ms / 1000;
      badges.forEach(function (b, i) {
        var u = (t / T + i / N) % 1, a = (A0 - u * (A0 - A1)) * RAD;
        var x = cx + R * Math.cos(a), y = cy - R * Math.sin(a);
        var op = clamp(Math.min(u / .14, (1 - u) / .14), 0, 1), sc = .8 + .2 * op;
        b.style.transform = "translate(" + (x - sz / 2).toFixed(1) + "px," + (y - sz / 2).toFixed(1) + "px) scale(" + sc.toFixed(3) + ")";
        b.style.opacity = op.toFixed(2);
        if (b._note) b._note.style.opacity = clamp((1 - Math.abs(u - .36) / .2) * 2.5, 0, 1).toFixed(2);
      });

      // heading bubble cycles colour and shape
      setBub(hb, COL[Math.floor(t / 2.4) % 3]);

      // small "say" bubbles tumbling between the heading and the arc
      flyers.forEach(function (f, i) {
        var P = 6, o = i * 3, q = ((t + o) / P) % 1, cyc = Math.floor((t + o) / P);
        setBub(f, COL[(cyc + i + 1) % 3]);
        var x, y, rot;
        if (i === 0) {   // heading -> upper left of arc
          var ex = cx + R * Math.cos(125 * RAD), ey = cy - R * Math.sin(125 * RAD);
          x = bez(hx, cx + R * .1, ex, q); y = bez(hy, cy - R * 1.05, ey, q); rot = -30 * q;
        } else {       // upper right of arc -> heading
          var sx = cx + R * Math.cos(45 * RAD), sy = cy - R * Math.sin(45 * RAD);
          x = bez(sx, cx + R * .95, hx, q); y = bez(sy, cy - R * .1, hy, q); rot = 180 + 170 * q;
        }
        var op = clamp(Math.min(q * 6, (1 - q) * 5), 0, 1);
        var fw = 60 * k, fh = 42 * k;
        f.style.transform = "translate(" + (x - fw / 2).toFixed(1) + "px," + (y - fh / 2).toFixed(1) + "px) rotate(" + rot.toFixed(1) + "deg)";
        f.style.opacity = op.toFixed(2);
      });
      if (!reduce) raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    return function () {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", layout);
      // remove notes we appended
      badges.forEach(function (b) { if (b._note && b._note.parentNode) b._note.parentNode.removeChild(b._note); });
    };
  }, []);

  return (
    <section className="csay-root" ref={rootRef} aria-label="What our clients say">
      <div className="cs-stage" id="cs-stage">
        {BADGES.map((b, i) => (
          <div className="cs-badge" key={i} data-note={b.note || undefined}>
            <div className="cs-disc">
              <img src={b.src} alt={b.alt} loading="lazy" />
            </div>
          </div>
        ))}

        <div className="cs-bub cs-fly">say</div>
        <div className="cs-bub cs-fly">say</div>

        <div className="cs-head"><span>What our clients</span><span className="cs-bub" id="cs-hb">say</span></div>
      </div>

      <style>{`
.csay-root{
  --bg:#ffffff;--ink:#111214;--pill:#e9e9eb;--pill-ink:#111214;--ring:rgba(0,0,0,.07);
  background:#ffffff;color:var(--ink);font-family:"Inter","DM Sans",system-ui,-apple-system,"Segoe UI",sans-serif;overflow:hidden;
  width:100%; margin:0; padding:28px 0;
}
@media (min-width:640px){.csay-root{padding:80px 0}}
.cs-stage{--k:1;position:relative;width:100%;height:60vh;min-height:430px;overflow:hidden}
@media (max-width:640px){.cs-stage{height:auto;aspect-ratio:1/0.72;min-height:250px;max-height:320px}}

/* heading */
.cs-head{position:absolute;left:50%;top:82%;transform:translate(-50%,-50%);display:flex;align-items:center;gap:calc(10px*var(--k));
  font-size:calc(32px*var(--k));letter-spacing:-.02em;white-space:nowrap}

/* chat bubble (heading + flyers) */
.cs-bub{--c:#34c759;--c2:#34c759;--t:#0b0b0b;position:relative;display:inline-flex;align-items:center;justify-content:center;
  width:calc(78px*var(--k));height:calc(54px*var(--k));border-radius:calc(21px*var(--k));
  background-color:var(--c);color:var(--t);font-size:calc(24px*var(--k));letter-spacing:-.01em;
  box-shadow:inset 0 calc(-8px*var(--k)) calc(12px*var(--k)) rgba(255,255,255,.14);
  transition:background-color .45s,border-radius .45s,color .45s}
.cs-bub::after{content:"";position:absolute;right:calc(-6px*var(--k));bottom:0;width:calc(18px*var(--k));height:calc(16px*var(--k));
  background:var(--c);clip-path:polygon(0 0,0 100%,60% 100%,100% 88%,58% 55%,42% 0);transition:background-color .45s,opacity .45s}
.cs-bub.pill{border-radius:calc(27px*var(--k))}
.cs-bub.pill::after{opacity:0}
.cs-fly{position:absolute;left:0;top:0;width:calc(60px*var(--k));height:calc(42px*var(--k));font-size:calc(19px*var(--k));
  border-radius:calc(17px*var(--k));transition:none;will-change:transform,opacity;opacity:0}

/* image badges */
.cs-badge{position:absolute;left:0;top:0;width:calc(72px*var(--k));height:calc(72px*var(--k));will-change:transform,opacity}
.cs-disc{width:100%;height:100%;border-radius:50%;overflow:hidden;background:#fff;box-shadow:0 14px 30px rgba(17,18,20,.16), 0 4px 10px rgba(17,18,20,.08), 0 0 0 1px rgba(17,18,20,.04);display:flex;align-items:center;justify-content:center;padding:calc(8px*var(--k))}
.cs-disc img{width:100%;height:100%;object-fit:contain;display:block}
.cs-note{position:absolute;left:62%;bottom:88%;white-space:nowrap;background:var(--pill);color:var(--pill-ink);
  font-size:calc(13px*var(--k));padding:calc(8px*var(--k)) calc(14px*var(--k));border-radius:calc(14px*var(--k));opacity:0;pointer-events:none}
      `}</style>
    </section>
  );
}
