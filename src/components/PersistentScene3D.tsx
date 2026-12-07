import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { useScroll, useMotionValueEvent } from 'framer-motion';
import { scrollCameraState } from '@/lib/scrollCamera';

// Pre-allocated math objects for zero-GC animation ticks
const _lookAt = new THREE.Vector3();
const _dummy = new THREE.Object3D();

const DESKTOP_NODE_COUNT = 240;
const MOBILE_NODE_COUNT = 72;

const StaticFallbackBackdrop: React.FC = () => (
  <div
    aria-hidden="true"
    className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    style={{
      background:
        'radial-gradient(ellipse 85% 65% at 50% 18%, rgba(53, 87, 125, 0.24) 0%, rgba(20, 30, 48, 0.94) 56%, #070b14 100%)',
    }}
  >
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.16]"
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
    >
      <circle cx="600" cy="400" r="210" fill="none" stroke="#38BDF8" strokeWidth="0.75" />
      <circle cx="600" cy="400" r="300" fill="none" stroke="#F5C518" strokeWidth="0.6" strokeDasharray="6 10" />
      <circle cx="600" cy="400" r="390" fill="none" stroke="#35577D" strokeWidth="0.75" />
    </svg>
  </div>
);

const PersistentScene3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const pathnameRef = useRef(location.pathname);
  const menuOpenRef = useRef(false);
  const scrollProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [webglFailed, setWebglFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    pathnameRef.current = location.pathname;
  }, [location.pathname]);

  useEffect(() => {
    const onMenuOpen = (e: Event) => {
      const custom = e as CustomEvent<boolean>;
      menuOpenRef.current = Boolean(custom.detail);
      if (menuOpenRef.current) {
        pointerRef.current.x = 0;
        pointerRef.current.y = 0;
      }
    };
    window.addEventListener('mostar:menu-open', onMenuOpen);
    return () => window.removeEventListener('mostar:menu-open', onMenuOpen);
  }, []);

  const { scrollYProgress } = useScroll();

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    scrollProgressRef.current = latest;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || webglFailed) return;
    const container = containerRef.current;
    if (!container) return;

    const initialMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !initialMobile,
        powerPreference: 'high-performance',
        alpha: true,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const gl = renderer.getContext();
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererString = debugInfo
      ? String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '')
      : String(gl.getParameter(gl.RENDERER) || '');
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererString);

    const getTargetPixelRatio = (mobile: boolean) => {
      if (isSoftwareGl) return 1;
      const dpr = window.devicePixelRatio || 1;
      return mobile ? Math.min(dpr, 1.25) : Math.min(dpr, 2);
    };

    renderer.setPixelRatio(getTargetPixelRatio(initialMobile));
    renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b1220, initialMobile ? 0.032 : 0.026);

    const camera = new THREE.PerspectiveCamera(
      initialMobile ? 52 : 46,
      (container.clientWidth || window.innerWidth) / Math.max(1, container.clientHeight || window.innerHeight),
      0.1,
      140
    );
    camera.position.set(0, 0.4, 22.5);

    // Environment reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Lighting rig: cool sky hemisphere, warm amber key, cyan rim
    const hemiLight = new THREE.HemisphereLight(0x38bdf8, 0x0c1522, 0.78);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf5c518, 1.55);
    keyLight.position.set(9, 8, 10);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.18);
    rimLight.position.set(-10, -5, -8);
    scene.add(rimLight);

    // Sovereign Armillary & Lattice Core
    const armillaryGroup = new THREE.Group();
    armillaryGroup.position.set(0, 0, -2);
    scene.add(armillaryGroup);

    const disposables: Array<{ dispose: () => void }> = [];
    const tubularSegmentsOuter = initialMobile ? 72 : 128;
    const tubularSegmentsMid = initialMobile ? 64 : 112;
    const tubularSegmentsInner = initialMobile ? 56 : 96;

    const ringOuterGeo = new THREE.TorusGeometry(6.8, 0.032, 14, tubularSegmentsOuter);
    const ringOuterMat = new THREE.MeshStandardMaterial({
      color: 0x35577d,
      metalness: 0.78,
      roughness: 0.28,
      emissive: 0x10253f,
      emissiveIntensity: 0.4,
      transparent: true,
      opacity: 1,
    });
    const ringOuter = new THREE.Mesh(ringOuterGeo, ringOuterMat);
    ringOuter.rotation.x = Math.PI * 0.28;
    armillaryGroup.add(ringOuter);
    disposables.push(ringOuterGeo, ringOuterMat);

    const ringMidGeo = new THREE.TorusGeometry(4.95, 0.026, 14, tubularSegmentsMid);
    const ringMidMat = new THREE.MeshStandardMaterial({
      color: 0xf5c518,
      metalness: 0.85,
      roughness: 0.22,
      emissive: 0x78350f,
      emissiveIntensity: 0.38,
      transparent: true,
      opacity: 1,
    });
    const ringMid = new THREE.Mesh(ringMidGeo, ringMidMat);
    ringMid.rotation.y = Math.PI * 0.34;
    ringMid.rotation.x = -Math.PI * 0.16;
    armillaryGroup.add(ringMid);
    disposables.push(ringMidGeo, ringMidMat);

    const ringInnerGeo = new THREE.TorusGeometry(3.25, 0.022, 12, tubularSegmentsInner);
    const ringInnerMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      metalness: 0.72,
      roughness: 0.25,
      emissive: 0x075985,
      emissiveIntensity: 0.5,
      transparent: true,
      opacity: 1,
    });
    const ringInner = new THREE.Mesh(ringInnerGeo, ringInnerMat);
    ringInner.rotation.z = Math.PI * 0.22;
    armillaryGroup.add(ringInner);
    disposables.push(ringInnerGeo, ringInnerMat);

    // Geodesic wireframe core
    const icoGeo = new THREE.IcosahedronGeometry(1.95, initialMobile ? 0 : 1);
    const icoWireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const icoCore = new THREE.Mesh(icoGeo, icoWireMat);
    armillaryGroup.add(icoCore);
    disposables.push(icoGeo, icoWireMat);

    // Instanced constellation lattice nodes spread in Z-depth for forward flight parallax
    const nodeGeo = new THREE.OctahedronGeometry(0.068, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0x93c5fd,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.55,
      roughness: 0.3,
      metalness: 0.5,
      transparent: true,
      opacity: 0.95,
    });
    const nodeField = new THREE.InstancedMesh(nodeGeo, nodeMat, DESKTOP_NODE_COUNT);
    nodeField.frustumCulled = false;
    nodeField.count = initialMobile ? MOBILE_NODE_COUNT : DESKTOP_NODE_COUNT;

    for (let i = 0; i < DESKTOP_NODE_COUNT; i++) {
      const t = (i + 0.5) / DESKTOP_NODE_COUNT;
      const angle = i * 2.399963229728653;
      const radius = 4.2 + (i % 7) * 2.1 + Math.sin(i * 1.7) * 1.3;
      const x = Math.cos(angle) * radius;
      const y = (t - 0.5) * 18 + Math.cos(i * 0.9) * 1.2;
      const z = -12 + t * 28 + Math.sin(angle) * 2.2;
      const scale = 0.55 + (i % 5) * 0.26;

      _dummy.position.set(x, y, z);
      _dummy.scale.setScalar(scale);
      _dummy.updateMatrix();
      nodeField.setMatrixAt(i, _dummy.matrix);
    }
    nodeField.instanceMatrix.needsUpdate = true;
    scene.add(nodeField);
    disposables.push(nodeGeo, nodeMat);

    let isMobileViewport = initialMobile;

    const handlePointerMove = (e: PointerEvent) => {
      if (menuOpenRef.current || isMobileViewport) return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pointerRef.current.x = (e.clientX / w - 0.5) * 2;
      pointerRef.current.y = -(e.clientY / h - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = Math.max(1, container.clientHeight || window.innerHeight);
      isMobileViewport = w < 768;
      nodeField.count = isMobileViewport ? MOBILE_NODE_COUNT : DESKTOP_NODE_COUNT;
      camera.fov = isMobileViewport ? 52 : 46;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(getTargetPixelRatio(isMobileViewport));
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let contextLost = false;
    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const onContextRestored = () => {
      contextLost = false;
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    let rafId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;
    let smoothScroll = scrollProgressRef.current;
    let smoothPointerX = 0;
    let smoothPointerY = 0;
    let smoothCamX = 0;
    let smoothCamY = 0.4;
    let smoothCamZ = 22.5;
    let smoothLookX = 0;
    let smoothLookY = 0;
    let smoothLookZ = -2;
    let smoothIntensity = pathnameRef.current === '/' ? 1.0 : 0.4;

    const afterDraw = (cb: () => void) => {
      const gl2 = renderer.getContext() as WebGL2RenderingContext;
      const sync = typeof gl2.fenceSync === 'function' ? gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl2.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl2.deleteSync(sync);
          return;
        }
        const state = sync ? gl2.getSyncParameter(sync, gl2.SYNC_STATUS) : gl2.SIGNALED;
        if (sync && state === gl2.UNSIGNALED) {
          rafId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl2.deleteSync(sync);
          rafId = window.setTimeout(cb, 80);
        }
      };
      rafId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!contextLost) {
        elapsed += dt;
        const usePath = scrollCameraState.active && pathnameRef.current === '/';
        const targetScroll = usePath ? scrollCameraState.progress : scrollProgressRef.current;
        const targetIntensity = usePath
          ? scrollCameraState.intensity
          : pathnameRef.current === '/' && targetScroll < 0.14
            ? 1.0
            : 0.4;

        smoothIntensity = THREE.MathUtils.damp(smoothIntensity, targetIntensity, 4.5, dt);
        const mobileDim = isMobileViewport ? 0.78 : 1.0;

        ringOuterMat.opacity = smoothIntensity * mobileDim;
        ringMidMat.opacity = smoothIntensity * mobileDim;
        ringInnerMat.opacity = smoothIntensity * mobileDim;
        icoWireMat.opacity = 0.22 * smoothIntensity * mobileDim;
        nodeMat.opacity = 0.92 * smoothIntensity * mobileDim;

        smoothScroll = THREE.MathUtils.damp(smoothScroll, targetScroll, 5.0, dt);

        const pointerScale = isMobileViewport ? 0.15 : 1.0;
        const targetPtrX = menuOpenRef.current ? 0 : pointerRef.current.x * pointerScale;
        const targetPtrY = menuOpenRef.current ? 0 : pointerRef.current.y * pointerScale;
        smoothPointerX = THREE.MathUtils.damp(smoothPointerX, targetPtrX, 3.5, dt);
        smoothPointerY = THREE.MathUtils.damp(smoothPointerY, targetPtrY, 3.5, dt);

        const desiredCamX = usePath
          ? scrollCameraState.x + smoothPointerX * 0.55
          : Math.sin(smoothScroll * Math.PI) * 1.4 + smoothPointerX * 0.55;
        const desiredCamY = usePath
          ? scrollCameraState.y + smoothPointerY * 0.35
          : 0.4 - smoothScroll * 2.8 + smoothPointerY * 0.35;
        const desiredCamZ = usePath
          ? scrollCameraState.z
          : 22.5 - smoothScroll * 8.5;

        const desiredLookX = usePath ? scrollCameraState.lookX : 0;
        const desiredLookY = usePath ? scrollCameraState.lookY : -smoothScroll * 1.2;
        const desiredLookZ = usePath ? scrollCameraState.lookZ : -2;

        smoothCamX = THREE.MathUtils.damp(smoothCamX, desiredCamX, 5.5, dt);
        smoothCamY = THREE.MathUtils.damp(smoothCamY, desiredCamY, 5.5, dt);
        smoothCamZ = THREE.MathUtils.damp(smoothCamZ, desiredCamZ, 5.5, dt);
        smoothLookX = THREE.MathUtils.damp(smoothLookX, desiredLookX, 5.5, dt);
        smoothLookY = THREE.MathUtils.damp(smoothLookY, desiredLookY, 5.5, dt);
        smoothLookZ = THREE.MathUtils.damp(smoothLookZ, desiredLookZ, 5.5, dt);

        camera.position.set(smoothCamX, smoothCamY, smoothCamZ);
        _lookAt.set(smoothLookX, smoothLookY, smoothLookZ);
        camera.lookAt(_lookAt);

        // Rotate Sovereign Armillary & Constellation along the scroll flight
        armillaryGroup.rotation.y = elapsed * 0.075 + smoothScroll * Math.PI * 1.4;
        armillaryGroup.rotation.x = Math.sin(elapsed * 0.12) * 0.08 + smoothScroll * 0.42;

        ringOuter.rotation.z = elapsed * 0.055 + smoothScroll * 0.95;
        ringMid.rotation.z = -elapsed * 0.085 - smoothScroll * 1.3;
        ringInner.rotation.x = elapsed * 0.13 + smoothScroll * 1.65;
        icoCore.rotation.y = -elapsed * 0.11;
        icoCore.rotation.x = elapsed * 0.065;

        nodeField.rotation.y = elapsed * 0.016 + smoothScroll * 0.55;

        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    if (isSoftwareGl) {
      afterDraw(tick);
    } else {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      for (const item of disposables) {
        item.dispose();
      }
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion, webglFailed]);

  if (reducedMotion || webglFailed) {
    return <StaticFallbackBackdrop />;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
      style={{
        background:
          'radial-gradient(ellipse 85% 65% at 50% 14%, rgba(30, 51, 82, 0.52) 0%, rgba(16, 25, 42, 0.92) 55%, #070b14 100%)',
      }}
    />
  );
};

export default PersistentScene3D;
