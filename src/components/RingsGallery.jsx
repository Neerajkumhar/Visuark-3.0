import { useEffect, useRef } from "react";
import * as THREE from "three";

const PROJECTS = [
  ["Aurora Labs", "Branding"],
  ["Monolith", "Web Design"],
  ["Helix Foods", "Packaging"],
  ["Nimbus", "Motion"],
  ["Paper Moon", "Editorial"],
  ["Voltage", "Identity"],
  ["Terra", "Branding"],
  ["Kite & Co", "Packaging"],
  ["Orbit", "Web Design"],
  ["Mosaic", "Editorial"],
  ["Solstice", "Identity"],
  ["Pixel Pine", "Motion"],
  ["Lumen", "Branding"],
  ["Atlas", "Web Design"],
  ["Fable", "Editorial"],
  ["Quartz", "Packaging"],
  ["Ember", "Identity"],
  ["Drift", "Motion"],
  ["Opal", "Branding"],
  ["Zenith", "Web Design"],
].map(([title, cat]) => ({ title, cat, img: "" }));

const RINGS = 10; // how many rings along the tunnel
const PER = 9; // cards per ring
const DZ = 7.5; // distance between rings
const Z0 = -9; // z of the first ring

const ASP = [0.75, 0.8, 1.3, 0.72, 1, 0.75, 1.25, 0.85];
const PAL = [
  ["#ff4a24", "#6b0d00", "#ffd0c2", "#111"],
  ["#f7c52a", "#1634ff", "#fff", "#111"],
  ["#f3efe6", "#d9d2c2", "#e8452c", "#1a1a1a"],
  ["#101010", "#2a2a2a", "#c6ff3d", "#fff"],
  ["#2a43ff", "#0b1366", "#ffe0cf", "#ff6a3d"],
  ["#ff9ec7", "#3a1470", "#fff", "#ffe14a"],
  ["#d8d3c6", "#8d8878", "#222", "#fff"],
  ["#e8452c", "#f6e3c4", "#111", "#fff"],
];

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const easeIO = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeO = (t) => 1 - Math.pow(1 - t, 3);

