import { useEffect, useRef } from "react";
import * as THREE from "three";
import { createFlagsAtlasTexture, WORLD_FLAGS } from "../data/worldFlags";

const VERT = `
attribute vec2 aTile;
attribute vec3 aPhase;
attribute vec3 aTilt;
attribute vec3 aBasePos;

uniform float uTime;
uniform float uExit;
uniform vec2 uMouse;
uniform float uReduce;

varying vec2 vUv;
varying vec2 vTile;
varying vec3 vNormal;
varying float vViewZ;
varying vec2 vScreenNdc;

mat3 rotX(float a) {
  float c = cos(a), s = sin(a);
  return mat3(1.0, 0.0, 0.0, 0.0, c, -s, 0.0, s, c);
}
mat3 rotY(float a) {
  float c = cos(a), s = sin(a);
  return mat3(c, 0.0, s, 0.0, 1.0, 0.0, -s, 0.0, c);
}
mat3 rotZ(float a) {
  float c = cos(a), s = sin(a);
  return mat3(c, -s, 0.0, s, c, 0.0, 0.0, 0.0, 1.0);
}

void main() {
  vUv = uv;
  vTile = aTile;

  vec3 pos = position;
  float waveAmp = mix(1.0, 0.0, uReduce) * aPhase.z;
  float freqX = 5.2;
  float freqY = 4.0;
  float phaseX = uv.x * freqX - uTime * aPhase.y + aPhase.x;
  float phaseY = uv.y * freqY + uTime * aPhase.y * 0.72 + aPhase.x;
  float env = 0.35 + 0.65 * uv.x;

  float w1 = sin(phaseX) * 0.11 * env;
  float w2 = cos(phaseY) * 0.045;
  pos.z += (w1 + w2) * waveAmp;

  float dwdx = (cos(phaseX) * freqX * 0.11 * env + sin(phaseX) * 0.11 * 0.65 / 1.5) * waveAmp;
  float dwdy = (-sin(phaseY) * freqY * 0.045) * waveAmp;
  vec3 localN = normalize(vec3(-dwdx, -dwdy, 1.0));

  float drift = mix(1.0, 0.0, uReduce);
  float rx = aTilt.x + sin(uTime * 0.45 + aPhase.x) * 0.12 * drift + uMouse.y * 0.14 * drift + uExit * 0.45 * drift;
  float ry = aTilt.y + cos(uTime * 0.38 + aPhase.x * 1.3) * 0.22 * drift + uMouse.x * 0.18 * drift;
  float rz = aTilt.z + sin(uTime * 0.3 + aPhase.x * 0.7) * 0.06 * drift;

  mat3 rMat = rotY(ry) * rotX(rx) * rotZ(rz);
  pos = rMat * pos;
  vNormal = normalize(normalMatrix * (rMat * localN));

  vec3 base = aBasePos;
  base.y += sin(uTime * 0.55 + aPhase.x) * 0.22 * drift;
  base.x += cos(uTime * 0.42 + aPhase.x * 0.8) * 0.14 * drift;

  // Parallax + scroll recession
  base.x += -uMouse.x * (0.45 + abs(base.z) * 0.05) * drift;
  base.y += uMouse.y * (0.35 + abs(base.z) * 0.04) * drift;
  base.y += uExit * 3.4;
  base.z -= uExit * (5.0 + abs(base.z) * 0.35);

  vec4 mvPos = modelViewMatrix * vec4(base + pos, 1.0);
  vViewZ = mvPos.z;
  vec4 clipPos = projectionMatrix * mvPos;
  vScreenNdc = clipPos.xy / max(0.0001, clipPos.w);
  gl_Position = clipPos;
}
`;

const FRAG = `
uniform sampler2D uAtlas;
uniform vec2 uGrid;
uniform vec2 uPad;
uniform float uOpacity;

varying vec2 vUv;
varying vec2 vTile;
varying vec3 vNormal;
varying float vViewZ;
varying vec2 vScreenNdc;

void main() {
  if (uOpacity <= 0.002) discard;

  float u0 = vTile.x / uGrid.x + uPad.x;
  float u1 = (vTile.x + 1.0) / uGrid.x - uPad.x;
  float vTop = 1.0 - (vTile.y / uGrid.y) - uPad.y;
  float vBot = 1.0 - ((vTile.y + 1.0) / uGrid.y) + uPad.y;

  vec2 atlasUv = vec2(mix(u0, u1, vUv.x), mix(vBot, vTop, vUv.y));
  vec3 texCol = texture2D(uAtlas, atlasUv).rgb;

  vec3 n = normalize(vNormal);
  if (!gl_FrontFacing) n = -n;
  vec3 lightDir = normalize(vec3(0.35, 0.55, 0.85));
  vec3 viewDir = vec3(0.0, 0.0, 1.0);
  vec3 halfDir = normalize(lightDir + viewDir);

  float diff = max(dot(n, lightDir), 0.0);
  float spec = pow(max(dot(n, halfDir), 0.0), 28.0) * 0.28;
  float fresnel = pow(1.0 - max(dot(n, viewDir), 0.0), 2.5) * 0.14;

  vec3 lit = texCol * (0.42 + 0.65 * diff) + vec3(spec + fresnel);

  // Subtle darkening directly behind center VISUARK text + depth fog into black
  float centerRadial = length(vScreenNdc * vec2(1.0, 1.25));
  float centerMask = mix(0.46, 0.92, smoothstep(0.15, 0.78, centerRadial));
  float depthFog = 1.0 - smoothstep(-10.5, -24.5, vViewZ);
  float edgeVig = 1.0 - smoothstep(0.82, 1.32, length(vScreenNdc));

  vec3 finalCol = lit * centerMask * depthFog * (0.28 + 0.72 * edgeVig);
  gl_FragColor = vec4(finalCol, uOpacity);
}
`;

