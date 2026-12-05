// src/components/AuroraBeam.tsx
// Sweeping aurora beam built from layered sheets of light
import React, { useEffect, useRef } from 'react';

export interface AuroraBeamProps {
  colorStops?: string[];
  beamColor?: string;
  glowColor?: string;
  secondaryColor?: string;
  speed?: number;
  amplitude?: number;
  beamWidth?: number;
  beamHeight?: number;
  layers?: number;
  angle?: number; // in degrees
  noiseIntensity?: number;
  noiseScale?: number;
  glowIntensity?: number;
  blend?: number;
  brightness?: number;
  dpr?: number;
  className?: string;
  style?: React.CSSProperties;
}

function hexToRgb(hex: string): [number, number, number] {
  let cleaned = hex.replace('#', '').trim();
  if (cleaned.length === 3) {
    cleaned = cleaned.split('').map((c) => c + c).join('');
  }
  const num = parseInt(cleaned, 16);
  if (isNaN(num)) return [0.13, 0.83, 0.93];
  return [
    ((num >> 16) & 255) / 255,
    ((num >> 8) & 255) / 255,
    (num & 255) / 255,
  ];
}

const VERTEX_SHADER = `
  attribute vec2 position;
  void main() {
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec3 u_beamColor;
  uniform vec3 u_glowColor;
  uniform vec3 u_secondaryColor;
  uniform float u_speed;
  uniform float u_amplitude;
  uniform float u_beamWidth;
  uniform float u_beamHeight;
  uniform float u_layers;
  uniform float u_angle;
  uniform float u_noiseIntensity;
  uniform float u_noiseScale;
  uniform float u_glowIntensity;
  uniform float u_blend;
  uniform float u_brightness;

  // Pseudo-random hash
  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  // 2D Value Noise
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  // Fractional Brownian Motion for atmospheric auroral flow
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.0 + vec2(100.0);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
    float t = u_time * u_speed;

    // Rotate space to beam angle
    float rad = u_angle * 0.0174532925; // deg to rad
    float cosA = cos(rad);
    float sinA = sin(rad);
    vec2 rUv = vec2(
      uv.x * cosA - uv.y * sinA,
      uv.x * sinA + uv.y * cosA
    );

    // Global sweeping oscillation across the canvas
    float sweep = sin(t * 0.35) * 0.28 + cos(t * 0.22) * 0.15;
    rUv.y += sweep;

    vec3 totalLight = vec3(0.0);
    float totalAlpha = 0.0;

    int numLayers = int(clamp(u_layers, 1.0, 6.0));

    // Render layered sheets of light
    for (int i = 0; i < 6; i++) {
      if (i >= numLayers) break;

      float fi = float(i);
      float layerRatio = fi / max(u_layers - 1.0, 1.0);

      // Layer offset & independent phase speed
      float layerSpeed = t * (0.8 + fi * 0.25) + fi * 1.73;
      float layerYOffset = (fi - (u_layers - 1.0) * 0.5) * 0.16 * u_beamWidth;

      // Layer undulating wave sheet
      float wave1 = sin(rUv.x * 2.8 + layerSpeed * 0.9) * 0.14 * u_amplitude;
      float wave2 = cos(rUv.x * 5.2 - layerSpeed * 0.6) * 0.08 * u_amplitude;
      float wave3 = sin(rUv.x * 9.1 + layerSpeed * 1.3) * 0.04 * u_amplitude;

      // FBM turbulence for curtain rippling
      vec2 nCoord = vec2(rUv.x * u_noiseScale * 0.8 + layerSpeed * 0.15, layerSpeed * 0.2 + fi);
      float turb = (fbm(nCoord) - 0.5) * 0.25 * u_noiseIntensity;

      float sheetCenter = layerYOffset + wave1 + wave2 + wave3 + turb;
      float dist = abs(rUv.y - sheetCenter);

      // Vertical curtain ray fluting (curtain folds that drift along the beam)
      float flutePhase = rUv.x * (18.0 + fi * 6.0) + sin(rUv.x * 4.0 + layerSpeed) * 3.0 + layerSpeed * 2.0;
      float flutes = 0.5 + 0.5 * sin(flutePhase);
      flutes = pow(flutes, 1.6); // Sharpen curtain folds

      // Sheet thickness and intensity profile
      float sheetWidth = (0.12 + fi * 0.04) * u_beamWidth;
      float sheetCore = exp(-pow(dist / sheetWidth, 1.8) * 3.5);
      float sheetGlow = exp(-dist * (6.0 - fi * 0.5)) * 0.6;

      float sheetIntensity = (sheetCore * (0.5 + 0.5 * flutes) + sheetGlow) * u_glowIntensity;

      // Vertical height falloff / beam envelope
      float envelope = smoothstep(1.3 * u_beamHeight, 0.0, abs(rUv.y));
      sheetIntensity *= envelope;

      // Layer color interpolation: blend between beamColor, secondaryColor, and glowColor
      float colorMixFactor = fract(layerRatio + sin(rUv.x * 2.0 + t * 0.3) * 0.25);
      vec3 layerColor = mix(u_beamColor, u_secondaryColor, colorMixFactor);
      layerColor = mix(layerColor, u_glowColor, 0.35 + 0.25 * sin(t * 0.5 + fi));

      // Boost intense core hot-spots with white/cyan highlights
      float hotCore = pow(sheetCore, 4.0) * 0.6;
      layerColor += vec3(hotCore * 0.6, hotCore * 0.8, hotCore);

      totalLight += layerColor * sheetIntensity * (1.0 / float(numLayers)) * 1.8;
      totalAlpha += sheetIntensity * 0.3;
    }

    // Soft atmospheric background glow around the entire aurora beam
    float ambientDist = length(rUv * vec2(0.8, 2.0));
    float ambientGlow = exp(-ambientDist * 2.2) * 0.3 * u_glowIntensity;
    totalLight += u_glowColor * ambientGlow;

    // Edge vignette to gracefully blend with outer container
    vec2 vUv = gl_FragCoord.xy / u_resolution.xy;
    float vig = vUv.x * (1.0 - vUv.x) * vUv.y * (1.0 - vUv.y) * 16.0;
    vig = clamp(pow(vig, 0.35), 0.0, 1.0);

    totalLight *= u_brightness * vig;
    totalAlpha = clamp(totalAlpha * u_blend * vig, 0.0, 1.0);

    gl_FragColor = vec4(totalLight, totalAlpha);
  }
`;

