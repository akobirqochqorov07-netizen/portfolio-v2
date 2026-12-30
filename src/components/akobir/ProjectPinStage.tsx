'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { AllProjectItem } from '@/data/akobirPortfolio';
import { LiquidMetalButton } from '@/components/ui/liquid-metal-button';

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }
`;

// --- Bake pass 1 (once per image, at source resolution) ---
// light pre-blur (4 bilinear taps) kills JPEG noise, then colour-aware Sobel:
// the strongest of R/G/B gradients wins, so edges between colours of equal brightness survive.
const GRAD_FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uTexel;
vec3 C(vec2 p){
  vec2 h = uTexel * 0.5;
  return 0.25 * (texture2D(uTex, p + vec2(h.x, h.y)).rgb + texture2D(uTex, p + vec2(-h.x, h.y)).rgb
               + texture2D(uTex, p + vec2(h.x, -h.y)).rgb + texture2D(uTex, p - h).rgb);
}
void main(){
  vec2 d = uTexel;
  vec3 tl = C(vUv + vec2(-d.x, d.y)), t = C(vUv + vec2(0.0, d.y)), tr = C(vUv + d);
  vec3 l  = C(vUv - vec2(d.x, 0.0)),                                r  = C(vUv + vec2(d.x, 0.0));
  vec3 bl = C(vUv - d),              b = C(vUv - vec2(0.0, d.y)),   br = C(vUv + vec2(d.x, -d.y));
  vec3 gx = -tl - 2.0*l - bl + tr + 2.0*r + br;
  vec3 gy = -bl - 2.0*b - br + tl + 2.0*t + tr;
  vec3 m2 = gx*gx + gy*gy;
  vec2 g = m2.r > m2.g ? (m2.r > m2.b ? vec2(gx.r, gy.r) : vec2(gx.b, gy.b))
                       : (m2.g > m2.b ? vec2(gx.g, gy.g) : vec2(gx.b, gy.b));
  float m = length(g);
  vec2 dir = m > 1e-5 ? g / m : vec2(0.0);
  gl_FragColor = vec4(clamp(m * 0.35, 0.0, 1.0), dir * 0.5 + 0.5, 1.0);
}
`;

