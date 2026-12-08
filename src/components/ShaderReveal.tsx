'use client';

import { useEffect, useRef, useState } from 'react';

interface ShaderRevealProps {
  baseSrc: string;
  revealSrc: string;
  alt?: string;
  className?: string;
  trailRadius?: number;
  decay?: number;
  distortion?: number;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const TRAIL_FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 v_uv;

  uniform sampler2D u_prevTrail;
  uniform vec2 u_mouse;
  uniform vec2 u_prevMouse;
  uniform float u_aspect;
  uniform float u_radius;
  uniform float u_decay;
  uniform float u_active;
  uniform float u_time;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float distToSegment(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a;
    vec2 ba = b - a;
    float denom = dot(ba, ba);
    float h = denom > 0.00001 ? clamp(dot(pa, ba) / denom, 0.0, 1.0) : 0.0;
    return length(pa - ba * h);
  }

  void main() {
    float prev = texture2D(u_prevTrail, v_uv).r * u_decay;

    vec2 p = vec2(v_uv.x * u_aspect, v_uv.y);
    vec2 a = vec2(u_prevMouse.x * u_aspect, u_prevMouse.y);
    vec2 b = vec2(u_mouse.x * u_aspect, u_mouse.y);

    float n = noise(v_uv * 9.0 + vec2(u_time * 0.6, -u_time * 0.45));
    float d = distToSegment(p, a, b) - (n - 0.5) * (u_radius * 0.45);

    float splat = smoothstep(u_radius, u_radius * 0.15, d) * u_active;
    float nextVal = clamp(max(prev, splat), 0.0, 1.0);

    gl_FragColor = vec4(nextVal, nextVal, nextVal, 1.0);
  }
`;

const COMPOSITE_FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 v_uv;

  uniform sampler2D u_baseTex;
  uniform sampler2D u_revealTex;
  uniform sampler2D u_trailTex;
  uniform vec2 u_resolution;
  uniform vec2 u_baseSize;
  uniform vec2 u_revealSize;
  uniform float u_distortion;
  uniform float u_time;

  vec2 coverUv(vec2 uv, vec2 containerSize, vec2 imageSize) {
    float containerAspect = containerSize.x / max(containerSize.y, 1.0);
    float imageAspect = imageSize.x / max(imageSize.y, 1.0);
    vec2 scale = vec2(1.0);
    if (containerAspect > imageAspect) {
      scale.y = imageAspect / containerAspect;
    } else {
      scale.x = containerAspect / imageAspect;
    }
    vec2 centered = (uv - 0.5) * scale + 0.5;
    return vec2(centered.x, 1.0 - centered.y);
  }

  void main() {
    float trail = texture2D(u_trailTex, v_uv).r;

    vec2 texel = 1.0 / max(u_resolution, vec2(1.0));
    float dx = texture2D(u_trailTex, v_uv + vec2(texel.x * 6.0, 0.0)).r -
               texture2D(u_trailTex, v_uv - vec2(texel.x * 6.0, 0.0)).r;
    float dy = texture2D(u_trailTex, v_uv + vec2(0.0, texel.y * 6.0)).r -
               texture2D(u_trailTex, v_uv - vec2(0.0, texel.y * 6.0)).r;

    vec2 ripple = vec2(dx, dy) * u_distortion;
    vec2 wave = vec2(
      sin(v_uv.y * 18.0 + u_time * 2.5),
      cos(v_uv.x * 18.0 - u_time * 2.0)
    ) * (trail * 0.008);

    vec2 baseUv = clamp(coverUv(v_uv, u_resolution, u_baseSize) + ripple * 0.5 + wave, 0.001, 0.999);
    vec2 revealUv = clamp(coverUv(v_uv, u_resolution, u_revealSize) + ripple + wave, 0.001, 0.999);

    vec4 baseColor = texture2D(u_baseTex, baseUv);
    vec4 revealColor = texture2D(u_revealTex, revealUv);

    float mask = smoothstep(0.06, 0.62, trail);
    float edgeGlow = smoothstep(0.04, 0.25, trail) * (1.0 - smoothstep(0.32, 0.68, trail));

    vec3 color = mix(baseColor.rgb, revealColor.rgb, mask);
    color += vec3(0.13, 0.83, 0.93) * edgeGlow * 0.28;

    gl_FragColor = vec4(color, 1.0);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl: WebGLRenderingContext, vsSource: string, fsSource: string): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSource);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSource);
  if (!vs || !fs) return null;

  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

function createTrailFBO(gl: WebGLRenderingContext, width: number, height: number) {
  const tex = gl.createTexture();
  const fbo = gl.createFramebuffer();
  if (!tex || !fbo) return null;

  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);

  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);

  return { tex, fbo };
}

export default function ShaderReveal({
  baseSrc,
  revealSrc,
  alt = 'Interactive shader reveal showcase',
  className = '',
  trailRadius = 0.17,
  decay = 0.965,
  distortion = 0.045,
}: ShaderRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallbackMode, setFallbackMode] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setFallbackMode(true);
      return;
    }

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const gl = canvas.getContext('webgl', { alpha: false, antialias: true });
    if (!gl) {
      setFallbackMode(true);
      return;
    }

    const trailProgram = createProgram(gl, VERTEX_SHADER, TRAIL_FRAGMENT_SHADER);
    const compositeProgram = createProgram(gl, VERTEX_SHADER, COMPOSITE_FRAGMENT_SHADER);
    if (!trailProgram || !compositeProgram) {
      setFallbackMode(true);
      return;
    }

    const quadBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const trailWidth = 256;
    const trailHeight = 256;
    let fboA = createTrailFBO(gl, trailWidth, trailHeight);
    let fboB = createTrailFBO(gl, trailWidth, trailHeight);
    if (!fboA || !fboB) {
      setFallbackMode(true);
      return;
    }

    const loadTexture = (src: string, onSize: (w: number, h: number) => void) => {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        1,
        1,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        new Uint8Array([10, 12, 16, 255])
      );

      const img = new window.Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (!tex) return;
        onSize(img.naturalWidth || 800, img.naturalHeight || 1000);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      };
      img.src = src;
      return tex;
    };

    const baseSize = { w: 800, h: 1000 };
    const revealSize = { w: 800, h: 1000 };
    const baseTex = loadTexture(baseSrc, (w, h) => {
      baseSize.w = w;
      baseSize.h = h;
    });
    const revealTex = loadTexture(revealSrc, (w, h) => {
      revealSize.w = w;
      revealSize.h = h;
    });

    const pointer = { x: 0.5, y: 0.5, prevX: 0.5, prevY: 0.5, active: 0 };

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    };
    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1);
      const ny = 1.0 - (e.clientY - rect.top) / Math.max(rect.height, 1);
      pointer.prevX = pointer.active > 0 ? pointer.x : nx;
      pointer.prevY = pointer.active > 0 ? pointer.y : ny;
      pointer.x = Math.min(Math.max(nx, 0), 1);
      pointer.y = Math.min(Math.max(ny, 0), 1);
      pointer.active = 1;
    };

    const handlePointerLeave = () => {
      pointer.active = 0;
    };

    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerleave', handlePointerLeave);

    let rafId = 0;
    const startTime = performance.now();

    const render = (now: number) => {
      const elapsed = (now - startTime) * 0.001;

      gl.bindFramebuffer(gl.FRAMEBUFFER, fboB!.fbo);
      gl.viewport(0, 0, trailWidth, trailHeight);
      gl.useProgram(trailProgram);

      const trailPosLoc = gl.getAttribLocation(trailProgram, 'a_position');
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
      gl.enableVertexAttribArray(trailPosLoc);
      gl.vertexAttribPointer(trailPosLoc, 2, gl.FLOAT, false, 0, 0);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, fboA!.tex);
      gl.uniform1i(gl.getUniformLocation(trailProgram, 'u_prevTrail'), 0);
      gl.uniform2f(gl.getUniformLocation(trailProgram, 'u_mouse'), pointer.x, pointer.y);
      gl.uniform2f(gl.getUniformLocation(trailProgram, 'u_prevMouse'), pointer.prevX, pointer.prevY);
      gl.uniform1f(
        gl.getUniformLocation(trailProgram, 'u_aspect'),
        canvas.width / Math.max(canvas.height, 1)
      );
      gl.uniform1f(gl.getUniformLocation(trailProgram, 'u_radius'), trailRadius);
      gl.uniform1f(gl.getUniformLocation(trailProgram, 'u_decay'), decay);
      gl.uniform1f(gl.getUniformLocation(trailProgram, 'u_active'), pointer.active);
      gl.uniform1f(gl.getUniformLocation(trailProgram, 'u_time'), elapsed);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      pointer.prevX = pointer.x;
      pointer.prevY = pointer.y;

      const temp = fboA;
      fboA = fboB;
      fboB = temp;

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(compositeProgram);

      const compPosLoc = gl.getAttribLocation(compositeProgram, 'a_position');
      gl.enableVertexAttribArray(compPosLoc);
      gl.vertexAttribPointer(compPosLoc, 2, gl.FLOAT, false, 0, 0);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, baseTex);
      gl.uniform1i(gl.getUniformLocation(compositeProgram, 'u_baseTex'), 0);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, revealTex);
      gl.uniform1i(gl.getUniformLocation(compositeProgram, 'u_revealTex'), 1);

      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, fboA!.tex);
      gl.uniform1i(gl.getUniformLocation(compositeProgram, 'u_trailTex'), 2);

      gl.uniform2f(gl.getUniformLocation(compositeProgram, 'u_resolution'), canvas.width, canvas.height);
      gl.uniform2f(gl.getUniformLocation(compositeProgram, 'u_baseSize'), baseSize.w, baseSize.h);
      gl.uniform2f(gl.getUniformLocation(compositeProgram, 'u_revealSize'), revealSize.w, revealSize.h);
      gl.uniform1f(gl.getUniformLocation(compositeProgram, 'u_distortion'), distortion);
      gl.uniform1f(gl.getUniformLocation(compositeProgram, 'u_time'), elapsed);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      if (baseTex) gl.deleteTexture(baseTex);
      if (revealTex) gl.deleteTexture(revealTex);
      if (fboA) {
        gl.deleteTexture(fboA.tex);
        gl.deleteFramebuffer(fboA.fbo);
      }
      if (fboB) {
        gl.deleteTexture(fboB.tex);
        gl.deleteFramebuffer(fboB.fbo);
      }
      if (quadBuffer) gl.deleteBuffer(quadBuffer);
      gl.deleteProgram(trailProgram);
      gl.deleteProgram(compositeProgram);
    };
  }, [baseSrc, revealSrc, trailRadius, decay, distortion]);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden select-none ${className}`}
      role="img"
      aria-label={alt}
    >
      {fallbackMode ? (
        <div className="relative w-full h-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={baseSrc} alt={alt} className="w-full h-full object-cover" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={revealSrc}
            alt=""
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>
      ) : (
        <canvas ref={canvasRef} className="block w-full h-full cursor-crosshair" />
      )}
    </div>
  );
}

