'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Eye,
  Flashlight,
  Layers,
  RotateCcw,
  Sun,
} from 'lucide-react';
import { LOADOUT_PRESETS, type LoadoutPreset } from '@/lib/forge';
import { buildOlympicBarbellRig, type OlympicBarbellRig } from '@/components/three/barbellModel';
import { useConcierge } from '@/components/providers/ConciergeProvider';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

type CameraViewId = 'hero' | 'knurl' | 'plate' | 'exploded';
type StudioLightMode = 'forge' | 'dawn' | 'flashlight';

interface CameraPreset {
  id: CameraViewId;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}

const CAMERA_PRESETS: CameraPreset[] = [
  { id: 'hero', label: 'Hero 3/4', position: [2.25, 1.38, 3.05], target: [0, 0.34, 0] },
  { id: 'knurl', label: 'Knurling', position: [0.35, 0.72, 1.15], target: [0.22, 0.44, 0] },
  { id: 'plate', label: 'Plate Face', position: [2.38, 0.54, 0.46], target: [1.02, 0.44, 0] },
  { id: 'exploded', label: 'Exploded', position: [0.35, 1.95, 3.65], target: [0, 0.38, 0] },
];

export function IronForgeStage() {
  const { openConcierge } = useConcierge();
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const rigRef = useRef<OlympicBarbellRig | null>(null);
  const requestRenderRef = useRef<(() => void) | null>(null);
  const setCameraViewRef = useRef<((id: CameraViewId) => void) | null>(null);
  const setLightModeRef = useRef<((mode: StudioLightMode) => void) | null>(null);

  const [selectedPreset, setSelectedPreset] = useState<LoadoutPreset>(LOADOUT_PRESETS[2]);
  const [cameraView, setCameraView] = useState<CameraViewId>('hero');
  const [exploded, setExploded] = useState(false);
  const [lightMode, setLightMode] = useState<StudioLightMode>('forge');
  const [dockExpanded, setDockExpanded] = useState(true);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Sync preset selection to Three.js rig
  useEffect(() => {
    if (rigRef.current) {
      rigRef.current.setPreset(selectedPreset);
      requestRenderRef.current?.();
    }
  }, [selectedPreset]);

  // Sync exploded assembly toggle
  useEffect(() => {
    if (rigRef.current) {
      rigRef.current.setExploded(exploded);
      requestRenderRef.current?.();
    }
  }, [exploded]);

  // Sync studio lighting mode (Forge / Dawn 6 AM / Flashlight Beam)
  useEffect(() => {
    setLightModeRef.current?.(lightMode);
  }, [lightMode]);

  useEffect(() => {
    const mountEl = canvasMountRef.current;
    if (!mountEl) return;

    // Detect software WebGL cleanly before configuring renderer cost
    let isSoftwareGl = false;
    try {
      const probeCanvas = document.createElement('canvas');
      const probeGl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
      if (probeGl) {
        const dbg = probeGl.getExtension('WEBGL_debug_renderer_info');
        const rendererStr = dbg
          ? String(probeGl.getParameter(dbg.UNMASKED_RENDERER_WEBGL))
          : String(probeGl.getParameter(probeGl.RENDERER));
        isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
      }
    } catch {
      isSoftwareGl = false;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      queueMicrotask(() => setWebglUnavailable(true));
      return;
    }

    const gl = renderer.getContext();
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(mountEl.clientWidth || 800, mountEl.clientHeight || 520);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x150d10, 1);

    mountEl.innerHTML = '';
    mountEl.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgColor = new THREE.Color(0x150d10);
    const fogColor = new THREE.Color(0x150d10);
    scene.background = bgColor;
    scene.fog = new THREE.FogExp2(fogColor.getHex(), 0.165);

    // RoomEnvironment studio reflections via PMREMGenerator (always active on every device)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.88;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(
      36,
      (mountEl.clientWidth || 800) / (mountEl.clientHeight || 520),
      0.1,
      40
    );
    camera.position.set(2.25, 1.38, 3.05);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.34, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 1.05;
    controls.maxDistance = 5.4;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.update();

    // 3-Point Warm/Cool Studio Forge Lighting
    const hemiLight = new THREE.HemisphereLight(0xd9e4f5, 0x241d17, 0.62);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff0dc, 2.3);
    keyLight.position.set(3.8, 5.2, 3.2);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 14;
      keyLight.shadow.camera.left = -2.4;
      keyLight.shadow.camera.right = 2.4;
      keyLight.shadow.camera.top = 2.2;
      keyLight.shadow.camera.bottom = -2.2;
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xb84a5e, 1.85);
    rimLight.position.set(-3.4, 2.2, -3.5);
    scene.add(rimLight);

    // Interactive 3D Flashlight SpotLight (tracks pointer across knurling & plates)
    const flashSpot = new THREE.SpotLight(0xffe7c8, 0, 10, Math.PI / 7, 0.65, 1.2);
    flashSpot.position.set(0, 2.1, 2.6);
    scene.add(flashSpot);
    scene.add(flashSpot.target);

    // Deep matte Smoked Oxblood studio floor seamlessly dissolving into horizon fog
    const studioFloorGeo = new THREE.PlaneGeometry(34, 34);
    const studioFloorMat = new THREE.MeshStandardMaterial({
      color: 0x10090c,
      roughness: 0.96,
      metalness: 0.03,
    });
    const studioFloor = new THREE.Mesh(studioFloorGeo, studioFloorMat);
    studioFloor.rotation.x = -Math.PI / 2;
    studioFloor.position.y = -0.084;
    studioFloor.receiveShadow = true;
    scene.add(studioFloor);

    // Build Composite 10-part Olympic Barbell Rig
    const rig = buildOlympicBarbellRig();
    rigRef.current = rig;
    scene.add(rig.root);

    // Pre-warm shaders once on hardware GPU (skip on software WebGL)
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pre-allocated scratch vectors & colors for zero-GC render loop
    const goalPos = new THREE.Vector3(2.25, 1.38, 3.05);
    const goalTarget = new THREE.Vector3(0, 0.34, 0);
    const targetBg = new THREE.Color(0x150d10);
    const targetKeyColor = new THREE.Color(0xfff0dc);
    const targetRimColor = new THREE.Color(0xb84a5e);

    let cameraAnimating = false;
    let activeLightMode: StudioLightMode = 'forge';
    let pointerNormX = 0;
    let pointerNormY = 0;

    let rafId = 0;
    let timeoutId = 0;
    let disposed = false;
    let lastTime = performance.now();

    // Software-WebGL-safe afterDraw using WebGL2 fenceSync + breathing pause
    const afterDraw = (cb: () => void) => {
      if (isSoftwareGl && typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext) {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (sync) {
          gl.flush();
          const poll = () => {
            if (disposed) {
              gl.deleteSync(sync);
              return;
            }
            const status = gl.clientWaitSync(sync, 0, 0);
            if (status === gl.ALREADY_SIGNALED || status === gl.CONDITION_SATISFIED) {
              gl.deleteSync(sync);
              timeoutId = window.setTimeout(() => {
                timeoutId = 0;
                if (!disposed) cb();
              }, 80);
            } else {
              timeoutId = window.setTimeout(poll, 16);
            }
          };
          timeoutId = window.setTimeout(poll, 16);
          return;
        }
      }
      cb();
    };

    const scheduleFrame = () => {
      if (disposed || rafId !== 0 || timeoutId !== 0) return;
      rafId = requestAnimationFrame(tick);
    };

    const tick = (now: number) => {
      rafId = 0;
      if (disposed) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      let needsMore = rig.update(dt);

      // Damped camera preset glide
      if (cameraAnimating) {
        if (prefersReducedMotion) {
          camera.position.copy(goalPos);
          controls.target.copy(goalTarget);
          cameraAnimating = false;
        } else {
          camera.position.x = THREE.MathUtils.damp(camera.position.x, goalPos.x, 7.5, dt);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, goalPos.y, 7.5, dt);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, goalPos.z, 7.5, dt);
          controls.target.x = THREE.MathUtils.damp(controls.target.x, goalTarget.x, 7.5, dt);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, goalTarget.y, 7.5, dt);
          controls.target.z = THREE.MathUtils.damp(controls.target.z, goalTarget.z, 7.5, dt);
          if (
            camera.position.distanceTo(goalPos) < 0.008 &&
            controls.target.distanceTo(goalTarget) < 0.008
          ) {
            cameraAnimating = false;
          } else {
            needsMore = true;
          }
        }
      }

      // Smoothly interpolate studio atmosphere (Forge / Dawn 6 AM / Flashlight)
      const targetSpotIntensity = activeLightMode === 'flashlight' ? 7.8 : 0;
      const targetKeyIntensity =
        activeLightMode === 'flashlight' ? 0.3 : activeLightMode === 'dawn' ? 2.75 : 2.3;
      const targetHemiIntensity =
        activeLightMode === 'flashlight' ? 0.14 : activeLightMode === 'dawn' ? 0.92 : 0.62;
      const targetEnvIntensity =
        activeLightMode === 'flashlight' ? 0.24 : activeLightMode === 'dawn' ? 1.05 : 0.88;

      if (activeLightMode === 'dawn') {
        targetBg.setHex(0x211519);
        targetKeyColor.setHex(0xffd8b0);
        targetRimColor.setHex(0x9d7e60);
      } else {
        targetBg.setHex(0x150d10);
        targetKeyColor.setHex(0xfff0dc);
        targetRimColor.setHex(0xb84a5e);
      }

      const colorStep = Math.min(1, dt * 6);
      bgColor.lerp(targetBg, colorStep);
      (scene.fog as THREE.FogExp2).color.copy(bgColor);
      keyLight.color.lerp(targetKeyColor, colorStep);
      rimLight.color.lerp(targetRimColor, colorStep);

      flashSpot.intensity = THREE.MathUtils.damp(flashSpot.intensity, targetSpotIntensity, 9, dt);
      keyLight.intensity = THREE.MathUtils.damp(keyLight.intensity, targetKeyIntensity, 9, dt);
      hemiLight.intensity = THREE.MathUtils.damp(hemiLight.intensity, targetHemiIntensity, 9, dt);
      scene.environmentIntensity = THREE.MathUtils.damp(
        scene.environmentIntensity,
        targetEnvIntensity,
        9,
        dt
      );

      if (activeLightMode === 'flashlight') {
        const tx = pointerNormX * 1.45;
        const ty = 0.45 + pointerNormY * 0.48;
        flashSpot.target.position.x = THREE.MathUtils.damp(flashSpot.target.position.x, tx, 12, dt);
        flashSpot.target.position.y = THREE.MathUtils.damp(flashSpot.target.position.y, ty, 12, dt);
        flashSpot.position.x = THREE.MathUtils.damp(flashSpot.position.x, tx * 0.85, 10, dt);
        flashSpot.position.y = THREE.MathUtils.damp(
          flashSpot.position.y,
          1.85 + pointerNormY * 0.35,
          10,
          dt
        );
        flashSpot.target.updateMatrixWorld();
      }

      if (
        Math.abs(flashSpot.intensity - targetSpotIntensity) > 0.04 ||
        Math.abs(keyLight.intensity - targetKeyIntensity) > 0.03
      ) {
        needsMore = true;
      }

      const controlsDamping = controls.update();
      if (controlsDamping) {
        needsMore = true;
      }

      renderer.render(scene, camera);

      if (needsMore) {
        afterDraw(() => {
          if (!disposed) scheduleFrame();
        });
      }
    };

    requestRenderRef.current = scheduleFrame;

    setCameraViewRef.current = (id: CameraViewId) => {
      const preset = CAMERA_PRESETS.find((p) => p.id === id) || CAMERA_PRESETS[0];
      goalPos.set(preset.position[0], preset.position[1], preset.position[2]);
      goalTarget.set(preset.target[0], preset.target[1], preset.target[2]);
      cameraAnimating = true;
      scheduleFrame();
    };

    setLightModeRef.current = (mode: StudioLightMode) => {
      activeLightMode = mode;
      scheduleFrame();
    };

    const onControlStart = () => {
      cameraAnimating = false;
      setIsDragging(true);
      scheduleFrame();
    };
    const onControlChange = () => scheduleFrame();
    const onControlEnd = () => {
      setIsDragging(false);
      scheduleFrame();
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('change', onControlChange);
    controls.addEventListener('end', onControlEnd);

    const onPointerMove = (e: PointerEvent) => {
      if (activeLightMode !== 'flashlight') return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNormX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNormY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      scheduleFrame();
    };
    renderer.domElement.addEventListener('pointermove', onPointerMove, { passive: true });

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
    const onContextRestored = () => scheduleFrame();
    renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored, false);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(300, Math.floor(entry.contentRect.width));
      const h = Math.max(320, Math.floor(entry.contentRect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      scheduleFrame();
    });
    resizeObserver.observe(mountEl);

    // Render crisp initial frame immediately
    renderer.render(scene, camera);

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (timeoutId) clearTimeout(timeoutId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('change', onControlChange);
      controls.removeEventListener('end', onControlEnd);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      controls.dispose();
      rig.dispose();
      studioFloorGeo.dispose();
      studioFloorMat.dispose();
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
      rigRef.current = null;
      requestRenderRef.current = null;
      setCameraViewRef.current = null;
      setLightModeRef.current = null;
    };
  }, []);

  const handleCameraPreset = (id: CameraViewId) => {
    setCameraView(id);
    if (id === 'exploded') {
      setExploded(true);
    } else {
      setExploded(false);
    }
    setCameraViewRef.current?.(id);
    trackEvent('forge_camera_view', { view: id });
  };

  const handleToggleExploded = () => {
    setExploded((prev) => {
      const next = !prev;
      setCameraView(next ? 'exploded' : 'hero');
      setCameraViewRef.current?.(next ? 'exploded' : 'hero');
      return next;
    });
  };

  return (
    <section
      id="iron-forge"
      aria-labelledby="iron-forge-heading"
      data-preset={selectedPreset.id}
      className="relative bg-[var(--surface-950)] text-[var(--text-primary)] py-24 lg:py-32 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Editorial Chapter Header */}
        <div className="flex flex-col gap-6 pb-12 lg:flex-row lg:items-end lg:justify-between border-b border-white/10">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
              02 · Interactive 3D Iron Studio
            </p>
            <h2
              id="iron-forge-heading"
              className="mt-4 font-display font-normal leading-[0.95] tracking-[-0.025em] text-[clamp(2.7rem,5.1vw,4.7rem)] text-[var(--text-primary)]"
            >
              Load the bar. Inspect{' '}
              <em className="italic font-normal text-[var(--accent)]">calibrated</em> iron.
            </h2>
          </div>

          <p className="max-w-[40ch] text-sm sm:text-[15px] text-[var(--text-secondary)] leading-[1.7]">
            Drag to orbit our IPF-spec knurled Olympic barbell and competition plates in real-time
            3D. Select your working weight below to preview your coaching track at SYRO Innovative
            Fitness.
          </p>
        </div>

        {/* Main 3D Stage — Zero backdrop-filter over WebGL canvas */}
        <div className="relative mt-8 border border-white/12 bg-[var(--surface-950)]">
          <div className="relative h-[440px] sm:h-[540px] lg:h-[600px] w-full overflow-hidden">
            {webglUnavailable ? (
              <div className="flex h-full w-full flex-col items-center justify-center bg-[var(--surface-900)] p-8 text-center">
                <div className="font-mono text-xs text-[var(--accent)] tabular-nums">
                  Calibrated Olympic Loadout · {selectedPreset.totalKg} kg
                </div>
                <p className="mt-3 font-display text-4xl font-semibold">{selectedPreset.title}</p>
                <p className="mt-2 max-w-md text-sm text-[var(--text-secondary)]">
                  {selectedPreset.coachNote}
                </p>
              </div>
            ) : (
              <div
                ref={canvasMountRef}
                data-testid="iron-forge-canvas"
                data-cursor="DRAG 3D"
                aria-label="Interactive 3D Olympic barbell with calibrated competition plates"
                className={cn(
                  'h-full w-full touch-none select-none',
                  isDragging ? 'cursor-grabbing' : 'cursor-grab'
                )}
              />
            )}

            {/* Top-Left Solid Matte HUD Readout (zero backdrop-blur over WebGL) */}
            <div className="pointer-events-none absolute top-4 left-4 sm:top-6 sm:left-6 z-10 border border-white/14 bg-[#150D10]/94 px-4 py-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                Loaded Barbell
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-display text-4xl sm:text-5xl font-light leading-none text-[var(--text-primary)] tabular-nums">
                  {selectedPreset.totalKg}
                </span>
                <span className="font-mono text-xs font-semibold text-[var(--accent)]">kg</span>
              </div>
              <div className="mt-1 font-mono text-[11px] text-[var(--text-secondary)] tabular-nums">
                20 kg bar + ({selectedPreset.platesPerSide.join(' + ')}) kg / side
              </div>
            </div>

            {/* Top-Right Quiet Unboxed Interaction Cue */}
            <div className="pointer-events-none absolute top-5 right-5 sm:top-7 sm:right-7 z-10 hidden sm:flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.20em] text-[#F4EFE6]/68">
              <Eye className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>
                {lightMode === 'flashlight'
                  ? 'Sweep cursor to inspect knurling'
                  : 'Drag to orbit · Scroll to zoom'}
              </span>
            </div>

            {/* Flush Bottom Control Dock (Zero Viewport Bleed Underneath) */}
            <div className="absolute inset-x-0 bottom-0 z-10">
              <div className="border-t border-white/14 bg-[#150D10]/96">
                <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-white/10">
                  <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                    <span className="font-semibold text-[var(--text-primary)]">
                      {selectedPreset.title}
                    </span>
                    <span className="hidden md:inline opacity-40" aria-hidden="true">
                      ·
                    </span>
                    <span className="hidden md:inline">{selectedPreset.programMatch}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setDockExpanded((v) => !v)}
                    aria-expanded={dockExpanded}
                    className="inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>{dockExpanded ? 'Hide Controls' : 'Show Controls'}</span>
                    {dockExpanded ? (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {dockExpanded && (
                  <div className="flex flex-col gap-3 p-3.5 lg:flex-row lg:items-center lg:justify-between">
                    {/* Plate Weight Loadout Selector */}
                    <div
                      className="flex flex-wrap items-center gap-1.5"
                      role="group"
                      aria-label="Barbell weight presets"
                    >
                      <span className="mr-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                        Weight:
                      </span>
                      {LOADOUT_PRESETS.map((preset) => {
                        const active = preset.id === selectedPreset.id;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => {
                              setSelectedPreset(preset);
                              trackEvent('forge_weight_select', { weight_kg: preset.totalKg });
                            }}
                            aria-pressed={active}
                            className={cn(
                              'h-8 rounded-full px-3.5 font-mono text-[11px] font-semibold tabular-nums transition-colors border whitespace-nowrap cursor-pointer',
                              active
                                ? 'border-[#F4EFE6] bg-[#F4EFE6] text-[#150D10]'
                                : 'border-white/15 bg-[#1E1317] text-[var(--text-primary)] hover:border-[var(--accent)]'
                            )}
                          >
                            {preset.totalKg} kg
                          </button>
                        );
                      })}
                    </div>

                    {/* Camera Angles + Exploded + Dawn/Flashlight Lighting Controls */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {CAMERA_PRESETS.slice(0, 3).map((preset) => {
                        const active = cameraView === preset.id && !exploded;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => handleCameraPreset(preset.id)}
                            className={cn(
                              'h-8 rounded-full px-3.5 text-[11px] font-medium transition-colors border whitespace-nowrap cursor-pointer',
                              active
                                ? 'border-[var(--accent)] text-[#F4EFE6] bg-white/10'
                                : 'border-white/15 text-[var(--text-secondary)] hover:text-[#F4EFE6] hover:border-white/35'
                            )}
                          >
                            {preset.label}
                          </button>
                        );
                      })}

                      <button
                        type="button"
                        onClick={handleToggleExploded}
                        aria-pressed={exploded}
                        className={cn(
                          'inline-flex h-8 rounded-full items-center gap-1.5 px-3.5 text-[11px] font-medium transition-colors border whitespace-nowrap cursor-pointer',
                          exploded
                            ? 'border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent)]'
                            : 'border-white/15 text-[var(--text-secondary)] hover:text-[#F4EFE6] hover:border-white/35'
                        )}
                      >
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Explode</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setLightMode((m) => (m === 'dawn' ? 'forge' : 'dawn'))
                        }
                        aria-pressed={lightMode === 'dawn'}
                        className={cn(
                          'inline-flex h-8 rounded-full items-center gap-1.5 px-3.5 text-[11px] font-medium transition-colors border whitespace-nowrap cursor-pointer',
                          lightMode === 'dawn'
                            ? 'border-[var(--accent)] bg-[var(--accent)]/18 text-[var(--accent)]'
                            : 'border-white/15 text-[var(--text-secondary)] hover:text-[#F4EFE6] hover:border-white/35'
                        )}
                      >
                        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>6 AM Dawn</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setLightMode((m) => (m === 'flashlight' ? 'forge' : 'flashlight'))
                        }
                        aria-pressed={lightMode === 'flashlight'}
                        className={cn(
                          'inline-flex h-8 rounded-full items-center gap-1.5 px-3.5 text-[11px] font-medium transition-colors border whitespace-nowrap cursor-pointer',
                          lightMode === 'flashlight'
                            ? 'border-[#F4EFE6] bg-[#F4EFE6] text-[#150D10]'
                            : 'border-white/15 text-[var(--text-secondary)] hover:text-[#F4EFE6] hover:border-white/35'
                        )}
                      >
                        <Flashlight className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Flashlight</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setExploded(false);
                          setLightMode('forge');
                          handleCameraPreset('hero');
                        }}
                        aria-label="Reset 3D camera view"
                        className="inline-flex h-8 w-8 rounded-full items-center justify-center border border-white/15 text-[var(--text-secondary)] hover:text-[#F4EFE6] hover:border-white/35 transition-colors cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Conversion Bar — Connects 3D Play Directly to Trial Bookings */}
          <div className="grid grid-cols-1 gap-5 border-t border-white/10 bg-[#1E1317] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[var(--accent)]">
                Recommended Floor Track · {selectedPreset.programMatch}
              </div>
              <p className="mt-2 text-sm sm:text-base text-[var(--text-primary)]/90 leading-relaxed">
                {selectedPreset.coachNote}
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <button
                type="button"
                onClick={() => {
                  trackEvent('cta_click', {
                    location: 'iron_forge_3d',
                    preset: selectedPreset.id,
                  });
                  openConcierge({ source: `iron_forge_${selectedPreset.id}` });
                }}
                className="group inline-flex h-12 w-full lg:w-auto items-center justify-center gap-2 rounded-full bg-[#F4EFE6] px-7 text-xs font-semibold uppercase tracking-[0.14em] text-[#150D10] hover:bg-[var(--accent)] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Train This Track Free</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