// --- Bake pass 2: non-maximum suppression (1px-thin lines) + soft hysteresis ---
const EDGE_FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uGrad;
uniform vec2 uTexel;
uniform float uLo, uHi;
float M(vec2 p){ return texture2D(uGrad, p).r; }
void main(){
  vec4 c = texture2D(uGrad, vUv);
  float m = c.r;
  vec2 dir = c.gb * 2.0 - 1.0;
  vec2 o = sign(dir) * step(0.3827, abs(dir)) * uTexel; // nearest of 8 directions
  float e = m * step(M(vUv + o), m) * step(M(vUv - o), m);
  vec2 X = vec2(uTexel.x, 0.0), Y = vec2(0.0, uTexel.y);
  float nb = max(max(max(M(vUv + X), M(vUv - X)), max(M(vUv + Y), M(vUv - Y))),
                 max(max(M(vUv + X + Y), M(vUv - X - Y)), max(M(vUv + X - Y), M(vUv - X + Y))));
  float strong = smoothstep(uLo, uHi, e);
  float weak = step(uLo * 0.6, e) * step(uHi, nb) * 0.6; // faint edge kept only next to a strong one
  float v = max(strong, weak);
  gl_FragColor = vec4(v, v, v, 1.0);
}
`;

// --- Display: baked line map -> liquid wave -> photo ---
const FRAG = `
precision mediump float;
varying vec2 vUv;
uniform sampler2D uTex, uEdge;
uniform float uReveal, uTime, uFade;
void main(){
  vec3 wire = vec3(0.92) * texture2D(uEdge, vUv).r * 0.7;
  vec3 photo = texture2D(uTex, vUv).rgb;
  float front = uReveal * 1.14 - 0.07;
  float wy = front + 0.022*sin(vUv.x*8.0 + uTime*1.6) + 0.011*sin(vUv.x*19.0 - uTime*2.7);
  float m = 1.0 - smoothstep(wy - 0.004, wy + 0.004, vUv.y);
  float glow = exp(-abs(vUv.y - wy) * 70.0) * smoothstep(0.0, 0.03, uReveal) * (1.0 - smoothstep(0.97, 1.0, uReveal));
  vec3 col = mix(wire, photo, m) + vec3(0.8, 1.0, 0.0) * glow * 0.55;
  gl_FragColor = vec4(col * uFade, 1.0);
}
`;

const smooth = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

// progress (0..1 over whole pin) -> which project, wave progress, fade
// per project: 15% wireframe holds, 60% wave passes, 25% finished image holds (then eases out)
function phaseOf(p: number, n: number) {
  const seg = Math.min(n - 0.0001, Math.max(0, p * n));
  const i = Math.floor(seg);
  const t = seg - i;
  const reveal = smooth(0.15, 0.75, t);
  const fadeIn = i === 0 ? 1 : smooth(0, 0.06, t);
  const fadeOut = i === n - 1 ? 1 : 1 - smooth(0.93, 1, t);
  return { i, reveal, fade: Math.min(fadeIn, fadeOut) };
}

function SimpleSlide({ src, i, n, progress }: { src: string; i: number; n: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, (v) => {
    const { i: cur, fade } = phaseOf(v, n);
    return cur === i ? fade : 0;
  });
  return (
    <motion.img
      src={src}
      alt=""
      draggable={false}
      style={{ opacity }}
      className="absolute inset-0 w-full h-full object-contain"
    />
  );
}

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  return s;
}

function link(gl: WebGLRenderingContext, frag: string) {
  const p = gl.createProgram()!;
  gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, VERT));
  gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, frag));
  gl.bindAttribLocation(p, 0, 'aPos');
  gl.linkProgram(p);
  return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
}

function makeTex(gl: WebGLRenderingContext, filter: number, w: number, h: number, src?: TexImageSource) {
  const tex = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  if (src) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
  else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
  return tex;
}

// Render a full-screen pass of `prog` into `target` (w x h).
function pass(gl: WebGLRenderingContext, prog: WebGLProgram, target: WebGLTexture, w: number, h: number, input: WebGLTexture) {
  const fb = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, target, 0);
  gl.viewport(0, 0, w, h);
  gl.useProgram(prog);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, input);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.deleteFramebuffer(fb);
}

interface Tex {
  tex: WebGLTexture;
  edge: WebGLTexture;
}

/** Scroll-pinned stage: 4 projects swap one by one, each drawn as shader wireframe -> screenshot. */
export function ProjectPinStage({ items, openLabel }: { items: AllProjectItem[]; openLabel: string }) {
  const n = items.length;
  const outerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pRef = useRef(0);
  const visibleRef = useRef(true);
  const isMobileRef = useRef(false);
  const mobileIdxRef = useRef(0);
  const mobileRevealStartRef = useRef(0);
  const [simple, setSimple] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [idx, setIdx] = useState(0);
  const [aspects, setAspects] = useState<number[]>(() => items.map(() => 16 / 10));

  const { scrollYProgress } = useScroll({ target: outerRef, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    pRef.current = v;
    if (isMobileRef.current) return;
    const { i } = phaseOf(v, n);
    setIdx((prev) => (prev === i ? prev : i));
  });

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => {
      isMobileRef.current = mq.matches;
      setIsMobile(mq.matches);
      if (mq.matches) {
        mobileRevealStartRef.current = performance.now();
      }
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const selectMobileProject = (nextIdx: number) => {
    const wrapped = (nextIdx + n) % n;
    mobileIdxRef.current = wrapped;
    mobileRevealStartRef.current = performance.now();
    setIdx(wrapped);
  };

  // Reduced motion -> simple crossfade (no WebGL); mobile & desktop both get the wireframe-to-photo shader
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setSimple(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (visibleRef.current = e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (simple) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { antialias: false });
    if (!gl) {
      setSimple(true);
      return;
    }

    const prog = link(gl, FRAG);
    const gradProg = link(gl, GRAD_FRAG);
    const edgeProg = link(gl, EDGE_FRAG);
    if (!prog || !gradProg || !edgeProg) {
      setSimple(true);
      return;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    gl.useProgram(gradProg);
    gl.uniform1i(gl.getUniformLocation(gradProg, 'uTex'), 0);
    const gradTexel = gl.getUniformLocation(gradProg, 'uTexel');
    gl.useProgram(edgeProg);
    gl.uniform1i(gl.getUniformLocation(edgeProg, 'uGrad'), 0);
    const edgeTexel = gl.getUniformLocation(edgeProg, 'uTexel');
    gl.uniform1f(gl.getUniformLocation(edgeProg, 'uLo'), 0.1);
    gl.uniform1f(gl.getUniformLocation(edgeProg, 'uHi'), 0.22);

    gl.useProgram(prog);
    const U = {
      reveal: gl.getUniformLocation(prog, 'uReveal'),
      time: gl.getUniformLocation(prog, 'uTime'),
      fade: gl.getUniformLocation(prog, 'uFade'),
    };
    gl.uniform1i(gl.getUniformLocation(prog, 'uTex'), 0);
    gl.uniform1i(gl.getUniformLocation(prog, 'uEdge'), 1);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

    // Edge map is computed once per screenshot, at its native resolution.
    const bake = (src: WebGLTexture, w: number, h: number) => {
      const grad = makeTex(gl, gl.NEAREST, w, h);
      const edge = makeTex(gl, gl.LINEAR, w, h);
      gl.useProgram(gradProg);
      gl.uniform2f(gradTexel, 1 / w, 1 / h);
      pass(gl, gradProg, grad, w, h, src);
      gl.useProgram(edgeProg);
      gl.uniform2f(edgeTexel, 1 / w, 1 / h);
      pass(gl, edgeProg, edge, w, h, grad);
      gl.deleteTexture(grad);
      gl.useProgram(prog);
      return edge;
    };

    const texs: (Tex | null)[] = items.map(() => null);
    let dead = false;
    items.forEach((it, i) => {
      if (!it.previewImage) return;
      const img = new Image();
      img.onload = () => {
        if (dead) return;
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const tex = makeTex(gl, gl.LINEAR, w, h, img);
        const edge = it.wireframeImage ? makeTex(gl, gl.LINEAR, 1, 1) : bake(tex, w, h);
        texs[i] = { tex, edge };
        setAspects((a) => a.map((v, k) => (k === i ? w / h : v)));
        if (it.wireframeImage) {
          const wImg = new Image();
          wImg.onload = () => {
            if (dead || !texs[i]) return;
            gl.bindTexture(gl.TEXTURE_2D, texs[i]!.edge);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, wImg);
          };
          wImg.src = it.wireframeImage;
        }
      };
      img.src = it.previewImage;
    });

    let raf = 0;
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!visibleRef.current) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      const mobileElapsed = (now - mobileRevealStartRef.current) / 1000;
      const mobileReveal = smooth(0.15, 1.35, mobileElapsed);
      const { i, reveal, fade } = isMobileRef.current
        ? { i: mobileIdxRef.current, reveal: mobileReveal, fade: 1 }
        : phaseOf(pRef.current, n);
      const t = texs[i];
      if (!t) {
        gl.clearColor(0, 0, 0, 1);
        gl.clear(gl.COLOR_BUFFER_BIT);
        return;
      }
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, t.edge);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, t.tex);
      gl.uniform1f(U.reveal, reveal);
      gl.uniform1f(U.time, now / 1000);
      gl.uniform1f(U.fade, fade);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      texs.forEach((t) => {
        if (!t) return;
        gl.deleteTexture(t.tex);
        gl.deleteTexture(t.edge);
      });
      gl.deleteBuffer(buf);
      [prog, gradProg, edgeProg].forEach((p) => gl.deleteProgram(p));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [simple, n]);

  const cur = items[idx] ?? items[0];
  const aspect = aspects[idx] ?? 16 / 10;

  return (
    <div ref={outerRef} className="relative z-10 -mx-4 sm:-mx-8 md:-mx-10 h-auto md:h-[500svh]">
      {/* Desktop: sticky 100svh pin; Mobile: compact flow so GlassFolders appear immediately below */}
      <div className="relative md:sticky md:top-0 h-auto md:h-[100svh] flex flex-col items-center justify-center gap-2.5 sm:gap-3 px-4 pt-2 pb-4 md:pt-[5.5rem] md:pb-5">
        <div className="w-full flex items-center justify-between max-w-6xl">
          <span className="font-mono text-xs tracking-widest" style={{ color: 'var(--text-muted)' }}>
            <strong style={{ color: 'var(--accent-text)' }}>{String(idx + 1).padStart(2, '0')}</strong> /{' '}
            {String(n).padStart(2, '0')}
          </span>
          <div className="flex items-center gap-1">
            {items.map((it, k) => (
              <button
                key={it.name}
                type="button"
                aria-label={`Project ${k + 1}: ${it.name}`}
                onClick={() => (isMobile ? selectMobileProject(k) : undefined)}
                className="min-h-[44px] md:min-h-0 flex items-center justify-center px-1 md:px-0 cursor-pointer md:cursor-default"
              >
                <span
                  className="h-1.5 md:h-1 rounded-full transition-all duration-300"
                  style={{
                    width: k === idx ? 28 : 10,
                    backgroundColor: k === idx ? 'var(--accent)' : 'var(--border-subtle)',
                  }}
                />
              </button>
            ))}
          </div>
        </div>

        <div
          className="relative rounded-[18px] sm:rounded-[26px] overflow-hidden border border-white/15 bg-black shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
          style={{ aspectRatio: aspect, width: `min(100%, calc((100svh - 15rem) * ${aspect}))` }}
        >
          {simple ? (
            items.map((it, i) =>
              it.previewImage ? (
                <SimpleSlide key={it.name} src={it.previewImage} i={i} n={n} progress={scrollYProgress} />
              ) : null,
            )
          ) : (
            <canvas ref={canvasRef} className="block w-full h-full" />
          )}
        </div>

        <div className="w-full flex items-center justify-between gap-3 max-w-6xl">
          <p className="text-sm sm:text-base font-semibold uppercase tracking-tight" style={{ color: 'var(--text-primary)' }}>
            {cur.name}
            <span className="ml-3 text-xs font-normal normal-case tracking-normal" style={{ color: 'var(--text-muted)' }}>
              {cur.tag}
            </span>
          </p>
          <LiquidMetalButton
            label={openLabel}
            href={cur.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            icon={<ArrowUpRight className="w-3.5 h-3.5" />}
          />
        </div>
      </div>
    </div>
  );
}
