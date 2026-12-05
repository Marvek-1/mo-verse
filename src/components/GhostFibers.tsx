import React, { useEffect, useRef } from 'react';

export interface GhostFibersProps {
  lineColor?: string;
  glowColor?: string;
  speed?: number;
  scale?: number;
  rotation?: number;
  rotationSpeed?: number;
  layers?: number;
  waveAmplitude?: number;
  waveFrequency?: number;
  waveSpeed?: number;
  layerSpeed?: number;
  twist?: number;
  twistFrequency?: number;
  twistSpeed?: number;
  lineFrequency?: number;
  lineSpacing?: number;
  lineSharpness?: number;
  glowFalloff?: number;
  glowIntensity?: number;
  brightness?: number;
  blueBoost?: number;
  vignette?: number;
  grain?: number;
  dpr?: number;
  fps?: number;
  paused?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

function hexToRgb(hex: string): [number, number, number] {
  let cleaned = hex.replace('#', '').trim();
  if (cleaned.length === 3) {
    cleaned = cleaned.split('').map((c) => c + c).join('');
  }
  const num = parseInt(cleaned, 16);
  if (isNaN(num)) return [0.9, 0.7, 0.1];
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
  uniform vec3 u_lineColor;
  uniform vec3 u_glowColor;
  uniform float u_speed;
  uniform float u_scale;
  uniform float u_rotation;
  uniform float u_rotationSpeed;
  uniform float u_layers;
  uniform float u_waveAmplitude;
  uniform float u_waveFrequency;
  uniform float u_waveSpeed;
  uniform float u_layerSpeed;
  uniform float u_twist;
  uniform float u_twistFrequency;
  uniform float u_twistSpeed;
  uniform float u_lineFrequency;
  uniform float u_lineSpacing;
  uniform float u_lineSharpness;
  uniform float u_glowFalloff;
  uniform float u_glowIntensity;
  uniform float u_brightness;
  uniform float u_blueBoost;
  uniform float u_vignette;
  uniform float u_grain;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.y, u_resolution.x);

    // Master rotation
    float rotAngle = u_rotation + u_time * u_rotationSpeed * 0.1;
    float cosR = cos(rotAngle);
    float sinR = sin(rotAngle);
    mat2 rotMat = mat2(cosR, -sinR, sinR, cosR);
    uv = rotMat * uv;

    vec2 p = uv * u_scale;

    float totalLine = 0.0;
    float totalGlow = 0.0;

    // Cumulative layered fibers
    for (int i = 0; i < 10; i++) {
      if (float(i) >= u_layers) break;
      float fi = float(i);
      float layerTime = u_time * (u_speed + fi * u_layerSpeed);

      vec2 coord = p;

      // Recursive sinusoidal wave displacement
      float wave = sin(coord.y * u_waveFrequency + layerTime * u_waveSpeed + fi * 1.5707963) * u_waveAmplitude;
      coord.x += wave;

      // Radial twist distortion
      float r = length(coord);
      float twistAngle = sin(r * u_twistFrequency - layerTime * u_twistSpeed) * u_twist;
      float cTw = cos(twistAngle);
      float sTw = sin(twistAngle);
      coord = mat2(cTw, -sTw, sTw, cTw) * coord;

      // Waveform frequency mapping
      float lineCoord = (coord.x + fi * u_lineSpacing * 0.25) * u_lineFrequency;
      float pattern = abs(sin(lineCoord));

      // Crisp fiber core
      float line = pow(clamp(1.0 - pattern, 0.0, 1.0), u_lineSharpness);

      // Atmospheric luminous band
      float glow = exp(-pattern * (u_glowFalloff * 0.5)) * u_glowIntensity;

      float weight = 1.0 / (1.0 + fi * 0.3);
      totalLine += line * weight;
      totalGlow += glow * weight;
    }

    // Blend fiber line cores with broad luminous bands
    vec3 color = (u_lineColor * totalLine * 2.0 + u_glowColor * totalGlow) * u_brightness;

    // Targeted blue boost
    color.b *= u_blueBoost;

    // Vignette falloff
    float normDist = length((gl_FragCoord.xy / u_resolution.xy) - 0.5);
    float vig = clamp(1.0 - normDist * u_vignette * 1.5, 0.0, 1.0);
    color *= vig;

    // Subtle film grain
    if (u_grain > 0.0) {
      float noise = hash(gl_FragCoord.xy + fract(u_time * 0.05));
      color += (noise - 0.5) * u_grain;
    }

    gl_FragColor = vec4(color, 1.0);
  }
