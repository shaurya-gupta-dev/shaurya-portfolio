import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface ShaderTelemetry {
  fps: number;
  mode: "webgl" | "canvas2d";
  pointer: [number, number];
}

export interface ShaderCanvasProps {
  interactive?: boolean;
  intensity?: number;
  paused?: boolean;
  className?: string;
  onTelemetry?: (t: ShaderTelemetry) => void;
}

const VERTEX_SHADER_SOURCE = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Desktop shader: smooth 3-octave FBM domain-warped liquid obsidian & molten amber
const FRAGMENT_SHADER_DESKTOP = `
  precision mediump float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_scroll;
  uniform float u_intensity;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(
      0.211324865405187,
      0.366025403784439,
     -0.577350269189626,
      0.024390243902439
    );
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x  = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.55;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 3; i++) {
      value += amplitude * snoise(p);
      p = rot * p * 2.02 + vec2(1.7, 9.2);
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / max(u_resolution, vec2(1.0));
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);

    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 m = (u_mouse - 0.5) * vec2(aspect, 1.0);
    p.y -= u_scroll * 0.25;

    vec2 toMouse = p - m;
    float dist = length(toMouse);
    float mouseFalloff = exp(-dist * dist * 3.8);
    p += normalize(toMouse + vec2(0.0001)) * mouseFalloff * 0.14;

    float t = u_time * 0.16;

    vec2 q = vec2(
      fbm(p * 1.45 + vec2(t * 0.65, -t * 0.42)),
      fbm(p * 1.45 + vec2(5.2, 1.3) + vec2(-t * 0.48, t * 0.55))
    );

    float f = fbm(p * 1.4 + 1.6 * q + vec2(0.18 * t, -0.14 * t));
    float ridge = 1.0 - abs(snoise(p * 2.0 + 1.3 * q + vec2(t * 0.25)));
    ridge = pow(clamp(ridge, 0.0, 1.0), 3.2);

    vec3 obsidian = vec3(0.027, 0.027, 0.035);
    vec3 charcoal = vec3(0.067, 0.071, 0.094);
    vec3 amber = vec3(0.961, 0.620, 0.043);
    vec3 gold = vec3(0.984, 0.749, 0.141);
    vec3 bone = vec3(0.953, 0.937, 0.902);

    float baseMix = clamp(f * 0.5 + 0.5, 0.0, 1.0);
    vec3 col = mix(obsidian, charcoal, smoothstep(0.22, 0.78, baseMix));

    float veinMask = smoothstep(0.32, 0.92, ridge) * (0.48 + 0.52 * smoothstep(-0.2, 0.65, length(q)));
    float heat = clamp((veinMask * 1.15 + mouseFalloff * 0.24) * u_intensity, 0.0, 1.2);

    col = mix(col, amber, clamp(heat * 0.55, 0.0, 0.85));
    col += gold * pow(clamp(heat, 0.0, 1.0), 2.4) * 0.48;
    col += bone * pow(clamp(ridge * veinMask * u_intensity, 0.0, 1.0), 5.0) * 0.15;

    float vignette = smoothstep(1.35, 0.22, length((uv - 0.5) * vec2(1.05, 1.15)));
    col = mix(obsidian, col, 0.35 + 0.65 * vignette);

    gl_FragColor = vec4(col, 1.0);
  }
`;

