import { useEffect, useRef, useState } from "react";

const PEOPLE = [
  {
    name: "Neeraj Kumhar",
    role: "Founder",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80&auto=format&fit=crop&face",
    id: "001",
  },
  {
    name: "Sunil Sharma",
    role: "CEO",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80&auto=format&fit=crop&face",
    id: "002",
  },
];

function IdCard({ person, index, active, onActivate }) {
  const [attached, setAttached] = useState(true);
  const [dropping, setDropping] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0, r: 0 });
  const wrapRef = useRef(null);

  const handleCardClick = (e) => {
    e.stopPropagation();
    if (!attached) return;
    setDropping(true);
    // detach after the drop animation kicks off
    setTimeout(() => {
      setAttached(false);
      setDropping(false);
    }, 220);
  };

  const handleAttach = (e) => {
    e.stopPropagation();
    setAttached(true);
  };

  const handleMove = (e) => {
    const el = wrapRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: -py * 6, y: px * 8, r: px * 4 });
  };
  const handleLeave = () => setTilt({ x: 0, y: 0, r: 0 });

  const swayDelay = index * 0.35;
  const baseRot = index === 0 ? -2.5 : 2.5;

  return (
    <div
      className="lanyard-col"
      onMouseEnter={onActivate}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div
        ref={wrapRef}
        className={`lanyard-wrap ${active ? "is-active" : ""}`}
        style={{
          transform: `rotate(${baseRot + tilt.r}deg)`,
          transition: "transform 0.35s ease-out",
          transformOrigin: "50% 0%",
          animation: `lanyard-sway ${4.8 + index * 0.4}s ease-in-out ${swayDelay}s infinite`,
        }}
      >
        {/* strap */}
        <div className="lanyard-strap" aria-hidden="true">
          <span className="lanyard-strap-text">VISUARK</span>
        </div>

        {/* clip */}
        <button
          type="button"
          className="lanyard-clip"
          onClick={handleAttach}
          aria-label={attached ? "ID clip" : "Reattach ID card"}
          title={attached ? "" : "Click to reattach"}
        >
          <span className="lanyard-clip-inner" />
        </button>

        {/* connector / hook */}
        <div className={`lanyard-hook ${attached ? "hook-on" : "hook-off"}`} aria-hidden="true">
          <span className="lanyard-hook-ring" />
        </div>

        {/* card */}
        <div
          className={`idcard ${attached ? "idcard-attached" : "idcard-detached"} ${dropping ? "idcard-dropping" : ""}`}
          onClick={handleCardClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); handleCardClick(e); } }}
          aria-label={`${person.name} ID card. ${attached ? "Click to detach" : "Detached"}`}
          style={{
            transform: attached
              ? `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
              : undefined,
          }}
        >
          <div className="idcard-slot" aria-hidden="true" />
          <div className="idcard-photo">
            <img src={person.image} alt={person.name} loading="lazy" />
          </div>
          <div className="idcard-body">
            <p className="idcard-name">{person.name}</p>
            <p className="idcard-role">{person.role}</p>
            <div className="idcard-meta">
              <span className="idcard-company">Visuark</span>
              <span className="idcard-no">ID {person.id}</span>
            </div>
          </div>
        </div>

        {!attached && (
          <p className="lanyard-hint">Click clip to reattach</p>
        )}
      </div>
    </div>
  );
}

export default function TeamLanyard() {
  const [active, setActive] = useState(0);

  return (
    <div className="team-lanyard">
      <div className="team-lanyard-grid">
        {PEOPLE.map((p, i) => (
          <IdCard
            key={p.id}
            person={p}
            index={i}
            active={active === i}
            onActivate={() => setActive(i)}
          />
        ))}
      </div>
      <p className="team-lanyard-note">Click a card to detach it from the strip.</p>

      <style>{`
        .team-lanyard {
          width: 100%;
          padding: 10px 0 0;
        }
        .team-lanyard-grid {
          display: flex;
          justify-content: center;
          align-items: flex-start;
          gap: clamp(28px, 6vw, 90px);
          flex-wrap: wrap;
          min-height: 560px;
        }
        .lanyard-col {
          width: 270px;
          display: flex;
          justify-content: center;
        }
        .lanyard-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 270px;
          position: relative;
          will-change: transform;
        }
        @keyframes lanyard-sway {
          0%, 100% { rotate: 0deg; }
          20% { rotate: 1.2deg; }
          50% { rotate: -0.8deg; }
          75% { rotate: 1deg; }
        }
        .lanyard-strap {
          width: 28px;
          height: 150px;
          background: linear-gradient(180deg, #cfd3d8 0%, #e7e9ec 35%, #c2c7cd 100%);
          border-radius: 3px 3px 0 0;
          position: relative;
          box-shadow: inset 0 0 0 1px rgba(0,0,0,0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .lanyard-strap::before {
          content: "";
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            180deg,
            rgba(0,0,0,0.035) 0px,
            rgba(0,0,0,0.035) 2px,
            transparent 2px,
            transparent 10px
          );
        }
        .lanyard-strap-text {
          position: relative;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.32em;
          color: #415463;
          writing-mode: vertical-rl;
          transform: rotate(180deg);
          user-select: none;
        }
        .lanyard-clip {
          width: 40px;
          height: 26px;
          background: linear-gradient(180deg, #d9dce1, #9ea5ae);
          border: none;
          border-radius: 5px 5px 7px 7px;
          margin-top: -2px;
          position: relative;
          z-index: 3;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.7);
          padding: 0;
        }
        .lanyard-clip-inner {
          display: block;
          width: 16px;
          height: 6px;
          background: #7f8791;
          border-radius: 2px;
          margin: 10px auto 0;
          box-shadow: inset 0 1px 2px rgba(0,0,0,0.35);
        }
        .lanyard-hook {
          height: 22px;
          width: 2px;
          background: #9aa3ad;
          position: relative;
          margin-top: -1px;
          z-index: 2;
          transition: all 0.35s ease;
          transform-origin: top center;
        }
        .lanyard-hook-ring {
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          width: 16px;
          height: 16px;
          border: 2px solid #a6aeb7;
          border-radius: 50%;
          background: transparent;
          box-shadow: 0 1px 2px rgba(0,0,0,0.2);
        }
        .hook-off {
          opacity: 0.6;
          transform: scaleY(0.7);
        }
        .hook-off .lanyard-hook-ring {
          border-color: #8a939d;
        }

        .idcard {
          width: 250px;
          background: #f7f7f5;
          border-radius: 16px;
          margin-top: 10px;
          padding: 16px 16px 18px;
          box-shadow: 0 18px 35px rgba(0,0,0,0.28), 0 2px 4px rgba(0,0,0,0.12);
          cursor: pointer;
          position: relative;
          transform-origin: 50% -30px;
          transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.35s ease, opacity 0.25s ease;
          border: 1px solid rgba(0,0,0,0.08);
        }
        .idcard:hover {
          box-shadow: 0 26px 45px rgba(0,0,0,0.32), 0 3px 6px rgba(0,0,0,0.14);
        }
        .idcard-attached {
          animation: card-hang 4.8s ease-in-out infinite;
        }
        @keyframes card-hang {
          0%, 100% { transform: perspective(900px) rotateZ(0deg) rotateY(0deg); }
          20% { transform: perspective(900px) rotateZ(-0.8deg) rotateY(-1.5deg); }
          50% { transform: perspective(900px) rotateZ(0.7deg) rotateY(1.2deg); }
          75% { transform: perspective(900px) rotateZ(-0.4deg) rotateY(-0.8deg); }
        }
        .idcard-dropping {
          transform: translateY(28px) rotate(8deg) scale(0.98) !important;
          opacity: 0.7;
          transition: transform 0.22s ease-in, opacity 0.22s ease-in;
        }
        .idcard-detached {
          transform: translateY(140px) rotate(-10deg) scale(0.96) !important;
          opacity: 0;
          pointer-events: none;
          transition: transform 0.45s cubic-bezier(0.4, 0.8, 0.5, 1), opacity 0.35s ease;
        }

        .idcard-slot {
          width: 52px;
          height: 8px;
          background: #dfe3e7;
          border-radius: 6px;
          margin: 0 auto 14px;
          box-shadow: inset 0 2px 4px rgba(0,0,0,0.25);
        }
        .idcard-photo {
          width: 100%;
          aspect-ratio: 4 / 4.6;
          overflow: hidden;
          border-radius: 6px;
          background: #d9dde1;
        }
        .idcard-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 20%;
          display: block;
          filter: saturate(0.75) contrast(1.02) brightness(0.98);
        }
        .idcard-body {
          padding-top: 16px;
          color: #18222b;
        }
        .idcard-name {
          font-size: 22px;
          line-height: 1.15;
          font-weight: 600;
          letter-spacing: -0.01em;
          color: #18222b;
          margin: 0;
          font-family: "DM Sans", system-ui, -apple-system, sans-serif;
        }
        .idcard-role {
          margin: 7px 0 0;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #5a6a76;
        }
        .idcard-meta {
          margin-top: 18px;
          padding-top: 12px;
          border-top: 1px solid rgba(0,0,0,0.1);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          font-size: 11px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #6b7781;
          font-weight: 600;
        }
        .idcard-company {
          color: #23729A;
        }
        .lanyard-hint {
          margin-top: 14px;
          font-size: 11px;
          color: rgba(207, 230, 242, 0.55);
          letter-spacing: 0.04em;
          text-align: center;
        }
        .team-lanyard-note {
          margin-top: 10px;
          text-align: center;
          font-size: 12px;
          color: rgba(207, 230, 242, 0.45);
          letter-spacing: 0.02em;
        }
        @media (max-width: 640px) {
          .team-lanyard-grid { min-height: 0; gap: 20px; }
          .lanyard-col, .lanyard-wrap { width: 240px; }
          .idcard { width: 230px; }
          .lanyard-strap { height: 120px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .lanyard-wrap, .idcard, .idcard-attached { animation: none !important; transition: none !important; }
        }
      `}</style>
    </div>
  );
}
