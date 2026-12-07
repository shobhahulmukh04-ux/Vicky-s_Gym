'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const LIQUID_METAL_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const LIQUID_METAL_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uMouseEnergy;
  uniform float uScroll;

  // Compact smooth 2D gradient noise
  vec2 hash22(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
  }

  float gnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = dot(hash22(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0));
    float b = dot(hash22(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
    float c = dot(hash22(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
    float d = dot(hash22(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  const mat2 ROT = mat2(0.80, 0.60, -0.60, 0.80);

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.52;
    for (int i = 0; i < 4; i++) {
      v += amp * gnoise(p);
      p = ROT * p * 2.02 + vec2(1.7, -1.3);
      amp *= 0.5;
    }
    return v;
  }

  // Sculpted dark liquid-chrome height field with subtle fluid pointer swirl
  float liquidHeight(vec2 p, vec2 mousePos) {
    float t = uTime * 0.20;

    // Smooth vertical & horizontal scroll parallax drift
    p.y -= uScroll * 0.62;
    p.x += uScroll * 0.14;

    // Pure fluid tangential swirl around cursor (no dome bump, no bright hotspot)
    vec2 dm = p - mousePos;
    float mDistSq = dot(dm, dm);
    float mDist = sqrt(mDistSq + 0.0001);
    float swirlMask = exp(-mDistSq * 2.4);
    vec2 wp = p + vec2(-dm.y, dm.x) * swirlMask * (0.20 + 0.34 * uMouseEnergy);

    // Whisper-subtle liquid wave when pointer moves
    float ripple = sin(mDist * 11.0 - uTime * 3.2) * exp(-mDist * 2.8) * 0.022 * uMouseEnergy;

    // Double domain warp for heavy molten-titanium silk folds
    vec2 q = vec2(
      fbm(wp * 1.08 + vec2(t * 0.52, -t * 0.34)),
      fbm(wp * 1.08 + vec2(-t * 0.44 + 4.2, t * 0.48 + 1.9))
    );

    vec2 r = vec2(
      fbm(wp * 1.28 + 1.75 * q + vec2(1.7, 9.2) + t * 0.24),
      fbm(wp * 1.28 + 1.75 * q + vec2(8.3, 2.8) - t * 0.22)
    );

    return fbm(wp * 1.05 + 2.05 * r) + ripple;
  }

  // Dark luxury architectural studio chrome reflection (strictly safe GLSL ES math)
  vec3 sampleStudioEnv(vec3 R, float fresnel) {
    float tilt = uScroll * 0.65;
    float cs = cos(tilt);
    float sn = sin(tilt);
    vec3 rDir = normalize(vec3(R.x * cs - R.z * sn, R.y, R.x * sn + R.z * cs));

    // Deep obsidian-titanium cavity
    float yGrad = smoothstep(-0.70, 0.85, rDir.y);
    vec3 col = mix(vec3(0.020, 0.022, 0.028), vec3(0.072, 0.078, 0.095), yGrad);

    // Grazing upper-right platinum chrome architectural softbox
    float s1 = smoothstep(0.58, 0.96, dot(rDir, normalize(vec3(0.76, 0.60, 0.24))));
    float s1Sq = s1 * s1;
    float s1Sharp = s1Sq * s1Sq * s1Sq;

    // Grazing upper-left cool titanium studio slit
    float s2 = smoothstep(0.64, 0.97, dot(rDir, normalize(vec3(-0.80, 0.52, 0.28))));
    float s2Sq = s2 * s2;
    float s2Sharp = s2Sq * s2Sq * s2Sq;

    // Fine liquid-chrome architectural contour bands along curved flanks
    float flank = smoothstep(0.18, 0.88, 1.0 - abs(rDir.z));
    float bandWave = smoothstep(0.76, 0.98, sin(rDir.x * 9.5 + rDir.y * 5.8) * 0.5 + 0.5);
    float bands = bandWave * bandWave * flank;

    // Disciplined SYRO Molten Ember (#E84C1E) rim vein on lower-right bevels only
    float eDot = smoothstep(0.66, 0.97, dot(rDir, normalize(vec3(0.74, -0.64, 0.20))));
    float eSq = eDot * eDot;
    float emberVein = eSq * eSq;

    vec3 chromeCol = vec3(0.72, 0.77, 0.86);
    vec3 silverPeak = vec3(0.92, 0.95, 0.99);
    vec3 emberCol = vec3(0.91, 0.30, 0.12);

    col += chromeCol * s1 * 0.34;
    col += silverPeak * s1Sharp * 0.48;
    col += vec3(0.46, 0.53, 0.65) * s2 * 0.30;
    col += silverPeak * s2Sharp * 0.34;
    col += chromeCol * bands * 0.16;
    col += emberCol * emberVein * (0.28 + 0.36 * fresnel);

    return col;
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (vUv - 0.5) * vec2(aspect, 1.0) * 2.05;
    vec2 mousePos = (uMouse - 0.5) * vec2(aspect, 1.0) * 2.05;

    // Analytical finite-difference normal for sculpted liquid-chrome folds
    float eps = 0.012;
    float hC = liquidHeight(p, mousePos);
    float hL = liquidHeight(p - vec2(eps, 0.0), mousePos);
    float hR = liquidHeight(p + vec2(eps, 0.0), mousePos);
    float hD = liquidHeight(p - vec2(0.0, eps), mousePos);
    float hU = liquidHeight(p + vec2(0.0, eps), mousePos);

    vec3 N = normalize(vec3((hL - hR) * 2.8, (hD - hU) * 2.8, 0.17));
    vec3 V = normalize(vec3((vUv - 0.5) * vec2(aspect, 1.0) * 0.36, 1.0));
    vec3 R = reflect(-V, N);

    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float invNdotV = 1.0 - ndotv;
    float fresnel = invNdotV * invNdotV * invNdotV;

    // Metallic reflections with subtle chromatic dispersion on crests
    vec3 envR = sampleStudioEnv(normalize(R + vec3(0.010, 0.0, 0.0)), fresnel);
    vec3 envG = sampleStudioEnv(R, fresnel);
    vec3 envB = sampleStudioEnv(normalize(R - vec3(0.010, 0.0, 0.0)), fresnel);
    vec3 color = vec3(envR.r, envG.g, envB.b);

    // Sculptural valley ambient occlusion
    float valley = smoothstep(-0.58, 0.48, hC);
    color *= mix(0.38, 1.06, valley);

    // Strictly ordered smoothstep bounds (edge0 < edge1) for desktop & mobile WCAG AAA typography
    float isMobile = 1.0 - smoothstep(0.75, 1.10, aspect);
    float desktopScrim = mix(0.26, 0.94, smoothstep(0.06, 0.74, vUv.x)) *
                         mix(0.24, 1.0, smoothstep(0.0, 0.34, vUv.y));
    float mobileScrim = mix(0.26, 0.90, smoothstep(0.16, 0.84, vUv.y));
    float topHeaderScrim = mix(0.50, 1.0, 1.0 - smoothstep(0.84, 1.0, vUv.y));
    color *= mix(desktopScrim, mobileScrim, isMobile) * topHeaderScrim;

    // Disciplined specular headroom + filmic tone curve + micro-dither
    color = clamp(color, 0.0, 0.80);
    color = (color * (2.51 * color + 0.03)) / (color * (2.43 * color + 0.59) + 0.14);
    float grain = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.012;
    color = clamp(color + grain, 0.0, 1.0);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export function LiquidMetalHeroCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    const mountEl = mountRef.current;
    if (!mountEl) return;

    // Detect software WebGL cleanly from GPU renderer string (never user agent)
    let isSoftwareGl = false;
    try {
      const probe = document.createElement('canvas');
      const probeGl = probe.getContext('webgl2') || probe.getContext('webgl');
      if (probeGl) {
        const ext = probeGl.getExtension('WEBGL_debug_renderer_info');
        const gpu = String(
          probeGl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : probeGl.RENDERER)
        );
        probeGl.getExtension('WEBGL_lose_context')?.loseContext();
        isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } else {
        isSoftwareGl = true;
      }
    } catch {
      isSoftwareGl = false;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: 'high-performance',
        stencil: false,
        depth: false,
      });
    } catch {
      queueMicrotask(() => setFallbackActive(true));
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const dpr = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.75);
    const initW = mountEl.clientWidth || window.innerWidth || 1280;
    const initH = mountEl.clientHeight || window.innerHeight || 720;

    renderer.setPixelRatio(dpr);
    renderer.setSize(initW, initH, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x08080a, 1);

    mountEl.innerHTML = '';
    mountEl.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 4.2 },
      uResolution: { value: new THREE.Vector2(initW * dpr, initH * dpr) },
      uMouse: { value: new THREE.Vector2(0.68, 0.56) },
      uMouseEnergy: { value: 0.25 },
      uScroll: { value: 0 },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: LIQUID_METAL_VERTEX_SHADER,
      fragmentShader: LIQUID_METAL_FRAGMENT_SHADER,
      depthWrite: false,
      depthTest: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Damped mouse & scroll targets (zero allocation in loop)
    let targetMouseX = 0.68;
    let targetMouseY = 0.56;
    let currentMouseX = 0.68;
    let currentMouseY = 0.56;
    let mouseEnergy = 0.25;
    let targetScroll = 0;
    let currentScroll = 0;

    let disposed = false;
    let isVisible = true;
    let rafId = 0;
    let timeoutId = 0;
    let lastTime = performance.now();

    const gl = renderer.getContext();

    // Software-WebGL-safe afterDraw using WebGL2 fenceSync + 80ms breathing pause
    const afterDraw = (cb: () => void) => {
      if (
        isSoftwareGl &&
        typeof WebGL2RenderingContext !== 'undefined' &&
        gl instanceof WebGL2RenderingContext
      ) {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (sync) {
          gl.flush();
          const poll = () => {
            if (disposed) {
              gl.deleteSync(sync);
              return;
            }
            const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
            if (state === gl.UNSIGNALED) {
              timeoutId = window.setTimeout(poll, 8);
            } else {
              gl.deleteSync(sync);
              timeoutId = window.setTimeout(() => {
                timeoutId = 0;
                if (!disposed) cb();
              }, 80);
            }
          };
          timeoutId = window.setTimeout(poll, 8);
          return;
        }
      }
      cb();
    };

    const tick = (now: number) => {
      rafId = 0;
      if (disposed || !isVisible) return;

      const dt = Math.max(0.001, Math.min((now - lastTime) / 1000, 0.05));
      lastTime = now;

      uniforms.uTime.value += dt;

      // Exponentially damped fluid mouse tracking
      const prevX = currentMouseX;
      const prevY = currentMouseY;
      currentMouseX = THREE.MathUtils.damp(currentMouseX, targetMouseX, 4.8, dt);
      currentMouseY = THREE.MathUtils.damp(currentMouseY, targetMouseY, 4.8, dt);
      const speed = Math.hypot(currentMouseX - prevX, currentMouseY - prevY) / Math.max(dt, 0.008);
      mouseEnergy = THREE.MathUtils.damp(mouseEnergy, Math.min(1.0, 0.22 + speed * 1.4), 5.5, dt);

      currentScroll = THREE.MathUtils.damp(currentScroll, targetScroll, 7.0, dt);

      uniforms.uMouse.value.set(currentMouseX, currentMouseY);
      uniforms.uMouseEnergy.value = mouseEnergy;
      uniforms.uScroll.value = currentScroll;

      renderer.render(scene, camera);

      if (prefersReducedMotion) return;

      if (isSoftwareGl) {
        afterDraw(() => {
          if (!disposed && isVisible) {
            rafId = requestAnimationFrame(tick);
          }
        });
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (disposed || prefersReducedMotion || rafId !== 0 || timeoutId !== 0) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    // Global mouse listener so hero text layers never block subtle liquid metal reactivity
    const onPointerMove = (e: PointerEvent) => {
      const rect = mountEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = 1.0 - (e.clientY - rect.top) / rect.height;
      targetMouseX = THREE.MathUtils.clamp(nx, 0.05, 0.95);
      targetMouseY = THREE.MathUtils.clamp(ny, 0.05, 0.95);
      if (prefersReducedMotion) {
        uniforms.uMouse.value.set(targetMouseX, targetMouseY);
        renderer.render(scene, camera);
      }
    };

    const onScroll = () => {
      const vh = Math.max(window.innerHeight, 1);
      targetScroll = THREE.MathUtils.clamp(window.scrollY / vh, 0, 1.5);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(320, Math.floor(entry.contentRect.width));
      const h = Math.max(320, Math.floor(entry.contentRect.height));
      renderer.setSize(w, h, false);
      uniforms.uResolution.value.set(w * dpr, h * dpr);
      renderer.render(scene, camera);
    });
    resizeObserver.observe(mountEl);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        isVisible = visible;
        if (visible && !prefersReducedMotion) {
          startLoop();
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(mountEl);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = 0;
      }
    };
    const onContextRestored = () => {
      renderer.render(scene, camera);
      startLoop();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored, false);

    // Render crisp initial sculptural frame immediately
    onScroll();
    currentScroll = targetScroll;
    uniforms.uScroll.value = currentScroll;
    renderer.render(scene, camera);

    if (!prefersReducedMotion) {
      startLoop();
    }

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (timeoutId) clearTimeout(timeoutId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  if (fallbackActive) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_72%_38%,rgba(190,198,214,0.22),rgba(232,76,30,0.14)_36%,#08080A_78%)]"
      />
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="liquid-metal-hero-canvas"
      data-shader-ready="true"
      aria-hidden="true"
      className="absolute inset-0 -z-10 h-full w-full overflow-hidden bg-[#08080A]"
    />
  );
}
