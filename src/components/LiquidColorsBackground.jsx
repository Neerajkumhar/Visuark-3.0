import { useEffect, useRef } from "react";
import * as THREE from "three";

const TRAIL_LEN = 16;

const VERT = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;

uniform float uTime;
uniform float uOpacity;
uniform float uAspect;
uniform float uReduce;
uniform float uExit;
uniform float uPointer;
uniform vec2 uMouse;
uniform vec2 uMouseVel;
uniform vec4 uTrail[${TRAIL_LEN}];

varying vec2 vUv;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.04 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

vec2 computeFluidWarp(vec2 p, out float wakeEnergy) {
  vec2 offset = vec2(0.0);
  wakeEnergy = 0.0;

  // Live cursor push + subtle ripple
  vec2 dm = p - uMouse;
  float dm2 = dot(dm, dm);
  float liveW = exp(-dm2 * 9.5);
  offset += uMouseVel * liveW * 0.55;
  offset += vec2(-dm.y, dm.x) * length(uMouseVel) * liveW * 1.45;
  offset += normalize(dm + 1e-5) * liveW * 0.08 * (1.0 - exp(-dm2 * 24.0));
  wakeEnergy += liveW * (0.35 + length(uMouseVel) * 1.5);

  for (int i = 0; i < ${TRAIL_LEN}; i++) {
    vec2 cPos = uTrail[i].xy;
    vec2 vel = uTrail[i].zw;
    vec2 d = p - cPos;
    float d2 = dot(d, d);
    float age = float(i) / float(${TRAIL_LEN});
    float radius = 11.0 + age * 10.0;
    float w = exp(-d2 * radius) * (1.0 - age * 0.55);
    float speed = length(vel);
    offset += vel * w * 0.72;
    offset += vec2(-d.y, d.x) * speed * w * 2.2;
    wakeEnergy += w * speed * 1.6;
  }
  return offset;
}