function mulberry(seed) {
  let a = seed | 0;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function RingsGallery() {
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const gridRef = useRef(null);
  const canvasRef = useRef(null);
  const segRef = useRef(null);
  const rollRef = useRef(null);
  const dotRef = useRef(null);
  const tipRef = useRef(null);
  const pillRef = useRef(null);
  const pillTRef = useRef(null);
  const pillCRef = useRef(null);
  const projRef = useRef(null);
  const pIdxRef = useRef(null);
  const pTitleRef = useRef(null);
  const pCatRef = useRef(null);
  const pViewRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const gridEl = gridRef.current;
    const canvas = canvasRef.current;
    const seg = segRef.current;
    const roll = rollRef.current;
    const dot = dotRef.current;
    const tip = tipRef.current;
    const pill = pillRef.current;
    const pillT = pillTRef.current;
    const pillC = pillCRef.current;
    const proj = projRef.current;
    const pIdx = pIdxRef.current;
    const pTitle = pTitleRef.current;
    const pCat = pCatRef.current;
    const pView = pViewRef.current;
    const closeBtn = closeRef.current;

    if (
      !root ||
      !stage ||
      !gridEl ||
      !canvas ||
      !seg ||
      !roll ||
      !dot ||
      !tip ||
      !pill ||
      !pillT ||
      !pillC ||
      !proj ||
      !pIdx ||
      !pTitle ||
      !pCat ||
      !pView ||
      !closeBtn
    ) {
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    /* ---------- Renderer / scene / camera ---------- */
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x000000, 24, 62);
    const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 120);
    scene.add(camera);
    const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    /* ---------- Placeholder cards (canvas textures) ---------- */
    const cardCanvas = [];
    const cardTex = [];
    const cardAspect = [];
    const cardMats = [];

    function makeCard(i) {
      const asp = ASP[i % ASP.length];
      const W = 512;
      const H = Math.round(W / asp);
      const c = document.createElement("canvas");
      c.width = W;
      c.height = H;
      const x = c.getContext("2d");
      const r = mulberry(100 + i * 13);
      const pal = PAL[i % PAL.length];
      const g = x.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, pal[0]);
      g.addColorStop(1, pal[1]);
      x.fillStyle = g;
      x.fillRect(0, 0, W, H);
      for (let s = 0; s < 4; s++) {
        x.globalAlpha = 0.55 + r() * 0.4;
        x.fillStyle = pal[2 + (s % 2)];
        const k = r();
        if (k < 0.5) {
          x.beginPath();
          x.arc(r() * W, r() * H, 40 + r() * 150, 0, 6.283);
          x.fill();
        } else if (k < 0.8) {
          x.fillRect(r() * W * 0.8, r() * H * 0.8, 60 + r() * 220, 20 + r() * 120);
        } else {
          x.lineWidth = 10 + r() * 22;
          x.strokeStyle = pal[2 + (s % 2)];
          x.beginPath();
          x.arc(r() * W, r() * H, 60 + r() * 120, 0, 6.283);
          x.stroke();
        }
      }
      x.globalAlpha = 1;
      const light = pal[0] === "#f3efe6" || pal[0] === "#d8d3c6" || pal[0] === "#f7c52a";
      x.fillStyle = light ? "#111" : "#fff";
      x.font = "700 " + Math.round(H * 0.26) + "px 'Space Grotesk', Arial, sans-serif";
      x.textBaseline = "alphabetic";
      x.fillText(String(i + 1).padStart(2, "0"), 28, H - 56);
      x.font = "700 20px 'Space Grotesk', Arial, sans-serif";
      x.fillText("IMAGE " + String(i + 1).padStart(2, "0"), 30, 44);
      x.globalAlpha = 0.65;
      x.font = "400 17px 'Space Grotesk', Arial, sans-serif";
      x.fillText("Replace with your image", 30, H - 26);
      x.globalAlpha = 1;
      return c;
    }

    PROJECTS.forEach((p, i) => {
      const c = makeCard(i);
      cardCanvas[i] = c;
      cardAspect[i] = c.width / c.height;
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = aniso;
      cardTex[i] = tex;
      if (p.img) {
        const im = new Image();
        im.crossOrigin = "anonymous";
        im.onload = () => {
          const x = c.getContext("2d");
          const s = Math.max(c.width / im.width, c.height / im.height);
          const w = im.width * s;
          const h = im.height * s;
          x.drawImage(im, (c.width - w) / 2, (c.height - h) / 2, w, h);
          tex.needsUpdate = true;
        };
        im.src = p.img;
      }
    });

    /* ---------- Curved card geometry ---------- */
    const geoCache = {};
    function cardGeo(projIdx, s) {
      const asp = cardAspect[projIdx];
      const base = 3.2;
      let w;
      let h;
      if (asp >= 1) {
        w = base * 1.18;
        h = w / asp;
      } else {
        h = base * 1.22;
        w = h * asp;
      }
      w *= s;
      h *= s;
      const key = w.toFixed(2) + "x" + h.toFixed(2);
      if (geoCache[key]) return geoCache[key];
      const g = new THREE.PlaneGeometry(w, h, 16, 1);
      const pos = g.attributes.position;
      const hw = w / 2;
      const bend = w * 0.17;
      for (let i = 0; i < pos.count; i++) {
        const u = pos.getX(i) / hw;
        pos.setZ(i, bend * u * u);
      }
      pos.needsUpdate = true;
      geoCache[key] = g;
      return g;
    }

    /* ---------- Build cards + both layouts ---------- */
    const N = RINGS * PER;
    const rnd = mulberry(7);
    const cards = [];
    const group = new THREE.Group();
    scene.add(group);
    const SPAN = (RINGS - 1) * DZ;

    for (let i = 0; i < N; i++) {
      const r = Math.floor(i / PER);
      const m = i % PER;
      const projIdx = (i * 7) % PROJECTS.length;
      const hero = rnd() < 0.11;
      const sc = hero ? 1.25 + rnd() * 0.35 : 0.78 + rnd() * 0.5;
      const ph = (m / PER) * Math.PI * 2 + r * 0.42 + (rnd() - 0.5) * 0.35;
      const rad = hero ? 3.3 + rnd() * 1.2 : 6.0 + rnd() * 3.0;
      const ringPos = new THREE.Vector3(
        Math.cos(ph) * rad * 1.45,
        Math.sin(ph) * rad * 0.86,
        Z0 - r * DZ + (rnd() - 0.5) * 1.8
      );
      const ph2 = i * 0.74;
      const rad2 = hero ? 3.6 : 6.6 + Math.sin(i * 0.9) * 1.5 + rnd();
      const spiralPos = new THREE.Vector3(
        Math.cos(ph2) * rad2 * 1.45,
        Math.sin(ph2) * rad2 * 0.86,
        Z0 - (i / (N - 1)) * SPAN
      );
      const mat = new THREE.MeshBasicMaterial({
        map: cardTex[projIdx],
        side: THREE.DoubleSide,
        color: 0xd6d6d6,
        fog: true,
      });
      cardMats.push(mat);
      const mesh = new THREE.Mesh(cardGeo(projIdx, sc), mat);
      mesh.userData = {
        proj: projIdx,
        sc,
        ringPos,
        spiralPos,
        delay: rnd(),
        phase: rnd() * 6.28,
        tilt: (rnd() - 0.5) * 0.3,
        hov: 0,
        flip: rnd() < 0.5 ? 1 : -1,
      };
      group.add(mesh);
      cards.push(mesh);
    }

    /* ---------- Voxel anchor (centerpiece) ---------- */
    function buildAnchor() {
      const gx = 0.16;
      const gy = 0.16;
      const cells = new Map();
      const add = (x, y, z) => {
        const a = [Math.round(x / gx), Math.round(y / gy), Math.round(z / gx)];
        cells.set(a.join(","), a);
      };
      const addBall = (cx, cy, cz, rx, ry = rx, rz = rx) => {
        const nx = Math.ceil(rx / gx);
        const ny = Math.ceil(ry / gy);
        const nz = Math.ceil(rz / gx);
        for (let ix = -nx; ix <= nx; ix++) {
          for (let iy = -ny; iy <= ny; iy++) {
            for (let iz = -nz; iz <= nz; iz++) {
              const dx = (ix * gx) / rx;
              const dy = (iy * gy) / ry;
              const dz = (iz * gx) / rz;
              if (dx * dx + dy * dy + dz * dz <= 1) {
                add(cx + ix * gx, cy + iy * gy, cz + iz * gx);
              }
            }
          }
        }
      };

      // Top shackle ring (torus in XY plane)
      const ringR = 0.62;
      for (let s = 0; s < 64; s++) {
        const a = (s / 64) * Math.PI * 2;
        addBall(Math.cos(a) * ringR, 3.55 + Math.sin(a) * ringR, 0, 0.2);
      }
      // Collar between ring and shank
      addBall(0, 2.88, 0, 0.34, 0.22, 0.34);

      // Vertical shank (tapers wider toward crown)
      for (let y = -2.45; y <= 2.95; y += gy * 0.6) {
        const u = (y + 2.45) / 5.4;
        const r = 0.31 - u * 0.07;
        addBall(0, y, 0, r, gy * 0.8, r);
      }

      // Horizontal stock crossbar + collar + end balls
      addBall(0, 2.08, 0, 0.36, 0.28, 0.36);
      for (let x = -1.62; x <= 1.62; x += gx * 0.6) {
        addBall(x, 2.08, 0, gx * 0.8, 0.21, 0.21);
      }
      addBall(-1.72, 2.08, 0, 0.33);
      addBall(1.72, 2.08, 0, 0.33);

      // Crown keel point at bottom center
      addBall(0, -2.72, 0, 0.38, 0.32, 0.34);
      addBall(0, -2.96, 0, 0.2, 0.2, 0.2);

      // Curved U-arms
      for (let i = -50; i <= 50; i++) {
        const u = i / 50;
        const x = u * 2.18;
        const y = -2.55 + 2.22 * (u * u);
        const tr = 0.32 - Math.abs(u) * 0.08;
        addBall(x, y, 0, tr);
      }

      // Sculpted barbed flukes on left and right arm tips
      [-1, 1].forEach((side) => {
        const bx = side * 2.18;
        const by = -0.33;
        // Tangent direction at u = +-1 for (2.18 * u, -2.55 + 2.22 * u^2)
        const tx = side * 2.18;
        const ty = 4.44;
        const len = Math.hypot(tx, ty);
        const ux = tx / len;
        const uy = ty / len;
        // Inward/outward normal in XY plane
        const nx = -uy * side;
        const ny = ux * side;

        for (let s = -0.18; s <= 0.96; s += 0.08) {
          const t = clamp((s + 0.18) / 1.14, 0, 1);
          const halfW = s < 0.05 ? 0.25 + (s + 0.18) * 1.65 : 0.62 * (1 - (s - 0.05) / 0.95);
          const thickZ = 0.24 * (1 - t * 0.55);
          for (let w = -halfW; w <= halfW; w += gx * 0.65) {
            const px = bx + ux * s + nx * w;
            const py = by + uy * s + ny * w;
            const edgeFade = 1 - Math.abs(w) / Math.max(halfW, 0.01);
            const hz = Math.max(0.09, thickZ * (0.45 + 0.55 * edgeFade));
            addBall(px, py, 0, gx * 0.75, gy * 0.75, hz);
          }
        }
      });

      const geo = new THREE.BoxGeometry(gx * 0.94, gy * 0.94, gx * 0.94);
      const mat = new THREE.MeshStandardMaterial({
        color: 0xeef1fa,
        metalness: 0.35,
        roughness: 0.28,
        fog: false,
        transparent: true,
        opacity: 0,
      });
      const inst = new THREE.InstancedMesh(geo, mat, cells.size);
      const dummy = new THREE.Object3D();
      let idx = 0;
      cells.forEach((a) => {
        dummy.position.set(a[0] * gx, a[1] * gy - 0.68, a[2] * gx);
        dummy.updateMatrix();
        inst.setMatrixAt(idx++, dummy.matrix);
      });
      inst.instanceMatrix.needsUpdate = true;
      return { inst, geo, mat };
    }

    const { inst: anchor, geo: anchorGeo, mat: anchorMat } = buildAnchor();
    const anchorRig = new THREE.Group();
    anchorRig.position.set(0, -0.1, -14);
    anchorRig.rotation.set(0.22, 0, -(25 * Math.PI) / 180);
    anchorRig.add(anchor);
    camera.add(anchorRig);
    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const key = new THREE.DirectionalLight(0xffffff, 1.5);
    key.position.set(5, 8, 6);
    const rim = new THREE.DirectionalLight(0x9db4ff, 0.8);
    rim.position.set(-6, -2, 4);
    camera.add(key, rim);

    /* ---------- Pointer, cursor, hover ---------- */
    const ndc = new THREE.Vector2(9, 9);
    const ray = new THREE.Raycaster();
    let mx = 0;
    let my = 0;
    let smx = 0;
    let smy = 0;
    let cx = window.innerWidth / 2;
    let cy = window.innerHeight / 2;
    let dx = cx;
    let dy = cy;
    let px = cx;
    let py = cy;
    let hovered = null;
    let overUI = false;
    let moved = false;
    let pointerInside = false;
    let projectOpen = false;
    let inView = false;

    const onPointerMove = (e) => {
      if (e.pointerType === "touch") return;
      const sr = stage.getBoundingClientRect();
      const inside =
        e.clientX >= sr.left &&
        e.clientX <= sr.right &&
        e.clientY >= sr.top &&
        e.clientY <= sr.bottom;
      pointerInside = inside;
      if (!inside && !projectOpen) {
        ndc.set(9, 9);
        hovered = null;
        return;
      }
      cx = e.clientX;
      cy = e.clientY;
      const w = sr.width || window.innerWidth;
      const h = sr.height || window.innerHeight;
      mx = ((e.clientX - sr.left) / w) * 2 - 1;
      my = ((e.clientY - sr.top) / h) * 2 - 1;
      ndc.set(mx, -my);
      overUI = !!e.target.closest("a, button, .srg-seg, .srg-project, header");
      if (!moved && inside) {
        moved = true;
        if (fine) tip.classList.add("show");
      }
    };

    const onPointerLeave = () => {
      pointerInside = false;
      ndc.set(9, 9);
      hovered = null;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    stage.addEventListener("pointerleave", onPointerLeave);

    /* ---------- Scroll ---------- */
    let target = 0;
    let ps = 0;
    const clampScroll = () => {
      const r = root.getBoundingClientRect();
      const max = root.offsetHeight - window.innerHeight;
      target = max > 0 ? clamp(-r.top / max, 0, 1) : 0;
      inView = r.bottom > 0 && r.top < window.innerHeight;
    };
    const onScroll = () => {
      clampScroll();
      if (target > 0.012) tip.classList.remove("show");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    clampScroll();

    /* ---------- Mode switch ---------- */
    let modeTarget = 0;
    let modeT = 0;
    const onSegClick = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      seg.dataset.mode = b.dataset.mode;
      seg.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
      modeTarget = b.dataset.mode === "spiral" ? 1 : 0;
    };
    seg.addEventListener("click", onSegClick);

    /* ---------- Counter roll ---------- */
    roll.innerHTML = "<span>01</span>";
    let curN = 1;
    function setCount(n) {
      if (n === curN) return;
      const dir = n > curN ? 1 : -1;
      curN = n;
      const old = roll.firstElementChild;
      const nu = document.createElement("span");
      nu.className = "abs";
      nu.textContent = String(n).padStart(2, "0");
      roll.append(nu);
      const o = { duration: 450, easing: "cubic-bezier(.2,.8,.2,1)", fill: "forwards" };
      if (old) {
        old.animate(
          [
            { transform: "none", opacity: 1 },
            { transform: `translateY(${-dir * 100}%)`, opacity: 0 },
          ],
          o
        );
      }
      nu.animate(
        [
          { transform: `translateY(${dir * 100}%)`, opacity: 0 },
          { transform: "none", opacity: 1 },
        ],
        o
      ).onfinish = () => {
        if (old && old.parentNode) old.remove();
        nu.classList.remove("abs");
      };
    }

    /* ---------- Project overlay ---------- */
    function openProject(i) {
      const p = PROJECTS[i];
      proj.style.setProperty("--x", cx + "px");
      proj.style.setProperty("--y", cy + "px");
      pIdx.textContent = String(i + 1).padStart(2, "0") + " / " + PROJECTS.length;
      pTitle.textContent = p.title;
      pCat.textContent =
        p.cat +
        " \u2014 Short description of the project goes here. Replace this text with your own case study intro.";
      pView.innerHTML = "";
      const c = document.createElement("canvas");
      c.width = cardCanvas[i].width;
      c.height = cardCanvas[i].height;
      c.getContext("2d").drawImage(cardCanvas[i], 0, 0);
      pView.append(c);
      proj.classList.add("open");
      proj.setAttribute("aria-hidden", "false");
      projectOpen = true;
      document.documentElement.style.overflow = "hidden";
      pill.classList.remove("show");
      hovered = null;
    }

    function closeProject() {
      proj.classList.remove("open");
      proj.setAttribute("aria-hidden", "true");
      projectOpen = false;
      document.documentElement.style.overflow = "";
    }

    const onKeyDown = (e) => {
      if (e.key === "Escape" && projectOpen) closeProject();
    };
    const onStageClick = (e) => {
      if (projectOpen || e.target.closest("a, button, .srg-seg")) return;
      if (e.pointerType === "touch" || !fine) {
        const sr = stage.getBoundingClientRect();
        const w = sr.width || window.innerWidth;
        const h = sr.height || window.innerHeight;
        ndc.set(((e.clientX - sr.left) / w) * 2 - 1, -(((e.clientY - sr.top) / h) * 2 - 1));
        cx = e.clientX;
        cy = e.clientY;
        pick();
      }
      if (hovered) openProject(hovered.userData.proj);
    };

    closeBtn.addEventListener("click", closeProject);
    window.addEventListener("keydown", onKeyDown);
    stage.addEventListener("click", onStageClick);

    /* ---------- Resize ---------- */
    function resize() {
      const w = stage.clientWidth || window.innerWidth;
      const h = stage.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.userData.fov = w / h < 0.85 ? 68 : 52;
      camera.updateProjectionMatrix();
      clampScroll();
    }
    window.addEventListener("resize", resize);
    resize();

    /* ---------- Picking ---------- */
    function pick() {
      ray.setFromCamera(ndc, camera);
      const list = cards.filter((c) => c.visible);
      const res = ray.intersectObjects(list, false);
      hovered = res.length && res[0].distance < 34 ? res[0].object : null;
    }

    /* ---------- Intro reveal when section enters viewport ---------- */
    let started = false;
    let t0 = performance.now();
    const startIntro = () => {
      if (started) return;
      started = true;
      t0 = performance.now();
      canvas.classList.add("ready");
      root.classList.add("ready");
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startIntro();
        }
      },
      { threshold: 0.02 }
    );
    io.observe(root);

    if (!fine) {
      tip.classList.add("show");
    }

    /* ---------- Main loop ---------- */
    const L = SPAN + Math.abs(Z0) - 4;
    let last = performance.now();
    let introDone = false;
    let rafId = 0;

    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!started) {
        rafId = requestAnimationFrame(frame);
        return;
      }

      const t = (now - t0) / 1000;

      // smooth scroll
      const prev = ps;
      ps += (target - ps) * (1 - Math.exp(-dt * 4.5));
      const vel = (ps - prev) / Math.max(dt, 0.001);

      // intro
      const intro = reduce ? 1 : clamp((t - 0.15) / 2.8, 0, 1);
      const ie = easeO(intro);

      // camera
      smx += (mx - smx) * (1 - Math.exp(-dt * 3));
      smy += (my - smy) * (1 - Math.exp(-dt * 3));
      camera.position.set(smx * 0.9, -smy * 0.6, -ps * L + (1 - ie) * 18);
      camera.rotation.set(-smy * 0.035, -smx * 0.05, reduce ? 0 : clamp(vel * 0.5, -0.12, 0.12));
      camera.fov = (camera.userData.fov || 52) + (reduce ? 0 : clamp(Math.abs(vel) * 90, 0, 9));
      camera.updateProjectionMatrix();

      // layout mix (rings <-> spiral)
      modeT = clamp(modeT + ((modeTarget ? 1 : -1) * dt) / 1.7, 0, 1);

      // cards
      const camZ = camera.position.z;
      for (let i = 0; i < cards.length; i++) {
        const c = cards[i];
        const u = c.userData;
        const e = easeIO(clamp(modeT * 1.5 - u.delay * 0.5, 0, 1));
        c.position.lerpVectors(u.ringPos, u.spiralPos, e);
        c.position.y += reduce ? 0 : Math.sin(t * 0.6 + u.phase) * 0.16;
        c.visible = c.position.z < camZ - 0.6 && c.position.z > camZ - 66;
        if (!c.visible) continue;
        c.lookAt(0, 0, c.position.z + 5.5);
        c.rotateZ(u.tilt + (reduce ? 0 : Math.sin(t * 0.4 + u.phase) * 0.05));
        u.hov += ((c === hovered ? 1 : 0) - u.hov) * (1 - Math.exp(-dt * 10));
        const s = (0.55 + 0.45 * ie) * (1 + 0.09 * u.hov);
        c.scale.setScalar(s);
        c.material.color.setScalar(0.84 + 0.16 * u.hov);
      }

      // anchor
      anchorRig.position.x = -smx * 0.35;
      anchorRig.position.y = -0.1 + smy * 0.2;
      anchorRig.rotation.x = 0.22 + smy * 0.08;
      anchor.rotation.y = t * 0.22 + ps * 14 + (reduce ? 0 : vel * 2);
      const rs = 0.7 + 0.3 * ie;
      anchor.scale.setScalar(rs);
      anchor.material.opacity = clamp(ie * 1.6 - 0.25, 0, 1);
      if (!introDone && intro >= 1) {
        introDone = true;
        anchor.material.transparent = false;
        anchor.material.opacity = 1;
        anchor.material.needsUpdate = true;
      }

      // hover
      if (!projectOpen && fine && moved && !overUI && pointerInside) pick();
      else if (overUI || projectOpen || !pointerInside) hovered = null;

      // cursor
      const showCursor = inView && (pointerInside || projectOpen) && fine;
      px += (cx - px) * (1 - Math.exp(-dt * 16));
      py += (cy - py) * (1 - Math.exp(-dt * 16));
      dx += (cx - dx) * (1 - Math.exp(-dt * 7));
      dy += (cy - dy) * (1 - Math.exp(-dt * 7));
      dot.style.transform = `translate3d(${px}px, ${py}px, 0)`;
      dot.style.opacity = showCursor ? "1" : "0";
      dot.classList.toggle("hide", !!hovered);
      if (fine) {
        tip.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
        tip.style.visibility = showCursor ? "visible" : "hidden";
      } else {
        tip.style.visibility = inView && !projectOpen ? "visible" : "hidden";
      }
      pill.style.transform = `translate3d(${px}px, ${py}px, 0)`;
      if (hovered && showCursor && !projectOpen) {
        const p = PROJECTS[hovered.userData.proj];
        if (pillT.textContent !== p.title) {
          pillT.textContent = p.title;
          pillC.textContent = p.cat;
        }
        pill.classList.add("show");
      } else {
        pill.classList.remove("show");
      }

      // counter + grid depth
      setCount(clamp(Math.round(ps * (PROJECTS.length - 1)) + 1, 1, PROJECTS.length));
      gridEl.style.transform = `scale(${1 + ps * 0.6 + Math.abs(vel) * 0.25}) translate3d(${-smx * 12}px, ${-smy * 8}px, 0)`;

      if (inView || projectOpen) {
        renderer.render(scene, camera);
      }
      rafId = requestAnimationFrame(frame);
    }
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      document.documentElement.style.overflow = "";
      window.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      seg.removeEventListener("click", onSegClick);
      closeBtn.removeEventListener("click", closeProject);
      window.removeEventListener("keydown", onKeyDown);
      stage.removeEventListener("click", onStageClick);
      window.removeEventListener("resize", resize);
      Object.values(geoCache).forEach((g) => g.dispose());
      cardTex.forEach((t) => t.dispose());
      cardMats.forEach((m) => m.dispose());
      anchorGeo.dispose();
      anchorMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section className="srg-root" ref={rootRef} aria-label="Rings Gallery">
      <div className="srg-stage" ref={stageRef}>
        <div className="srg-grid" ref={gridRef} aria-hidden="true" />
        <canvas className="srg-gl" ref={canvasRef} />

        <div className="srg-ui srg-top">
          <div className="srg-seg srg-reveal-ui srg-d1" ref={segRef} data-mode="rings">
            <i className="srg-thumb" />
            <button type="button" data-mode="rings" className="on">
              Rings
            </button>
            <button type="button" data-mode="spiral">
              Spiral
            </button>
          </div>
        </div>

        <div className="srg-ui srg-bottom">
          <span className="srg-l srg-reveal-ui srg-d3">Brand &amp; Digital Design Studio</span>
          <span className="srg-count srg-reveal-ui srg-d3">
            <span className="srg-roll" ref={rollRef}>
              <span>01</span>
            </span>{" "}
            / 20 selected <u>Works</u>
          </span>
          <span className="srg-r srg-reveal-ui srg-d3">&copy; 2026</span>
        </div>

        <div className="srg-dot" ref={dotRef} aria-hidden="true">
          <i />
        </div>
        <div className="srg-tip" ref={tipRef} aria-hidden="true">
          SCROLL
        </div>
        <div className="srg-pill" ref={pillRef} aria-hidden="true">
          <span className="srg-ring">&#8599;</span>
          <span>
            <span className="srg-t" ref={pillTRef} />
            <br />
            <span className="srg-c" ref={pillCRef} />
          </span>
        </div>
      </div>

      <div className="srg-project" ref={projRef} aria-hidden="true">
        <button className="srg-close" ref={closeRef} type="button">
          Close &#10005;
        </button>
        <div className="srg-txt">
          <div className="srg-idx srg-rv" style={{ "--n": 0 }} ref={pIdxRef} />
          <h2 className="srg-rv" style={{ "--n": 1 }} ref={pTitleRef} />
          <p className="srg-rv" style={{ "--n": 2 }} ref={pCatRef} />
        </div>
        <div className="srg-view srg-rv" style={{ "--n": 2 }} ref={pViewRef} />
      </div>

      <style>{`
.srg-root {
  --bg: #000;
  --ink: #fff;
  --accent: #ffe14a;
  --ease: cubic-bezier(.2, .8, .2, 1);
  position: relative;
  height: 900vh;
  background: var(--bg);
  color: var(--ink);
  font-family: "Space Grotesk", system-ui, -apple-system, "Segoe UI", Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
}
.srg-stage {
  position: sticky;
  top: 0;
  width: 100%;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  background: var(--bg);
}
@media (pointer: fine) {
  .srg-stage, .srg-stage a, .srg-stage button, .srg-project, .srg-project button { cursor: none; }
}

/* ---------- Background grid + canvas ---------- */
.srg-grid {
  position: absolute;
  inset: -25%;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.07) 1px, transparent 1px);
  background-size: 72px 72px;
  -webkit-mask-image: radial-gradient(ellipse at center, #000 20%, transparent 72%);
          mask-image: radial-gradient(ellipse at center, #000 20%, transparent 72%);
  will-change: transform;
}
.srg-gl {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  opacity: 0;
  transition: opacity 1.4s ease;
}
.srg-gl.ready { opacity: 1; }

/* ---------- UI ---------- */
.srg-ui { position: absolute; left: 0; right: 0; z-index: 10; pointer-events: none; }
.srg-ui a, .srg-ui button, .srg-ui .srg-seg { pointer-events: auto; }
.srg-top {
  top: 84px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 8px 28px;
  font-size: .74rem;
  font-weight: 700;
  letter-spacing: .04em;
  text-transform: uppercase;
}
.srg-reveal-ui { opacity: 0; transform: translateY(-12px); transition: opacity .9s var(--ease), transform .9s var(--ease); }
.srg-bottom .srg-reveal-ui { transform: translateY(12px); }
.srg-root.ready .srg-reveal-ui { opacity: 1; transform: none; }
.srg-root.ready .srg-d1 { transition-delay: .2s; }
.srg-root.ready .srg-d3 { transition-delay: .6s; }

/* Rings / Spiral switch */
.srg-seg {
  position: relative;
  display: inline-grid;
  grid-template-columns: 1fr 1fr;
  padding: 4px;
  border-radius: 999px;
  background: rgba(255,255,255,.1);
  border: 1px solid rgba(255,255,255,.16);
  -webkit-backdrop-filter: blur(10px);
          backdrop-filter: blur(10px);
}
.srg-seg button {
  position: relative;
  z-index: 1;
  border: 0;
  background: none;
  color: rgba(255,255,255,.6);
  font: inherit;
  letter-spacing: inherit;
  text-transform: inherit;
  padding: 8px 18px;
  transition: color .3s;
}
.srg-seg button.on { color: #fff; }
.srg-seg .srg-thumb {
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 4px;
  width: calc(50% - 4px);
  border-radius: 999px;
  background: rgba(255,255,255,.2);
  transition: transform .55s var(--ease);
}
.srg-seg[data-mode="spiral"] .srg-thumb { transform: translateX(100%); }

.srg-bottom {
  bottom: 0;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: end;
  padding: 22px 28px;
  font-size: .72rem;
  font-weight: 700;
  letter-spacing: .04em;
  text-transform: uppercase;
}
.srg-bottom .srg-r { justify-self: end; }
.srg-count { display: inline-flex; align-items: baseline; gap: .45em; white-space: nowrap; }
.srg-count u { text-underline-offset: 3px; }
.srg-roll { position: relative; display: inline-block; height: 1.2em; min-width: 1.4em; overflow: hidden; text-align: right; vertical-align: bottom; }
.srg-roll span { display: block; line-height: 1.2em; }
.srg-roll span.abs { position: absolute; right: 0; top: 0; }

/* ---------- Cursor ---------- */
.srg-dot, .srg-pill, .srg-tip {
  position: fixed;
  left: 0;
  top: 0;
  z-index: 70;
  pointer-events: none;
  will-change: transform;
}
.srg-dot {
  width: 12px;
  height: 12px;
  margin: -6px 0 0 -6px;
  border-radius: 50%;
  background: var(--accent);
  opacity: 0;
  transition: opacity .3s;
}
.srg-dot i { position: absolute; inset: 0; border-radius: 50%; background: inherit; transition: transform .35s var(--ease); }
.srg-dot.hide i { transform: scale(0); }
.srg-tip {
  margin: 10px 0 0 18px;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,.35);
  background: rgba(255,255,255,.08);
  -webkit-backdrop-filter: blur(8px);
          backdrop-filter: blur(8px);
  font-size: .64rem;
  font-weight: 700;
  letter-spacing: .12em;
  opacity: 0;
  transition: opacity .5s;
}
.srg-tip.show { opacity: 1; }
.srg-pill {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: -22px 0 0 -22px;
  padding: 6px 16px 6px 6px;
  border-radius: 999px;
  background: rgba(18,18,18,.78);
  border: 1px solid rgba(255,255,255,.2);
  -webkit-backdrop-filter: blur(12px);
          backdrop-filter: blur(12px);
  opacity: 0;
  clip-path: inset(0 100% 0 0 round 999px);
  transition: opacity .25s, clip-path .55s var(--ease);
  white-space: nowrap;
}
.srg-pill.show { opacity: 1; clip-path: inset(0 0 0 0 round 999px); }
.srg-pill .srg-ring {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1.5px solid #fff;
  display: grid;
  place-items: center;
  font-size: .8rem;
}
.srg-pill .srg-t { font-size: .72rem; font-weight: 700; line-height: 1.15; }
.srg-pill .srg-c { font-size: .62rem; font-weight: 400; opacity: .6; }

/* ---------- Project overlay ---------- */
.srg-project {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: #0b0b0c;
  color: #fff;
  font-family: "Space Grotesk", system-ui, -apple-system, "Segoe UI", Arial, sans-serif;
  clip-path: circle(0px at var(--x, 50%) var(--y, 50%));
  transition: clip-path .95s cubic-bezier(.7, 0, .2, 1);
  pointer-events: none;
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 6vw;
  align-items: center;
  padding: 110px 6vw 90px;
}
.srg-project.open { clip-path: circle(150vmax at var(--x, 50%) var(--y, 50%)); pointer-events: auto; }
.srg-project .srg-rv { opacity: 0; transform: translateY(40px); transition: opacity .8s var(--ease), transform .8s var(--ease); }
.srg-project.open .srg-rv { opacity: 1; transform: none; transition-delay: calc(.45s + var(--n, 0) * 90ms); }
.srg-project .srg-idx { font-size: .74rem; font-weight: 700; letter-spacing: .08em; opacity: .6; text-transform: uppercase; }
.srg-project h2 { font-size: clamp(2.4rem, 6vw, 5.5rem); line-height: .96; letter-spacing: -.04em; margin: 16px 0; font-weight: 700; }
.srg-project p { max-width: 38ch; opacity: .65; line-height: 1.55; font-size: .95rem; }
.srg-project .srg-view { display: flex; justify-content: center; }
.srg-project canvas { max-width: 100%; max-height: 66vh; border-radius: 6px; box-shadow: 0 40px 90px -30px rgba(255,255,255,.18); }
.srg-close {
  position: absolute;
  top: 22px;
  right: 28px;
  z-index: 2;
  border: 1px solid rgba(255,255,255,.3);
  background: rgba(255,255,255,.06);
  color: #fff;
  padding: 9px 18px;
  border-radius: 999px;
  font: 700 .72rem "Space Grotesk", sans-serif;
  letter-spacing: .08em;
  text-transform: uppercase;
}
.srg-close:hover { background: rgba(255,255,255,.18); }

@media (max-width: 760px) {
  .srg-top { top: 72px; padding: 6px 16px; }
  .srg-bottom { padding: 14px 16px; grid-template-columns: 1fr auto; }
  .srg-bottom .srg-l { display: none; }
  .srg-project { grid-template-columns: 1fr; padding: 90px 24px 40px; gap: 24px; }
  .srg-project .srg-view { order: -1; }
}
@media (max-width: 640px) {
  .srg-root { height: 520vh; }
}
@media (pointer: coarse), (hover: none) {
  .srg-tip {
    left: 50%;
    top: auto;
    bottom: 70px;
    margin: 0 0 0 -34px;
  }
}
      `}</style>
    </section>
  );
}
