import { useEffect, useRef, useState } from 'react';

interface TrailPoint {
  x: number;
  y: number;
  born: number;
  weight: number;
}

interface AbyssalInkCanvasProps {
  containerRef: React.RefObject<HTMLElement | null>;
  headlineAnchorRef: React.RefObject<HTMLElement | null>;
  taglineAnchorRef: React.RefObject<HTMLElement | null>;
  onRingMove?: (x: number, y: number, visible: boolean) => void;
}

const TRAIL_VERTEX_SRC = `#version 300 es
precision highp float;
layout(location = 0) in vec2 aQuad;
layout(location = 1) in vec3 aPoint; // x, y (CSS px), weight

uniform vec2 uViewport;
uniform float uRadius;

out vec2 vLocal;
out float vWeight;

void main() {
  vLocal = aQuad * 2.4;
  vWeight = aPoint.z;
  vec2 pos = aPoint.xy + aQuad * (uRadius * 2.4);
  vec2 ndc = (pos / uViewport) * 2.0 - 1.0;
  ndc.y = -ndc.y;
  gl_Position = vec4(ndc, 0.0, 1.0);
}
`;

const TRAIL_FRAGMENT_SRC = `#version 300 es
precision highp float;
in vec2 vLocal;
in float vWeight;
uniform float uScaleOut;
out vec4 outColor;

void main() {
  float d2 = dot(vLocal, vLocal);
  float val = vWeight * exp(-d2) * uScaleOut;
  outColor = vec4(val, 0.0, 0.0, 1.0);
}
`;