`;

export const GhostFibers: React.FC<GhostFibersProps> = ({
  lineColor = '#FBBF24',
  glowColor = '#2563EB',
  speed = 0.2,
  scale = 2,
  rotation = 0,
  rotationSpeed = 0.25,
  layers = 4,
  waveAmplitude = 0.015,
  waveFrequency = 3,
  waveSpeed = 0.15,
  layerSpeed = 0.08,
  twist = 0.1,
  twistFrequency = 5,
  twistSpeed = 1.2,
  lineFrequency = 5,
  lineSpacing = 2,
  lineSharpness = 16,
  glowFalloff = 10,
  glowIntensity = 1.6,
  brightness = 2,
  blueBoost = 1.25,
  vignette = 0.8,
  grain = 0.05,
  dpr = 2,
  fps = 60,
  paused = false,
  className = '',
  style = {},
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const gl =
      canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' }) ||
      (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);

    if (!gl) {
      console.warn('WebGL not supported for GhostFibers');
      return;
    }

    // Compile helper
    const compileShader = (type: number, src: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('GhostFibers shader compile error:', gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('GhostFibers program link error:', gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    // Fullscreen quad
    const quad = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);

    const posAttr = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(posAttr);
    gl.vertexAttribPointer(posAttr, 2, gl.FLOAT, false, 0, 0);

    // Uniform locations
    const uResolution = gl.getUniformLocation(program, 'u_resolution');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uLineColor = gl.getUniformLocation(program, 'u_lineColor');
    const uGlowColor = gl.getUniformLocation(program, 'u_glowColor');
    const uSpeed = gl.getUniformLocation(program, 'u_speed');
    const uScale = gl.getUniformLocation(program, 'u_scale');
    const uRotation = gl.getUniformLocation(program, 'u_rotation');
    const uRotationSpeed = gl.getUniformLocation(program, 'u_rotationSpeed');
    const uLayers = gl.getUniformLocation(program, 'u_layers');
    const uWaveAmplitude = gl.getUniformLocation(program, 'u_waveAmplitude');
    const uWaveFrequency = gl.getUniformLocation(program, 'u_waveFrequency');
    const uWaveSpeed = gl.getUniformLocation(program, 'u_waveSpeed');
    const uLayerSpeed = gl.getUniformLocation(program, 'u_layerSpeed');
    const uTwist = gl.getUniformLocation(program, 'u_twist');
    const uTwistFrequency = gl.getUniformLocation(program, 'u_twistFrequency');
    const uTwistSpeed = gl.getUniformLocation(program, 'u_twistSpeed');
    const uLineFrequency = gl.getUniformLocation(program, 'u_lineFrequency');
    const uLineSpacing = gl.getUniformLocation(program, 'u_lineSpacing');
    const uLineSharpness = gl.getUniformLocation(program, 'u_lineSharpness');
    const uGlowFalloff = gl.getUniformLocation(program, 'u_glowFalloff');
    const uGlowIntensity = gl.getUniformLocation(program, 'u_glowIntensity');
    const uBrightness = gl.getUniformLocation(program, 'u_brightness');
    const uBlueBoost = gl.getUniformLocation(program, 'u_blueBoost');
    const uVignette = gl.getUniformLocation(program, 'u_vignette');
    const uGrain = gl.getUniformLocation(program, 'u_grain');

    let animId = 0;
    const startTime = performance.now();
    let lastFrameTime = startTime;
    const frameInterval = 1000 / fps;

    const handleResize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, dpr || 2.5);
      canvas.width = Math.max(1, Math.floor(width * pixelRatio));
      canvas.height = Math.max(1, Math.floor(height * pixelRatio));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    handleResize();

    const render = (now: number) => {
      if (paused) {
        animId = requestAnimationFrame(render);
        return;
      }

      const elapsed = now - lastFrameTime;
      if (elapsed >= frameInterval) {
        lastFrameTime = now - (elapsed % frameInterval);
        const t = (now - startTime) * 0.001;

        gl.useProgram(program);
        gl.uniform2f(uResolution, canvas.width, canvas.height);
        gl.uniform1f(uTime, t);

        const [lr, lg, lb] = hexToRgb(lineColor);
        const [gr, gg, gb] = hexToRgb(glowColor);
        gl.uniform3f(uLineColor, lr, lg, lb);
        gl.uniform3f(uGlowColor, gr, gg, gb);

        gl.uniform1f(uSpeed, speed);
        gl.uniform1f(uScale, scale);
        gl.uniform1f(uRotation, (rotation * Math.PI) / 180);
        gl.uniform1f(uRotationSpeed, rotationSpeed);
        gl.uniform1f(uLayers, layers);
        gl.uniform1f(uWaveAmplitude, waveAmplitude);
        gl.uniform1f(uWaveFrequency, waveFrequency);
        gl.uniform1f(uWaveSpeed, waveSpeed);
        gl.uniform1f(uLayerSpeed, layerSpeed);
        gl.uniform1f(uTwist, twist);
        gl.uniform1f(uTwistFrequency, twistFrequency);
        gl.uniform1f(uTwistSpeed, twistSpeed);
        gl.uniform1f(uLineFrequency, lineFrequency);
        gl.uniform1f(uLineSpacing, lineSpacing);
        gl.uniform1f(uLineSharpness, lineSharpness);
        gl.uniform1f(uGlowFalloff, glowFalloff);
        gl.uniform1f(uGlowIntensity, glowIntensity);
        gl.uniform1f(uBrightness, brightness);
        gl.uniform1f(uBlueBoost, blueBoost);
        gl.uniform1f(uVignette, vignette);
        gl.uniform1f(uGrain, grain);

        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      if (buffer) gl.deleteBuffer(buffer);
      if (program) gl.deleteProgram(program);
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
    };
  }, [
    lineColor,
    glowColor,
    speed,
    scale,
    rotation,
    rotationSpeed,
    layers,
    waveAmplitude,
    waveFrequency,
    waveSpeed,
    layerSpeed,
    twist,
    twistFrequency,
    twistSpeed,
    lineFrequency,
    lineSpacing,
    lineSharpness,
    glowFalloff,
    glowIntensity,
    brightness,
    blueBoost,
    vignette,
    grain,
    dpr,
    fps,
    paused,
  ]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={{ minHeight: '100%', minWidth: '100%', ...style }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
};

export default GhostFibers;