export const AuroraBeam: React.FC<AuroraBeamProps> = ({
  beamColor = '#22d3ee', // Electric Cyan
  glowColor = '#3b82f6', // Sapphire Blue
  secondaryColor = '#10b981', // Emerald Auroral Green
  speed = 0.45,
  amplitude = 1.1,
  beamWidth = 1.3,
  beamHeight = 1.2,
  layers = 4,
  angle = -22,
  noiseIntensity = 0.85,
  noiseScale = 2.4,
  glowIntensity = 1.6,
  blend = 0.8,
  brightness = 1.8,
  dpr = 1,
  className = '',
  style = {},
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl =
      canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'high-performance' }) ||
      (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);

    if (!gl) return;

    // Compile helper
    function compileShader(type: number, src: string): WebGLShader | null {
      if (!gl) return null;
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.warn('AuroraBeam shader compile err:', gl.getShaderInfoLog(s));
        gl.deleteShader(s);
        return null;
      }
      return s;
    }

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);

    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn('AuroraBeam link err:', gl.getProgramInfoLog(prog));
      return;
    }

    gl.useProgram(prog);

    // Full-screen quad
    const quadVerts = new Float32Array([
      -1, -1,
       1, -1,
      -1,  1,
      -1,  1,
       1, -1,
       1,  1,
    ]);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, quadVerts, gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(prog, 'position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    // Uniform locations
    const uRes = gl.getUniformLocation(prog, 'u_resolution');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uBeamCol = gl.getUniformLocation(prog, 'u_beamColor');
    const uGlowCol = gl.getUniformLocation(prog, 'u_glowColor');
    const uSecCol = gl.getUniformLocation(prog, 'u_secondaryColor');
    const uSpeed = gl.getUniformLocation(prog, 'u_speed');
    const uAmp = gl.getUniformLocation(prog, 'u_amplitude');
    const uBWidth = gl.getUniformLocation(prog, 'u_beamWidth');
    const uBHeight = gl.getUniformLocation(prog, 'u_beamHeight');
    const uLayers = gl.getUniformLocation(prog, 'u_layers');
    const uAngle = gl.getUniformLocation(prog, 'u_angle');
    const uNInt = gl.getUniformLocation(prog, 'u_noiseIntensity');
    const uNScale = gl.getUniformLocation(prog, 'u_noiseScale');
    const uGlowInt = gl.getUniformLocation(prog, 'u_glowIntensity');
    const uBlend = gl.getUniformLocation(prog, 'u_blend');
    const uBright = gl.getUniformLocation(prog, 'u_brightness');

    const beamRgb = hexToRgb(beamColor);
    const glowRgb = hexToRgb(glowColor);
    const secRgb = hexToRgb(secondaryColor);

    gl.uniform3f(uBeamCol, beamRgb[0], beamRgb[1], beamRgb[2]);
    gl.uniform3f(uGlowCol, glowRgb[0], glowRgb[1], glowRgb[2]);
    gl.uniform3f(uSecCol, secRgb[0], secRgb[1], secRgb[2]);
    gl.uniform1f(uSpeed, speed);
    gl.uniform1f(uAmp, amplitude);
    gl.uniform1f(uBWidth, beamWidth);
    gl.uniform1f(uBHeight, beamHeight);
    gl.uniform1f(uLayers, layers);
    gl.uniform1f(uAngle, angle);
    gl.uniform1f(uNInt, noiseIntensity);
    gl.uniform1f(uNScale, noiseScale);
    gl.uniform1f(uGlowInt, glowIntensity);
    gl.uniform1f(uBlend, blend);
    gl.uniform1f(uBright, brightness);

    let animationFrameId: number;
    const startTime = performance.now();

    function resize() {
      if (!canvas || !gl) return;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, dpr || 2.5);
      const targetW = Math.floor(width * pixelRatio);
      const targetH = Math.floor(height * pixelRatio);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
        gl.viewport(0, 0, targetW, targetH);
        gl.uniform2f(uRes, targetW, targetH);
      }
    }

    const resizeObserver = new ResizeObserver(() => {
      resize();
    });
    resizeObserver.observe(canvas);
    resize();

    // Enable blending for transparency
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    intersectionObserver.observe(canvas);

    function render(currentTime: number) {
      if (isVisible && gl) {
        const elapsed = (currentTime - startTime) * 0.001;
        gl.uniform1f(uTime, elapsed);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      animationFrameId = requestAnimationFrame(render);
    }

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      if (gl) {
        gl.deleteProgram(prog);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
        gl.deleteBuffer(vbo);
      }
    };
  }, [
    beamColor,
    glowColor,
    secondaryColor,
    speed,
    amplitude,
    beamWidth,
    beamHeight,
    layers,
    angle,
    noiseIntensity,
    noiseScale,
    glowIntensity,
    blend,
    brightness,
    dpr,
  ]);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full block pointer-events-none ${className}`}
      style={style}
    />
  );
};

export default AuroraBeam;