const FINAL_VERTEX_SRC = `#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FINAL_FRAGMENT_SRC = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 outColor;

uniform sampler2D uTrailTex;
uniform sampler2D uRevealTex;
uniform vec2 uViewport;
uniform float uDpr;
uniform float uTrailReadScale;
uniform float uScale;
uniform vec2 uBlobOffBL;
uniform vec2 uBlobOffBR;
uniform vec2 uBlobOffTR;

// Smooth metaball kernel for organic corner ink clusters
float lobe(vec2 p, vec2 c, vec2 r) {
  vec2 d = (p - c) / r;
  return exp(-dot(d, d) * 1.35);
}

float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

vec2 hash22(vec2 p) {
  float n = hash21(p);
  return vec2(n, hash21(p + n + 19.19));
}

void main() {
  // CSS pixels from top-left
  vec2 px = vec2(vUv.x * uViewport.x, (1.0 - vUv.y) * uViewport.y);
  float W = uViewport.x;
  float H = uViewport.y;
  float s = uScale;

  // Organic Corner Blob 1: Top-Right (behind RTL brand logo in header)
  vec2 pTR = px - uBlobOffTR;
  float blobTR = 0.0;
  blobTR += 0.92 * lobe(pTR, vec2(W - 42.0 * s, 26.0 * s), vec2(260.0 * s, 140.0 * s));
  blobTR += 0.65 * lobe(pTR, vec2(W - 210.0 * s, 54.0 * s), vec2(150.0 * s, 96.0 * s));
  blobTR += 0.52 * lobe(pTR, vec2(W - 76.0 * s, 148.0 * s), vec2(125.0 * s, 88.0 * s));
  blobTR += 0.34 * lobe(pTR, vec2(W - 315.0 * s, 14.0 * s), vec2(115.0 * s, 68.0 * s));

  // Organic Corner Blob 2: Bottom-Left (behind deep-sea diver / angler collage)
  vec2 pBL = px - uBlobOffBL;
  float blobBL = 0.0;
  blobBL += 0.96 * lobe(pBL, vec2(58.0 * s, H - 30.0 * s), vec2(275.0 * s, 195.0 * s));
  blobBL += 0.68 * lobe(pBL, vec2(245.0 * s, H - 22.0 * s), vec2(175.0 * s, 132.0 * s));
  blobBL += 0.54 * lobe(pBL, vec2(32.0 * s, H - 200.0 * s), vec2(138.0 * s, 128.0 * s));
  blobBL += 0.38 * lobe(pBL, vec2(365.0 * s, H + 15.0 * s), vec2(135.0 * s, 92.0 * s));

  // Organic Corner Blob 3: Bottom-Right (behind nautilus shell)
  vec2 pBR = px - uBlobOffBR;
  float blobBR = 0.0;
  blobBR += 0.92 * lobe(pBR, vec2(W - 40.0 * s, H - 24.0 * s), vec2(225.0 * s, 175.0 * s));
  blobBR += 0.62 * lobe(pBR, vec2(W - 205.0 * s, H - 12.0 * s), vec2(150.0 * s, 112.0 * s));
  blobBR += 0.48 * lobe(pBR, vec2(W - 18.0 * s, H - 175.0 * s), vec2(125.0 * s, 118.0 * s));

  // Sample additive cursor trail field
  float trail = texture(uTrailTex, vUv).r * uTrailReadScale;

  // Combine before threshold -> authentic liquid metaball fusion
  float f = blobTR + blobBL + blobBR + trail;
  float aa = max(fwidth(f) * 0.75, 0.0015);
  float alpha = smoothstep(0.5 - aa, 0.5 + aa, f);

  if (alpha < 0.002) {
    discard;
  }

  vec3 inkColor = vec3(39.0 / 255.0, 40.0 / 255.0, 106.0 / 255.0);    // #27286A
  vec3 sandColor = vec3(251.0 / 255.0, 247.0 / 255.0, 244.0 / 255.0); // #FBF7F4
  vec3 aquaColor = vec3(213.0 / 255.0, 215.0 / 255.0, 248.0 / 255.0); // #D5D7F8

  vec3 color = inkColor;

  // Procedural starfield inside the ink (22px cells, middle 60% jitter)
  float cellSize = max(18.0, 22.0 * s);
  vec2 cell = floor(px / cellSize);
  vec2 cellUv = fract(px / cellSize);
  float h = hash21(cell);
  if (h > 0.80) {
    vec2 rnd = hash22(cell + 7.31);
    vec2 starPos = (0.2 + 0.6 * rnd) * cellSize;
    float dist = length(cellUv * cellSize - starPos);
    float radius = mix(0.55, 1.5, fract(h * 17.3)) * s + 0.32;
    float edge = 0.85;
    float starMask = 1.0 - smoothstep(radius - edge * 0.5, radius + edge * 0.5, dist);
    float bright = mix(0.45, 1.0, fract(h * 31.7));
    vec3 starTint = fract(h * 53.1) > 0.82 ? aquaColor : sandColor;
    color = mix(color, starTint, starMask * bright);
  }

  // Hidden reveal text layer (sampled at screen UV; flip Y for 2D canvas)
  float revealAlpha = texture(uRevealTex, vec2(vUv.x, 1.0 - vUv.y)).a;
  color = mix(color, sandColor, revealAlpha);

  // Premultiplied alpha output
  outColor = vec4(color * alpha, alpha);
}
`;