void main() {
  if (uOpacity <= 0.002) discard;

  float drift = mix(1.0, 0.0, uReduce);
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);

  float wakeEnergy = 0.0;
  vec2 swirl = computeFluidWarp(p, wakeEnergy) * drift * uPointer;

  float t = uTime * 0.14 * drift;
  vec2 q = p * 1.38 - swirl + vec2(0.0, uExit * 0.45);

  vec2 w1 = vec2(
    fbm(q + vec2(t * 0.9, -t * 0.65)),
    fbm(q + vec2(5.2 - t * 0.55, 1.3 + t * 0.7))
  );

  vec2 q2 = q + 2.55 * w1;
  vec2 w2 = vec2(
    fbm(q2 + vec2(1.7 + t * 0.4, 9.2 - t * 0.35)),
    fbm(q2 + vec2(8.3 - t * 0.3, 2.8 + t * 0.45))
  );

  float h = fbm(q + 2.25 * w2);

  // Distinct poured liquid paint colors swirling together
  vec3 cDark    = vec3(0.03, 0.02, 0.06);
  vec3 cMagenta = vec3(1.00, 0.16, 0.55);
  vec3 cOrange  = vec3(1.00, 0.46, 0.08);
  vec3 cGold    = vec3(1.00, 0.84, 0.22);
  vec3 cCobalt  = vec3(0.15, 0.34, 1.00);
  vec3 cCyan    = vec3(0.02, 0.86, 0.98);
  vec3 cMint    = vec3(0.18, 0.96, 0.62);
  vec3 cViolet  = vec3(0.52, 0.20, 1.00);

  // Sharp yet creamy paint-fold transitions
  float band1 = smoothstep(0.18, 0.82, w1.x);
  float band2 = smoothstep(0.16, 0.84, w2.y);
  float band3 = smoothstep(0.22, 0.78, h);
  float vein  = smoothstep(0.42, 0.58, sin((w1.y + w2.x) * 6.2831) * 0.5 + 0.5);

  vec3 warmFlow = mix(cMagenta, cOrange, smoothstep(0.25, 0.75, w2.x));
  warmFlow = mix(warmFlow, cGold, smoothstep(0.58, 0.92, h) * 0.75);

  vec3 coolFlow = mix(cCobalt, cCyan, smoothstep(0.22, 0.78, w1.y));
  coolFlow = mix(coolFlow, cMint, smoothstep(0.60, 0.92, w2.y) * 0.8);

  vec3 paint = mix(coolFlow, warmFlow, band1);
  paint = mix(paint, cViolet, vein * 0.68 * (1.0 - band2 * 0.5));
  paint = mix(paint, cGold, smoothstep(0.72, 0.95, w2.x) * 0.55);

  // Deep glossy liquid troughs between spilled paint pools
  float poolMask = smoothstep(0.18, 0.52, h + wakeEnergy * 0.12);
  vec3 col = mix(cDark, paint, poolMask);

  // Wet liquid specular sheen along paint ridges and cursor wake
  vec2 grad = (w2 - w1) * 2.4 + swirl * 1.8;
  vec3 normal = normalize(vec3(-grad.x, -grad.y, 0.55));
  vec3 lightDir = normalize(vec3(0.4 + uMouse.x * 0.25, 0.55 - uMouse.y * 0.25, 0.85));
  vec3 halfDir = normalize(lightDir + vec3(0.0, 0.0, 1.0));
  float spec = pow(max(dot(normal, halfDir), 0.0), 26.0);
  float rimSheen = pow(max(0.0, 1.0 - normal.z), 2.0);

  col += vec3(1.0, 0.98, 0.96) * spec * (0.32 + min(0.45, wakeEnergy * 0.35));
  col += paint * rimSheen * 0.22;

  // Soft vignette + slight center balance so VISUARK reads cleanly in front
  float edgeVig = 1.0 - smoothstep(0.55, 1.18, length(vUv - 0.5) * 1.45);
  col *= 0.42 + 0.58 * edgeVig;

  gl_FragColor = vec4(col * uOpacity, uOpacity);
}
`;

export default function LiquidColorsBackground({ exitRef, drawRef }) {
  const wrapRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block;";
    wrap.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const trail = Array.from({ length: TRAIL_LEN }, () => new THREE.Vector4(0, 0, 0, 0));

    const geo = new THREE.PlaneGeometry(2, 2);
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 1 },
        uAspect: { value: 1 },
        uReduce: { value: reduce ? 1 : 0 },
        uExit: { value: 0 },
        uPointer: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uMouseVel: { value: new THREE.Vector2(0, 0) },
        uTrail: { value: trail },
      },
    });

    const quad = new THREE.Mesh(geo, mat);
    scene.add(quad);

    let aspect = 1;
    const updateSize = () => {
      const w = wrap.clientWidth || window.innerWidth;
      const h = wrap.clientHeight || window.innerHeight;
      aspect = w / Math.max(1, h);
      mat.uniforms.uAspect.value = aspect;
      renderer.setSize(w, h, false);
    };
    updateSize();

    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    let vx = 0;
    let vy = 0;
    let pointerFade = 0;
    let hasMoved = false;

    const handlePointer = (clientX, clientY) => {
      if (reduce) return;
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      const nx = (clientX / w - 0.5) * aspect;
      const ny = -(clientY / h - 0.5);
      if (!hasMoved) {
        mx = nx;
        my = ny;
        hasMoved = true;
      }
      const dvx = Math.max(-0.35, Math.min(0.35, (nx - tx) * 1.4));
      const dvy = Math.max(-0.35, Math.min(0.35, (ny - ty) * 1.4));
      vx = vx * 0.45 + dvx * 0.55;
      vy = vy * 0.45 + dvy * 0.55;
      tx = nx;
      ty = ny;

      // Shift trail buffer and record fresh fluid wake impulse
      for (let i = TRAIL_LEN - 1; i > 0; i--) {
        trail[i].copy(trail[i - 1]);
      }
      trail[0].set(nx, ny, vx, vy);
    };

    const onPointerMove = (e) => {
      handlePointer(e.clientX, e.clientY);
    };

    const ro = new ResizeObserver(updateSize);
    ro.observe(wrap);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let raf = 0;
    let wasHidden = false;
    const t0 = performance.now();

    const renderFrame = (now) => {
      const exitVal = exitRef ? exitRef.current : 0;
      const opacity = Math.max(0, 1 - Math.pow(Math.min(1, exitVal / 0.92), 1.3));

      if (exitVal >= 1 || opacity <= 0.002) {
        if (!wasHidden) {
          wrap.style.visibility = "hidden";
          wasHidden = true;
        }
        if (!reduce) raf = requestAnimationFrame(renderFrame);
        return;
      }

      if (wasHidden) {
        wrap.style.visibility = "visible";
        wasHidden = false;
      }

      mx += (tx - mx) * 0.16;
      my += (ty - my) * 0.16;
      vx *= 0.92;
      vy *= 0.92;

      for (let i = 0; i < TRAIL_LEN; i++) {
        trail[i].z *= 0.965;
        trail[i].w *= 0.965;
      }

      mat.uniforms.uTime.value = reduce ? 0 : (now - t0) / 1000;
      mat.uniforms.uExit.value = exitVal;
      mat.uniforms.uOpacity.value = opacity;
      if (hasMoved) pointerFade = Math.min(1, pointerFade + 0.08);
      mat.uniforms.uPointer.value = pointerFade;
      mat.uniforms.uMouse.value.set(mx, my);
      mat.uniforms.uMouseVel.value.set(vx, vy);

      renderer.render(scene, camera);

      if (!reduce) {
        raf = requestAnimationFrame(renderFrame);
      }
    };

    if (drawRef) {
      drawRef.current = () => renderFrame(performance.now());
    }

    raf = requestAnimationFrame(renderFrame);

    return () => {
      if (drawRef) drawRef.current = null;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      scene.remove(quad);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === wrap) {
        wrap.removeChild(renderer.domElement);
      }
    };
  }, [exitRef, drawRef]);

  return (
    <div
      ref={wrapRef}
      className="dsh-liquid-bg"
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 1,
        pointerEvents: "none",
      }}
    />
  );
}
