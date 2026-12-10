import { useEffect, useRef, useState } from "react";

function cubicBezierEase(x, x1, y1, x2, y2) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  let lo = 0;
  let hi = 1;
  let t = x;
  for (let i = 0; i < 14; i++) {
    t = (lo + hi) * 0.5;
    const u = 1 - t;
    const bx = 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t;
    if (bx < x) lo = t;
    else hi = t;
  }
  const u = 1 - t;
  return 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t;
}

export default function AnchorPreloader() {
  const [done, setDone] = useState(false);
  const loaderRef = useRef(null);
  const anchorRef = useRef(null);
  const waterRef = useRef(null);

  useEffect(() => {
    const loader = loaderRef.current;
    const anchor = anchorRef.current;
    const water = waterRef.current;
    if (!loader || !anchor || !water) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const restoreOverflow = () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };

    let raf = 0;
    let tReveal = 0;
    let cancelled = false;

    const setProgress = (p) => {
      water.style.transform = `translateY(${150 - p * 1.6}px)`;
    };

    const reveal = () => {
      if (cancelled) return;
      const r = anchor.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height * 0.6;
      const maxR = Math.hypot(
        Math.max(cx, window.innerWidth - cx),
        Math.max(cy, window.innerHeight - cy)
      ) + 4;
      const duration = reduce ? 50 : 1000;
      let revStart = null;

      const stepReveal = (t) => {
        if (cancelled) return;
        if (!revStart) revStart = t;
        const u = Math.min((t - revStart) / duration, 1);
        const eased = reduce ? u : cubicBezierEase(u, 0.7, 0, 0.2, 1);
        const radius = eased * maxR;
        if (radius > 0) {
          const inner = Math.max(0, radius - 0.75).toFixed(1);
          const outer = (radius + 0.75).toFixed(1);
          const mask = `radial-gradient(circle ${radius.toFixed(1)}px at ${cx.toFixed(1)}px ${cy.toFixed(1)}px, transparent ${inner}px, #000 ${outer}px)`;
          loader.style.webkitMaskImage = mask;
          loader.style.maskImage = mask;
        }
        if (u < 1) {
          raf = requestAnimationFrame(stepReveal);
        } else {
          restoreOverflow();
          setDone(true);
        }
      };

      raf = requestAnimationFrame(stepReveal);
    };

    setProgress(0);
    let start = null;
    const total = reduce ? 200 : 3800;

    const tick = (t) => {
      if (cancelled) return;
      if (!start) start = t;
      const x = Math.min((t - start) / total, 1);
      const p = 100 * (x < 0.5 ? 0.5 * Math.pow(2 * x, 0.7) : 1 - 0.5 * Math.pow(2 * (1 - x), 1.6));
      setProgress(p);
      if (x < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        tReveal = window.setTimeout(reveal, reduce ? 50 : 350);
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearTimeout(tReveal);
      restoreOverflow();
    };
  }, []);

  if (done) return null;

  return (
    <div className="ap-root">
      <div className="ap-loader" ref={loaderRef} role="progressbar" aria-label="Loading">
        <div className="ap-swing" ref={anchorRef}>
          <svg viewBox="0 0 120 140" aria-hidden="true">
            <defs>
              <mask id="ap-anchor-shape" maskUnits="userSpaceOnUse" x="-10" y="-10" width="140" height="160">
                <g className="ap-mask">
                  <circle className="ap-a" cx="60" cy="16" r="9" />
                  <path className="ap-a" d="M42 40H78" />
                  <path className="ap-a" d="M60 25V120" />
                  <path className="ap-a" d="M20 88C22 112 42 124 60 124C78 124 98 112 100 88" />
                  <path className="ap-a" d="M9 99L20 86L33 97M87 97L100 86L111 99" />
                </g>
              </mask>
            </defs>
            <g className="ap-outline">
              <circle className="ap-a" cx="60" cy="16" r="9" pathLength="1" />
              <path className="ap-a" d="M42 40H78" pathLength="1" />
              <path className="ap-a" d="M60 25V120" pathLength="1" />
              <path className="ap-a" d="M20 88C22 112 42 124 60 124C78 124 98 112 100 88" pathLength="1" />
              <path className="ap-a" d="M9 99L20 86L33 97M87 97L100 86L111 99" pathLength="1" />
            </g>
            <g mask="url(#ap-anchor-shape)">
              <g ref={waterRef} style={{ transform: "translateY(150px)" }}>
                <path
                  className="ap-wave"
                  fill="#000"
                  d="M-120 0Q-105 -8 -90 0T-60 0T-30 0T0 0T30 0T60 0T90 0T120 0T150 0T180 0V160H-120Z"
                />
              </g>
            </g>
          </svg>
        </div>
      </div>

      <style>{`
.ap-loader {
  position: fixed;
  inset: 0;
  z-index: 9998;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  cursor: default;
  padding-top: env(safe-area-inset-top, 0px);
  padding-bottom: env(safe-area-inset-bottom, 0px);
  will-change: mask-image, -webkit-mask-image;
}

.ap-swing {
  transform-origin: 50% 0;
  animation: ap-sway 2.6s ease-in-out infinite alternate;
}
@keyframes ap-sway {
  from { transform: rotate(-5deg); }
  to { transform: rotate(5deg); }
}
.ap-loader svg {
  width: min(40vw, 170px);
  height: auto;
  display: block;
  overflow: visible;
}

.ap-a {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 7;
}
.ap-outline .ap-a {
  stroke: #d9d9d9;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: ap-draw 1.3s ease forwards;
}
.ap-outline .ap-a:nth-child(2) { animation-delay: .12s; }
.ap-outline .ap-a:nth-child(3) { animation-delay: .24s; }
.ap-outline .ap-a:nth-child(4) { animation-delay: .4s; }
.ap-outline .ap-a:nth-child(5) { animation-delay: .7s; }
@keyframes ap-draw {
  to { stroke-dashoffset: 0; }
}
.ap-mask .ap-a {
  stroke: #fff;
}
.ap-wave {
  animation: ap-flow 1.6s linear infinite;
}
@keyframes ap-flow {
  to { transform: translateX(-120px); }
}

@media (prefers-reduced-motion: reduce) {
  .ap-swing, .ap-wave {
    animation: none;
  }
  .ap-outline .ap-a {
    animation-duration: .01s;
    animation-delay: 0s !important;
  }
}
      `}</style>
    </div>
  );
}