function compileShader(gl: WebGL2RenderingContext, type: number, source: string) {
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

function createProgram(gl: WebGL2RenderingContext, vsSrc: string, fsSrc: string) {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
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

function expoCurve(t: number, tau: number, duration: number): number {
  if (t <= 0) return 0;
  if (t >= duration) return 1;
  return (1 - Math.exp(-t / tau)) / (1 - Math.exp(-duration / tau));
}

export function AbyssalInkCanvas({
  containerRef,
  headlineAnchorRef,
  taglineAnchorRef,
  onRingMove,
}: AbyssalInkCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      powerPreference: 'high-performance',
    });

    if (!gl) {
      setWebglFailed(true);
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const trailProg = createProgram(gl, TRAIL_VERTEX_SRC, TRAIL_FRAGMENT_SRC);
    const finalProg = createProgram(gl, FINAL_VERTEX_SRC, FINAL_FRAGMENT_SRC);
    if (!trailProg || !finalProg) {
      setWebglFailed(true);
      return;
    }

    const hasFloatFbo = Boolean(gl.getExtension('EXT_color_buffer_float'));
    const trailScaleOut = hasFloatFbo ? 1.0 : 0.25;
    const trailReadScale = hasFloatFbo ? 1.0 : 4.0;

    // Fullscreen quad VAO
    const quadVerts = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
    const fsVao = gl.createVertexArray();
    const fsVbo = gl.createBuffer();
    gl.bindVertexArray(fsVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, fsVbo);
    gl.bufferData(gl.ARRAY_BUFFER, quadVerts, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    // Instanced trail VAO
    const MAX_POINTS = 1400;
    const instanceData = new Float32Array(MAX_POINTS * 3);
    const trailVao = gl.createVertexArray();
    const instanceVbo = gl.createBuffer();
    gl.bindVertexArray(trailVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, fsVbo);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, instanceVbo);
    gl.bufferData(gl.ARRAY_BUFFER, instanceData.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(1, 1);
    gl.bindVertexArray(null);

    // Offscreen quarter-res trail FBO & texture
    const trailFbo = gl.createFramebuffer();
    const trailTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, trailTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    // Reveal text 2D canvas & WebGL texture
    const revealCanvas = document.createElement('canvas');
    const revealCtx = revealCanvas.getContext('2d');
    const revealTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, revealTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    // Uniform locations
    const uTrailViewport = gl.getUniformLocation(trailProg, 'uViewport');
    const uTrailRadius = gl.getUniformLocation(trailProg, 'uRadius');
    const uTrailScaleOut = gl.getUniformLocation(trailProg, 'uScaleOut');

    const uFinalTrailTex = gl.getUniformLocation(finalProg, 'uTrailTex');
    const uFinalRevealTex = gl.getUniformLocation(finalProg, 'uRevealTex');
    const uFinalViewport = gl.getUniformLocation(finalProg, 'uViewport');
    const uFinalDpr = gl.getUniformLocation(finalProg, 'uDpr');
    const uFinalTrailReadScale = gl.getUniformLocation(finalProg, 'uTrailReadScale');
    const uFinalScale = gl.getUniformLocation(finalProg, 'uScale');
    const uBlobOffBL = gl.getUniformLocation(finalProg, 'uBlobOffBL');
    const uBlobOffBR = gl.getUniformLocation(finalProg, 'uBlobOffBR');
    const uBlobOffTR = gl.getUniformLocation(finalProg, 'uBlobOffTR');

    let cssW = 1;
    let cssH = 1;
    let dpr = 1;
    let fboW = 1;
    let fboH = 1;
    let sceneScale = 1;

    const points: TrailPoint[] = [];
    let lastPt: { x: number; y: number } | null = null;
    let rafId = 0;
    let dirty = true;
    const introStart = performance.now() + 150;
    const introTotalMs = reducedMotion ? 0 : 3850;

    const drawRevealLayer = () => {
      if (!revealCtx) return;
      revealCanvas.width = Math.max(1, Math.round(cssW * dpr));
      revealCanvas.height = Math.max(1, Math.round(cssH * dpr));
      revealCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      revealCtx.clearRect(0, 0, cssW, cssH);

      const containerRect = container.getBoundingClientRect();
      const headRect = headlineAnchorRef.current?.getBoundingClientRect();
      const tagRect = taglineAnchorRef.current?.getBoundingClientRect();

      revealCtx.fillStyle = '#FFFFFF';
      revealCtx.direction = 'rtl';
      revealCtx.textAlign = 'right';
      revealCtx.textBaseline = 'top';

      // Hidden reveal heading positioned directly over the headline area
      const headRight = headRect
        ? headRect.right - containerRect.left
        : cssW - Math.max(24, cssW * 0.06);
      const headTop = headRect
        ? headRect.top - containerRect.top + headRect.height * 0.14
        : cssH * 0.24;
      const headSize = Math.max(
        24,
        Math.min(54, headRect ? headRect.height * 0.23 : cssW * 0.036)
      );

      revealCtx.font = `700 ${headSize}px "Entezar B4", Vazirmatn, sans-serif`;
      const revealHeadingLines = ['رازِ عمق طراحی:', 'آنچه پشت سطحِ عادی پنهان است'];
      revealHeadingLines.forEach((line, i) => {
        revealCtx.fillText(line, headRight, headTop + i * headSize * 1.48);
      });

      // Hidden reveal body positioned over the tagline area
      const tagRight = tagRect
        ? tagRect.right - containerRect.left
        : headRight;
      const tagTop = tagRect
        ? tagRect.top - containerRect.top
        : headTop + headSize * 3.1;
      const bodySize = Math.max(14, Math.min(20, cssW < 768 ? 14.5 : 18 * sceneScale));
      const maxBodyWidth = tagRect ? Math.max(260, tagRect.width + 24) : Math.min(520, cssW - 48);

      revealCtx.font = `500 ${bodySize}px Vazirmatn, Rubik, sans-serif`;
      const revealBodyLines = [
        'زیر لایه اول هر تصویر، هندسه، ریتم و داستانی زنده جریان دارد.',
        'در ادمان گرافیک، هویت بصری برندها را از عمق استراتژی می‌سازیم',
        'تا میان هزاران طرح تکراری، در اولین نگاه ماندگار بمانند.',
      ];

      let cursorY = tagTop;
      for (const rawLine of revealBodyLines) {
        const words = rawLine.split(' ');
        let current = '';
        for (const word of words) {
          const test = current ? `${current} ${word}` : word;
          if (revealCtx.measureText(test).width > maxBodyWidth && current) {
            revealCtx.fillText(current, tagRight, cursorY);
            cursorY += bodySize * 1.65;
            current = word;
          } else {
            current = test;
          }
        }
        if (current) {
          revealCtx.fillText(current, tagRight, cursorY);
          cursorY += bodySize * 1.65;
        }
      }

      gl.bindTexture(gl.TEXTURE_2D, revealTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, revealCanvas);
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      cssW = Math.max(1, rect.width);
      cssH = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      sceneScale = Math.max(0.68, Math.min(1.15, Math.min(cssW / 1380, cssH / 880)));

      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);

      fboW = Math.max(64, Math.round((cssW * dpr) / 4));
      fboH = Math.max(64, Math.round((cssH * dpr) / 4));

      gl.bindTexture(gl.TEXTURE_2D, trailTex);
      if (hasFloatFbo) {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, fboW, fboH, 0, gl.RGBA, gl.HALF_FLOAT, null);
      } else {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, fboW, fboH, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, trailFbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, trailTex, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);

      drawRevealLayer();
      dirty = true;
      scheduleRender();
    };

    const render = (now: number) => {
      rafId = 0;

      // Update point weights with exact FIFO Abyssal lifecycle (0.35s grow -> 4.0s hold -> 0.6s retract)
      const totalLife = 4600;
      let writeIdx = 0;
      for (let i = 0; i < points.length; i++) {
        const pt = points[i];
        const ageMs = now - pt.born;
        if (ageMs >= totalLife) continue;

        let lifeFactor = 1;
        if (ageMs < 350) {
          const k = Math.max(0, ageMs / 350);
          lifeFactor = 1 - Math.pow(1 - k, 3);
        } else if (ageMs > 4000) {
          const k = Math.min(1, (ageMs - 4000) / 600);
          lifeFactor = 1 - k * k * (3 - 2 * k);
        }

        points[writeIdx] = pt;
        instanceData[writeIdx * 3 + 0] = pt.x;
        instanceData[writeIdx * 3 + 1] = pt.y;
        instanceData[writeIdx * 3 + 2] = pt.weight * lifeFactor;
        writeIdx++;
      }
      points.length = writeIdx;

      // Pass 1: Render trail splats to offscreen quarter-res FBO
      gl.bindFramebuffer(gl.FRAMEBUFFER, trailFbo);
      gl.viewport(0, 0, fboW, fboH);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      if (writeIdx > 0) {
        gl.useProgram(trailProg);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE);
        gl.uniform2f(uTrailViewport, cssW, cssH);
        gl.uniform1f(uTrailRadius, 62 * sceneScale);
        gl.uniform1f(uTrailScaleOut, trailScaleOut);

        gl.bindVertexArray(trailVao);
        gl.bindBuffer(gl.ARRAY_BUFFER, instanceVbo);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, instanceData.subarray(0, writeIdx * 3));
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, writeIdx);
        gl.bindVertexArray(null);
        gl.disable(gl.BLEND);
      }

      // Corner blob intro drift offsets riding with the creatures
      const introElapsedSec = Math.max(0, (now - introStart) / 1000);
      const blProg = reducedMotion ? 1 : expoCurve(introElapsedSec, 1.3, 3.6);
      const brProg = reducedMotion ? 1 : expoCurve(introElapsedSec, 0.45, 1.4);

      const offBLx = -14 * (1 - blProg) * sceneScale;
      const offBLy = 42 * (1 - blProg) * sceneScale;
      const offBRx = 12 * (1 - brProg) * sceneScale;
      const offBRy = 24 * (1 - brProg) * sceneScale;

      // Pass 2: Final metaball threshold + starfield + hidden reveal text
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.useProgram(finalProg);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, trailTex);
      gl.uniform1i(uFinalTrailTex, 0);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, revealTex);
      gl.uniform1i(uFinalRevealTex, 1);

      gl.uniform2f(uFinalViewport, cssW, cssH);
      gl.uniform1f(uFinalDpr, dpr);
      gl.uniform1f(uFinalTrailReadScale, trailReadScale);
      gl.uniform1f(uFinalScale, sceneScale);
      gl.uniform2f(uBlobOffBL, offBLx, offBLy);
      gl.uniform2f(uBlobOffBR, offBRx, offBRy);
      gl.uniform2f(uBlobOffTR, 0, 0);

      gl.bindVertexArray(fsVao);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.bindVertexArray(null);

      dirty = false;

      const introActive = !reducedMotion && now < introStart + introTotalMs;
      if (points.length > 0 || introActive) {
        scheduleRender();
      }
    };

    const scheduleRender = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const addStrokePoint = (clientX: number, clientY: number) => {
      if (reducedMotion) return;
      const rect = container.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      if (x < -40 || y < -40 || x > cssW + 40 || y > cssH + 40) return;

      const now = performance.now();
      const step = Math.max(12, 16 * sceneScale);

      if (!lastPt) {
        points.push({ x, y, born: now, weight: 1.0 });
        lastPt = { x, y };
      } else {
        const dx = x - lastPt.x;
        const dy = y - lastPt.y;
        const dist = Math.hypot(dx, dy);
        if (dist >= step) {
          const steps = Math.min(28, Math.floor(dist / step));
          for (let i = 1; i <= steps; i++) {
            const ratio = (i * step) / dist;
            const px = lastPt.x + dx * ratio;
            const py = lastPt.y + dy * ratio;
            points.push({ x: px, y: py, born: now, weight: 0.31 });
          }
          const covered = (steps * step) / dist;
          lastPt = {
            x: lastPt.x + dx * covered,
            y: lastPt.y + dy * covered,
          };
        }
      }

      if (points.length > MAX_POINTS) {
        points.splice(0, points.length - MAX_POINTS);
      }

      dirty = true;
      scheduleRender();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        onRingMove?.(e.clientX, e.clientY, true);
        addStrokePoint(e.clientX, e.clientY);
      } else if (e.buttons > 0) {
        onRingMove?.(e.clientX, e.clientY, true);
        addStrokePoint(e.clientX, e.clientY);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      lastPt = null;
      if (e.pointerType !== 'mouse') {
        onRingMove?.(e.clientX, e.clientY, true);
        addStrokePoint(e.clientX, e.clientY);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      lastPt = null;
      if (e.pointerType !== 'mouse') {
        onRingMove?.(e.clientX, e.clientY, false);
      }
    };

    const onPointerLeave = () => {
      lastPt = null;
      onRingMove?.(0, 0, false);
    };

    resize();
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        drawRevealLayer();
        dirty = true;
        scheduleRender();
      });
    }

    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(container);
    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerdown', onPointerDown, { passive: true });
    container.addEventListener('pointerup', onPointerUp, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave, { passive: true });

    if (dirty) scheduleRender();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointerleave', onPointerLeave);
      gl.deleteTexture(trailTex);
      gl.deleteTexture(revealTex);
      gl.deleteFramebuffer(trailFbo);
      gl.deleteBuffer(fsVbo);
      gl.deleteBuffer(instanceVbo);
      gl.deleteVertexArray(fsVao);
      gl.deleteVertexArray(trailVao);
      gl.deleteProgram(trailProg);
      gl.deleteProgram(finalProg);
    };
  }, [containerRef, headlineAnchorRef, taglineAnchorRef, onRingMove]);

  if (webglFailed) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
    />
  );
}