function mulberry32(seed) {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function FlagsBackground3D({ exitRef, drawRef }) {
  const wrapRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const atlas = createFlagsAtlasTexture();
    if (!atlas) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      atlas.texture.dispose();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block;";
    wrap.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 60);

    const updateSize = () => {
      const w = wrap.clientWidth || window.innerWidth;
      const h = wrap.clientHeight || window.innerHeight;
      const aspect = w / Math.max(1, h);
      camera.aspect = aspect;
      camera.position.z = aspect < 0.85 ? 16.0 : aspect < 1.2 ? 13.0 : 10.6;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    const count = WORLD_FLAGS.length; // 195 countries
    const geo = new THREE.PlaneGeometry(1.5, 1.0, 14, 9);

    const tiles = new Float32Array(count * 2);
    const phases = new Float32Array(count * 3);
    const tilts = new Float32Array(count * 3);
    const basePos = new Float32Array(count * 3);

    const rand = mulberry32(42);
    const gCols = 15;
    const gRows = 13;

    // Shuffle indices deterministically so regions mix organically across the 3D field
    const order = Array.from({ length: count }, (_, i) => i);
    for (let i = count - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = order[i];
      order[i] = order[j];
      order[j] = tmp;
    }

    for (let i = 0; i < count; i++) {
      const idx = order[i];
      const col = idx % atlas.cols;
      const row = Math.floor(idx / atlas.cols);
      tiles[i * 2] = col;
      tiles[i * 2 + 1] = row;

      const gx = (i % gCols) / (gCols - 1) - 0.5;
      const gy = Math.floor(i / gCols) / (gRows - 1) - 0.5;

      const jx = (rand() - 0.5) * 1.15;
      const jy = (rand() - 0.5) * 0.85;
      // Curved 3D depth layers (-1.2 to -10.5)
      const curveZ = -(gx * gx * 2.4 + gy * gy * 1.8);
      const layerZ = -1.4 - rand() * 8.4 + curveZ;

      basePos[i * 3] = gx * 21.5 + jx;
      basePos[i * 3 + 1] = -gy * 12.6 + jy;
      basePos[i * 3 + 2] = layerZ;

      phases[i * 3] = rand() * Math.PI * 2;
      phases[i * 3 + 1] = 1.6 + rand() * 1.4;
      phases[i * 3 + 2] = 0.85 + rand() * 0.55;

      tilts[i * 3] = (rand() - 0.5) * 0.45;
      tilts[i * 3 + 1] = (rand() - 0.5) * 0.65 - gx * 0.35;
      tilts[i * 3 + 2] = (rand() - 0.5) * 0.22;
    }

    geo.setAttribute("aTile", new THREE.InstancedBufferAttribute(tiles, 2));
    geo.setAttribute("aPhase", new THREE.InstancedBufferAttribute(phases, 3));
    geo.setAttribute("aTilt", new THREE.InstancedBufferAttribute(tilts, 3));
    geo.setAttribute("aBasePos", new THREE.InstancedBufferAttribute(basePos, 3));

    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: true,
      side: THREE.DoubleSide,
      uniforms: {
        uAtlas: { value: atlas.texture },
        uGrid: { value: new THREE.Vector2(atlas.cols, atlas.rows) },
        uPad: { value: new THREE.Vector2(atlas.padU, atlas.padV) },
        uTime: { value: 0 },
        uExit: { value: 0 },
        uOpacity: { value: 1 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uReduce: { value: reduce ? 1 : 0 },
      },
    });

    const mesh = new THREE.InstancedMesh(geo, mat, count);
    mesh.frustumCulled = false;
    scene.add(mesh);

    updateSize();

    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;

    const onMouseMove = (e) => {
      if (reduce) return;
      tx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      ty = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    };

    const ro = new ResizeObserver(updateSize);
    ro.observe(wrap);
    window.addEventListener("mousemove", onMouseMove, { passive: true });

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

      mx += (tx - mx) * 0.06;
      my += (ty - my) * 0.06;

      mat.uniforms.uTime.value = reduce ? 0 : (now - t0) / 1000;
      mat.uniforms.uExit.value = exitVal;
      mat.uniforms.uOpacity.value = opacity;
      mat.uniforms.uMouse.value.set(mx, my);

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
      window.removeEventListener("mousemove", onMouseMove);
      scene.remove(mesh);
      geo.dispose();
      mat.dispose();
      atlas.texture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === wrap) {
        wrap.removeChild(renderer.domElement);
      }
    };
  }, [exitRef, drawRef]);

  return (
    <div
      ref={wrapRef}
      className="dsh-flags-bg"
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
