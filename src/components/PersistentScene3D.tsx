import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { useScroll, useMotionValueEvent } from 'framer-motion';

// Pre-allocated math objects for zero-GC animation ticks
const _vec3 = new THREE.Vector3();
const _dummy = new THREE.Object3D();

const NODE_COUNT = 240;

const StaticFallbackBackdrop: React.FC = () => (
  <div
    aria-hidden="true"
    className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    style={{
      background:
        'radial-gradient(ellipse 85% 65% at 50% 18%, rgba(53, 87, 125, 0.24) 0%, rgba(20, 30, 48, 0.92) 56%, #0a101d 100%)',
    }}
  >
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.14]"
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
    >
      <circle cx="600" cy="400" r="210" fill="none" stroke="#38BDF8" strokeWidth="0.75" />
      <circle cx="600" cy="400" r="300" fill="none" stroke="#F59E0B" strokeWidth="0.6" strokeDasharray="6 10" />
      <circle cx="600" cy="400" r="390" fill="none" stroke="#35577D" strokeWidth="0.75" />
    </svg>
  </div>
);

const PersistentScene3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [webglFailed, setWebglFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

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

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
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
    const isSoftwareGl = /swiftshader|llvmpipe|mesa/i.test(rendererString);

    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b1220, 0.028);

    const camera = new THREE.PerspectiveCamera(
      46,
      (container.clientWidth || window.innerWidth) / Math.max(1, container.clientHeight || window.innerHeight),
      0.1,
      140
    );
    camera.position.set(0, 0.4, 22);

    // Environment reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Lighting rig: cool sky hemisphere, warm amber key, cyan rim
    const hemiLight = new THREE.HemisphereLight(0x38bdf8, 0x0c1522, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf59e0b, 1.5);
    keyLight.position.set(9, 8, 10);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.15);
    rimLight.position.set(-10, -5, -8);
    scene.add(rimLight);

    // Sovereign Armillary & Lattice Core
    const armillaryGroup = new THREE.Group();
    armillaryGroup.position.set(0, 0, -2);
    scene.add(armillaryGroup);

    const disposables: Array<{ dispose: () => void }> = [];

    const ringOuterGeo = new THREE.TorusGeometry(6.6, 0.032, 16, 128);
    const ringOuterMat = new THREE.MeshStandardMaterial({
      color: 0x35577d,
      metalness: 0.78,
      roughness: 0.28,
      emissive: 0x10253f,
      emissiveIntensity: 0.4,
    });
    const ringOuter = new THREE.Mesh(ringOuterGeo, ringOuterMat);
    ringOuter.rotation.x = Math.PI * 0.28;
    armillaryGroup.add(ringOuter);
    disposables.push(ringOuterGeo, ringOuterMat);

    const ringMidGeo = new THREE.TorusGeometry(4.9, 0.026, 16, 112);
    const ringMidMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.85,
      roughness: 0.22,
      emissive: 0x78350f,
      emissiveIntensity: 0.35,
    });
    const ringMid = new THREE.Mesh(ringMidGeo, ringMidMat);
    ringMid.rotation.y = Math.PI * 0.34;
    ringMid.rotation.x = -Math.PI * 0.16;
    armillaryGroup.add(ringMid);
    disposables.push(ringMidGeo, ringMidMat);

    const ringInnerGeo = new THREE.TorusGeometry(3.25, 0.02, 14, 96);
    const ringInnerMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      metalness: 0.72,
      roughness: 0.25,
      emissive: 0x075985,
      emissiveIntensity: 0.5,
    });
    const ringInner = new THREE.Mesh(ringInnerGeo, ringInnerMat);
    ringInner.rotation.z = Math.PI * 0.22;
    armillaryGroup.add(ringInner);
    disposables.push(ringInnerGeo, ringInnerMat);

    // Geodesic wireframe core
    const icoGeo = new THREE.IcosahedronGeometry(1.95, 1);
    const icoWireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    const icoCore = new THREE.Mesh(icoGeo, icoWireMat);
    armillaryGroup.add(icoCore);
    disposables.push(icoGeo, icoWireMat);

    // Instanced constellation lattice nodes
    const nodeGeo = new THREE.OctahedronGeometry(0.065, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0x93c5fd,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.55,
      roughness: 0.3,
      metalness: 0.5,
    });
    const nodeField = new THREE.InstancedMesh(nodeGeo, nodeMat, NODE_COUNT);
    nodeField.frustumCulled = false;

    const nodePositions = new Float32Array(NODE_COUNT * 3);
    const nodeScales = new Float32Array(NODE_COUNT);

    for (let i = 0; i < NODE_COUNT; i++) {
      // Deterministic golden-angle helical constellation
      const t = (i + 0.5) / NODE_COUNT;
      const angle = i * 2.399963229728653;
      const radius = 5.5 + (i % 7) * 2.1 + Math.sin(i * 1.7) * 1.4;
      const x = Math.cos(angle) * radius;
      const y = (t - 0.5) * 24 + Math.cos(i * 0.9) * 1.2;
      const z = Math.sin(angle) * radius - 8;

      nodePositions[i * 3] = x;
      nodePositions[i * 3 + 1] = y;
      nodePositions[i * 3 + 2] = z;
      nodeScales[i] = 0.55 + (i % 5) * 0.28;

      _dummy.position.set(x, y, z);
      _dummy.scale.setScalar(nodeScales[i]);
      _dummy.updateMatrix();
      nodeField.setMatrixAt(i, _dummy.matrix);
    }
    nodeField.instanceMatrix.needsUpdate = true;
    scene.add(nodeField);
    disposables.push(nodeGeo, nodeMat);

    const handlePointerMove = (e: PointerEvent) => {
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
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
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

    const afterDraw = (cb: () => void) => {
      requestAnimationFrame(() => requestAnimationFrame(cb));
    };

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!contextLost) {
        elapsed += dt;
        const targetScroll = scrollProgressRef.current;
        smoothScroll = THREE.MathUtils.damp(smoothScroll, targetScroll, 4.5, dt);
        smoothPointerX = THREE.MathUtils.damp(smoothPointerX, pointerRef.current.x, 3.5, dt);
        smoothPointerY = THREE.MathUtils.damp(smoothPointerY, pointerRef.current.y, 3.5, dt);

        // Drive camera depth & gentle vantage arc from scroll
        const targetCamZ = 22 - smoothScroll * 7.5;
        const targetCamY = 0.4 - smoothScroll * 3.2 + smoothPointerY * 0.45;
        const targetCamX = Math.sin(smoothScroll * Math.PI) * 1.6 + smoothPointerX * 0.65;

        camera.position.set(targetCamX, targetCamY, targetCamZ);
        _vec3.set(0, -smoothScroll * 1.4, -2);
        camera.lookAt(_vec3);

        // Rotate Sovereign Armillary & Constellation with scroll + calm drift
        armillaryGroup.rotation.y = elapsed * 0.08 + smoothScroll * Math.PI * 1.35;
        armillaryGroup.rotation.x = Math.sin(elapsed * 0.12) * 0.08 + smoothScroll * 0.45;

        ringOuter.rotation.z = elapsed * 0.06 + smoothScroll * 0.9;
        ringMid.rotation.z = -elapsed * 0.09 - smoothScroll * 1.25;
        ringInner.rotation.x = elapsed * 0.14 + smoothScroll * 1.6;
        icoCore.rotation.y = -elapsed * 0.12;
        icoCore.rotation.x = elapsed * 0.07;

        nodeField.rotation.y = elapsed * 0.018 + smoothScroll * 0.55;
        nodeField.position.y = smoothScroll * 3.6;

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
          'radial-gradient(ellipse 85% 65% at 50% 14%, rgba(30, 51, 82, 0.5) 0%, rgba(20, 30, 48, 0.9) 55%, #090f1c 100%)',
      }}
    />
  );
};

export default PersistentScene3D;
