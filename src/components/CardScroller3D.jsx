import { useEffect, useRef } from "react";

const ITEMS = [
  {
    category: "Brand Films",
    title: "Project one",
    desc: "Short one-line description goes here.",
    img: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1400&q=80&auto=format&fit=crop",
    alt: "Camera on set"
  },
  {
    category: "Web Experiences",
    title: "Project two",
    desc: "Short one-line description goes here.",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&q=80&auto=format&fit=crop",
    alt: "Laptop and workspace"
  },
  {
    category: "Social Content",
    title: "Project three",
    desc: "Short one-line description goes here.",
    img: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=1400&q=80&auto=format&fit=crop",
    alt: "Social media content creation"
  },
  {
    category: "Design",
    title: "Project four",
    desc: "Short one-line description goes here.",
    img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1400&q=80&auto=format&fit=crop",
    alt: "Brand design materials"
  },
  {
    category: "Campaigns",
    title: "Project five",
    desc: "Short one-line description goes here.",
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1400&q=80&auto=format&fit=crop",
    alt: "Creative team collaboration"
  }
];

export default function CardScroller3D() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    var BEND=.2;     // how much cards widen at the screen edges (0 = flat)
    var DEAD=.3;     // middle part of the screen that stays flat (0-1)
    var STRIP=3;     // strip height in px, smaller = smoother curve
    var RADIUS=18;   // card corner radius
    var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function placeholder(img){
      var p=img.dataset.ph.split(','),t=p[2]||'';
      var svg='<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="800" viewBox="0 0 1280 800"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+p[0]+'"/><stop offset="1" stop-color="'+p[1]+'"/></linearGradient></defs><rect width="1280" height="800" fill="url(#g)"/><circle cx="930" cy="250" r="190" fill="#fff" opacity=".14"/><rect x="120" y="470" width="520" height="240" rx="30" fill="#fff" opacity=".12"/><text x="640" y="420" font-family="sans-serif" font-size="56" fill="#fff" fill-opacity=".9" text-anchor="middle">'+t+'</text></svg>';
      img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
    }

    var cards=[].slice.call(root.querySelectorAll('.cs-card')).map(function(el){
      var src=el.querySelector('img,video'),cv=el.querySelector('canvas');
      if(src&&src.dataset.ph)placeholder(src);
      return {el:el,src:src,cv:cv,ctx:cv.getContext('2d'),cap:el.parentNode.querySelector('.cs-cap'),key:''};
    });

    function ready(s){
      if(!s)return false;
      return s.tagName==='VIDEO'?s.readyState>=2:(s.complete&&s.naturalWidth>0);
    }
    function dims(s){return s.tagName==='VIDEO'?[s.videoWidth,s.videoHeight]:[s.naturalWidth,s.naturalHeight]}

    function draw(c,vh,bend){
      var r=c.el.getBoundingClientRect(),W=r.width,H=r.height;
      var off=r.bottom<-60||r.top>vh+60;

      // caption follows the same curve, scaled and softly blurred near the edges
      if(c.cap&&!off){
        var cn=(r.top+H/2-vh/2)/(vh/2),ce=Math.max(0,Math.abs(cn)-DEAD)/(1-DEAD);
        c.cap.style.transform=reduce?'none':'scale('+(1+bend*ce*ce).toFixed(3)+')';
        c.cap.style.filter=reduce||ce<.05?'none':'blur('+(ce*2.2).toFixed(2)+'px)';
        c.cap.style.opacity=Math.max(0,Math.min(1,1-ce*1.2)).toFixed(2);
      }
      if(off||!ready(c.src))return;

      var isVideo=c.src.tagName==='VIDEO';
      var key=r.top.toFixed(1)+'|'+W.toFixed(0)+'|'+vh;
      if(!isVideo&&key===c.key)return;
      c.key=key;

      var pad=Math.ceil(W*(bend/2+.02)),dpr=Math.min(window.devicePixelRatio||1,2);
      var cw=W+pad*2,pw=Math.round(cw*dpr),ph=Math.round(H*dpr);
      if(c.cv.width!==pw||c.cv.height!==ph){
        c.cv.width=pw;c.cv.height=ph;
        c.cv.style.width=cw+'px';c.cv.style.height=H+'px';c.cv.style.left=(-pad)+'px';
      }
      var ctx=c.ctx;
      ctx.setTransform(dpr,0,0,dpr,0,0);
      ctx.clearRect(0,0,cw,H);
      ctx.imageSmoothingQuality='high';

      var d=dims(c.src),iw=d[0],ih=d[1],ar=W/H,sx,sy,sw,sh;
      if(iw/ih>ar){sh=ih;sw=ih*ar;sx=(iw-sw)/2;sy=0}else{sw=iw;sh=iw/ar;sx=0;sy=(ih-sh)/2}

      var n=Math.ceil(H/STRIP),R=RADIUS;
      for(var i=0;i<n;i++){
        var y0=i*STRIP,h=Math.min(STRIP,H-y0),ym=y0+h/2,inset=0,q;
        if(ym<R){q=R-ym;inset=R-Math.sqrt(R*R-q*q)}
        else if(ym>H-R){q=ym-(H-R);inset=R-Math.sqrt(R*R-q*q)}
        var yn=(r.top+ym-vh/2)/(vh/2);
        var e=Math.max(0,Math.abs(yn)-DEAD)/(1-DEAD);
        var k=1+bend*e*e;
        var rw=W-2*inset,dw=rw*k;
        ctx.drawImage(c.src,sx+inset/W*sw,sy+y0/H*sh,rw/W*sw,h/H*sh,pad+W/2-dw/2,y0,dw,h+.6);
      }
    }

    var raf = 0;
    function frame(){
      var vh=window.innerHeight,bend=reduce?0:(window.innerWidth<820?BEND*.6:BEND);
      for(var i=0;i<cards.length;i++)draw(cards[i],vh,bend);
      raf = requestAnimationFrame(frame);
    }
    frame();

    var pill=root.querySelector('.cs-pill');
    function onMove(e){
      pill.style.transform='translate('+(e.clientX+14)+'px,'+(e.clientY+14)+'px)';
      pill.classList.toggle('on',!!e.target.closest('.cs-card'));
    }
    function onLeave(){pill.classList.remove('on')}
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);

    return function(){
      cancelAnimationFrame(raf);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <section className="cs-root" ref={rootRef} aria-label="3D card scroller">
      <main className="cs-list">
        {ITEMS.map((item, i) => (
          <section className="cs-item" key={i}>
            <div className="cs-card" data-link="#">
              <canvas></canvas>
              <img src={item.img} alt={item.alt} crossOrigin="anonymous" loading="lazy" />
            </div>
            <div className="cs-cap">
              <small>{item.category}</small>
              <h2>{item.title}</h2>
              <p>{item.desc}</p>
            </div>
          </section>
        ))}
      </main>
      <div className="cs-pill">View project</div>

      <style>{`
.cs-root{
  --bg:#ffffff; --ink:#111214; --muted:#8a8d93; --pill:#111214; --pill-ink:#fff;
  background:var(--bg);color:var(--ink);font-family:"Inter","DM Sans",system-ui,-apple-system,"Segoe UI",sans-serif;overflow-x:hidden; position:relative;
}
@media (prefers-color-scheme:dark){.cs-root{--bg:#0e0f11;--ink:#f1f2f4;--muted:#80838a;--pill:#f1f2f4;--pill-ink:#111214}}
.cs-list{max-width:1360px;margin:0 auto;padding:0 20px}
.cs-item{min-height:68vh;display:flex;align-items:center;justify-content:center;gap:56px;padding:18px 0}
.cs-card{position:relative;flex:0 1 860px;aspect-ratio:16/10;cursor:pointer}
.cs-card canvas{position:absolute;top:0;left:0;pointer-events:none}
/* source media is drawn onto the canvas; keep the element itself invisible */
.cs-card>img,.cs-card>video{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}
.cs-cap{flex:0 0 190px;transform-origin:left center;will-change:transform,opacity,filter}
.cs-cap small{display:block;color:var(--muted);font-size:12px;margin-bottom:8px}
.cs-cap h2{margin:0 0 6px;font-size:22px;font-weight:600;letter-spacing:-.01em}
.cs-cap p{margin:0;color:var(--muted);font-size:14px;line-height:1.45}
.cs-pill{position:fixed;left:0;top:0;z-index:10;pointer-events:none;background:var(--pill);color:var(--pill-ink);
  font-size:12px;padding:5px 11px;border-radius:99px;opacity:0;transition:opacity .15s;white-space:nowrap}
.cs-pill.on{opacity:1}
@media (max-width:820px){
  .cs-item{flex-direction:column;gap:16px;min-height:56vh;justify-content:center;padding:10px 0}
  .cs-card{flex:none;width:100%}
  .cs-cap{flex:none;width:100%}
  .cs-pill{display:none}
}
      `}</style>
    </section>
  );
}