// Ultra-light mobile shader: single-pass 2-octave FBM (~5x fewer ALU ops/pixel)
const FRAGMENT_SHADER_MOBILE = `
  precision mediump float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_scroll;
  uniform float u_intensity;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(
      0.211324865405187,
      0.366025403784439,
     -0.577350269189626,
      0.024390243902439
    );
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x  = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / max(u_resolution, vec2(1.0));
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    p.y -= u_scroll * 0.2;

    float t = u_time * 0.16;
    float n1 = snoise(p * 1.35 + vec2(t * 0.5, -t * 0.35));
    float n2 = snoise(p * 2.1 + vec2(n1 * 0.85 - t * 0.2, n1 * 0.65 + t * 0.3));
    float ridge = pow(clamp(1.0 - abs(n2), 0.0, 1.0), 3.0);

    vec3 obsidian = vec3(0.027, 0.027, 0.035);
    vec3 charcoal = vec3(0.070, 0.075, 0.100);
    vec3 amber = vec3(0.961, 0.620, 0.043);
    vec3 gold = vec3(0.984, 0.749, 0.141);

    vec3 col = mix(obsidian, charcoal, smoothstep(-0.3, 0.6, n1));
    float heat = clamp(ridge * 1.1 * u_intensity, 0.0, 1.0);
    col = mix(col, amber, heat * 0.52);
    col += gold * (heat * heat) * 0.42;

    float vignette = smoothstep(1.3, 0.2, length((uv - 0.5) * vec2(1.05, 1.15)));
    col = mix(obsidian, col, 0.35 + 0.65 * vignette);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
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

function createProgram(
  gl: WebGLRenderingContext,
  vsSource: string,
  fsSource: string
): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSource);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSource);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }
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

export function ShaderCanvas({
  interactive = true,
  intensity = 1,
  paused = false,
  className,
  onTelemetry,
}: ShaderCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onTelemetryRef = useRef(onTelemetry);
  onTelemetryRef.current = onTelemetry;

  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const intensityRef = useRef(intensity);
  intensityRef.current = intensity;

  const interactiveRef = useRef(interactive);
  interactiveRef.current = interactive;

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const isMobileOrTouch =
      window.matchMedia?.("(pointer: coarse)").matches ||
      window.innerWidth < 768;

    let disposed = false;
    let rafId = 0;
    let isVisibleInViewport = true;
    let mode: "webgl" | "canvas2d" = "webgl";

    const pointerTarget = { x: 0.62, y: 0.42 };
    const pointerCurrent = { x: 0.62, y: 0.42 };
    let scrollTarget = 0;
    let scrollCurrent = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (!interactiveRef.current || isMobileOrTouch) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerTarget.x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      pointerTarget.y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    };

    const handleScroll = () => {
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollTarget = Math.min(1.5, Math.max(0, window.scrollY / docHeight));
    };

    if (!isMobileOrTouch) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    let gl: WebGLRenderingContext | null = null;
    let program: WebGLProgram | null = null;
    let posBuffer: WebGLBuffer | null = null;
    let ctx2d: CanvasRenderingContext2D | null = null;

    let uResolution: WebGLUniformLocation | null = null;
    let uTime: WebGLUniformLocation | null = null;
    let uMouse: WebGLUniformLocation | null = null;
    let uScroll: WebGLUniformLocation | null = null;
    let uIntensity: WebGLUniformLocation | null = null;

    if (!prefersReducedMotion) {
      try {
        const opts: WebGLContextAttributes = {
          alpha: false,
          antialias: false,
          depth: false,
          stencil: false,
          preserveDrawingBuffer: false,
          powerPreference: isMobileOrTouch ? "low-power" : "high-performance",
        };
        gl =
          (canvas.getContext("webgl2", opts) as WebGLRenderingContext | null) ||
          (canvas.getContext("webgl", opts) as WebGLRenderingContext | null);

        if (gl) {
          program = createProgram(
            gl,
            VERTEX_SHADER_SOURCE,
            isMobileOrTouch ? FRAGMENT_SHADER_MOBILE : FRAGMENT_SHADER_DESKTOP
          );
          if (!program) {
            gl = null;
          } else {
            gl.useProgram(program);
            posBuffer = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
            gl.bufferData(
              gl.ARRAY_BUFFER,
              new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
              gl.STATIC_DRAW
            );
            const aPosition = gl.getAttribLocation(program, "a_position");
            gl.enableVertexAttribArray(aPosition);
            gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

            uResolution = gl.getUniformLocation(program, "u_resolution");
            uTime = gl.getUniformLocation(program, "u_time");
            uMouse = gl.getUniformLocation(program, "u_mouse");
            uScroll = gl.getUniformLocation(program, "u_scroll");
            uIntensity = gl.getUniformLocation(program, "u_intensity");
          }
        }
      } catch {
        gl = null;
      }
    }

    if (!gl) {
      mode = "canvas2d";
      ctx2d = canvas.getContext("2d");
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      // Fluid gradients upscale smoothly via GPU bilinear filtering; low DPR cuts mobile GPU load 8-12x
      const targetScale = isMobileOrTouch
        ? 0.5
        : Math.min(window.devicePixelRatio || 1, mode === "webgl" ? 1.15 : 1.0);
      const width = Math.max(1, Math.floor(rect.width * targetScale));
      const height = Math.max(1, Math.floor(rect.height * targetScale));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      if (gl) {
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(canvas);
    window.addEventListener("resize", resize, { passive: true });
    resize();

    const drawCanvas2D = (timeSec: number) => {
      if (!ctx2d) return;
      const w = canvas.width;
      const h = canvas.height;
      ctx2d.fillStyle = "#070709";
      ctx2d.fillRect(0, 0, w, h);

      const amp = Math.max(0.25, intensityRef.current);
      const mx = pointerCurrent.x * w;
      const my = pointerCurrent.y * h;
      const driftX = Math.sin(timeSec * 0.35) * w * 0.08;
      const driftY = Math.cos(timeSec * 0.28) * h * 0.07 - scrollCurrent * h * 0.14;

      const r1 = Math.max(w, h) * 0.52;
      const g1 = ctx2d.createRadialGradient(mx, my, 0, mx, my, r1);
      g1.addColorStop(0, `rgba(251, 191, 36, ${(0.18 * amp).toFixed(3)})`);
      g1.addColorStop(0.35, `rgba(245, 158, 11, ${(0.11 * amp).toFixed(3)})`);
      g1.addColorStop(1, "rgba(7, 7, 9, 0)");
      ctx2d.fillStyle = g1;
      ctx2d.fillRect(0, 0, w, h);

      const sx = w * 0.35 + driftX;
      const sy = h * 0.62 + driftY;
      const r2 = Math.max(w, h) * 0.58;
      const g2 = ctx2d.createRadialGradient(sx, sy, 0, sx, sy, r2);
      g2.addColorStop(0, `rgba(245, 158, 11, ${(0.12 * amp).toFixed(3)})`);
      g2.addColorStop(0.45, "rgba(17, 18, 24, 0.35)");
      g2.addColorStop(1, "rgba(7, 7, 9, 0)");
      ctx2d.fillStyle = g2;
      ctx2d.fillRect(0, 0, w, h);
    };

    const drawWebGL = (timeSec: number) => {
      if (!gl || !program) return;
      gl.useProgram(program);
      if (uResolution) gl.uniform2f(uResolution, canvas.width, canvas.height);
      if (uTime) gl.uniform1f(uTime, timeSec);
      if (uMouse) gl.uniform2f(uMouse, pointerCurrent.x, 1.0 - pointerCurrent.y);
      if (uScroll) gl.uniform1f(uScroll, scrollCurrent);
      if (uIntensity) gl.uniform1f(uIntensity, intensityRef.current);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    let simTime = 0;
    let lastFrameTime = performance.now();
    let lastDrawTime = lastFrameTime;
    let lastTelemetryTime = lastFrameTime;
    let framesSinceTelemetry = 0;
    let hasRenderedInitial = false;
    const minFrameMs = isMobileOrTouch ? 33 : 16; // 30fps cap on mobile, 60fps on desktop

    const emitTelemetry = (fps: number) => {
      if (!onTelemetryRef.current) return;
      onTelemetryRef.current({
        fps,
        mode,
        pointer: [
          Number(pointerCurrent.x.toFixed(3)),
          Number(pointerCurrent.y.toFixed(3)),
        ],
      });
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      gl = null;
      mode = "canvas2d";
      ctx2d = canvas.getContext("2d");
      drawCanvas2D(simTime);
    };
    canvas.addEventListener("webglcontextlost", handleContextLost);

    const scheduleNext = () => {
      if (disposed || prefersReducedMotion || !isVisibleInViewport || document.hidden) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(renderLoop);
    };

    const renderLoop = (now: number) => {
      if (disposed) return;

      if (!isVisibleInViewport || document.hidden) {
        rafId = 0;
        return;
      }

      if (hasRenderedInitial && now - lastDrawTime < minFrameMs) {
        scheduleNext();
        return;
      }
      lastDrawTime = now;

      const dt = Math.min(0.05, Math.max(0, (now - lastFrameTime) / 1000));
      lastFrameTime = now;

      const isPaused = pausedRef.current;

      const damp = 1 - Math.exp(-dt * 7.5);
      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * damp;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * damp;
      scrollCurrent += (scrollTarget - scrollCurrent) * damp;

      if (!isPaused || !hasRenderedInitial) {
        if (!isPaused && !prefersReducedMotion) {
          simTime += dt;
        }
        if (mode === "webgl" && gl) {
          drawWebGL(simTime);
        } else {
          drawCanvas2D(simTime);
        }
        hasRenderedInitial = true;
      }

      framesSinceTelemetry += 1;
      const elapsedTelemetry = now - lastTelemetryTime;
      if (elapsedTelemetry >= 500) {
        const fps = isPaused || prefersReducedMotion
          ? 0
          : Math.round((framesSinceTelemetry * 1000) / elapsedTelemetry);
        emitTelemetry(fps);
        lastTelemetryTime = now;
        framesSinceTelemetry = 0;
      }

      scheduleNext();
    };

    const intersectionObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const visible = entries.some((entry) => entry.isIntersecting);
              isVisibleInViewport = visible;
              if (visible && !rafId && !prefersReducedMotion && !document.hidden) {
                lastFrameTime = performance.now();
                rafId = window.requestAnimationFrame(renderLoop);
              }
            },
            { threshold: 0.01 }
          )
        : null;
    intersectionObserver?.observe(canvas);

    const handleVisibilityChange = () => {
      if (!document.hidden && isVisibleInViewport && !rafId && !prefersReducedMotion) {
        lastFrameTime = performance.now();
        rafId = window.requestAnimationFrame(renderLoop);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    emitTelemetry(prefersReducedMotion ? 0 : isMobileOrTouch ? 30 : 60);

    if (prefersReducedMotion) {
      drawCanvas2D(0);
    } else {
      rafId = window.requestAnimationFrame(renderLoop);
    }

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      intersectionObserver?.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resize);
      if (!isMobileOrTouch) {
        window.removeEventListener("pointermove", handlePointerMove);
      }
      window.removeEventListener("scroll", handleScroll);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      if (gl) {
        if (posBuffer) gl.deleteBuffer(posBuffer);
        if (program) gl.deleteProgram(program);
      }
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "block h-full w-full pointer-events-none select-none bg-[#070709]",
        className
      )}
    />
  );
}
