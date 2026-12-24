'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, X, Volume2, ExternalLink } from 'lucide-react';
import { useAkobirLang } from '@/context/AkobirLangContext';
import { assetPath } from '@/lib/assetPath';

type GenreId = 'all' | 'hiphop' | 'phonk' | 'groove' | 'jazz_weeknd';

interface VibeTrack {
  id: string;
  title: string;
  artist: string;
  genre: Exclude<GenreId, 'all'>;
  genreLabel: string;
  audioSrc?: string;
  youtubeId?: string;
  externalUrl: string;
}

const GENRES: { id: GenreId; label: Record<'en' | 'uz' | 'ru', string> }[] = [
  { id: 'all', label: { en: 'All', uz: 'Barchasi', ru: 'Все' } },
  { id: 'hiphop', label: { en: 'Hip-Hop', uz: 'Hip-Hop', ru: 'Хип-хоп' } },
  { id: 'phonk', label: { en: 'Phonk & Funk', uz: 'Phonk & Funk', ru: 'Фонк и Фанк' } },
  { id: 'groove', label: { en: 'Pop & Groove', uz: 'Pop & Groove', ru: 'Поп и Грув' } },
  { id: 'jazz_weeknd', label: { en: 'Jazz & Weeknd', uz: 'Jazz & Weeknd', ru: 'Джаз и Weeknd' } },
];

const TRACKS: VibeTrack[] = [
  { id: '01', title: 'Shook Ones, Pt. II', artist: 'Mobb Deep', genre: 'hiphop', genreLabel: 'Hip-Hop', audioSrc: assetPath('/audio/shook-ones.m4a'), externalUrl: 'https://open.spotify.com/search/Mobb%20Deep%20Shook%20Ones' },
  { id: '02', title: 'Hypnotize', artist: 'The Notorious B.I.G.', genre: 'hiphop', genreLabel: 'Hip-Hop', audioSrc: assetPath('/audio/hypnotize.m4a'), externalUrl: 'https://open.spotify.com/search/Notorious%20BIG%20Hypnotize' },
  { id: '03', title: 'Lose Yourself', artist: 'Eminem', genre: 'hiphop', genreLabel: 'Hip-Hop', audioSrc: assetPath('/audio/lose-yourself.m4a'), externalUrl: 'https://open.spotify.com/search/Eminem%20Lose%20Yourself' },
  { id: '04', title: 'Praise The Lord (Da Shine)', artist: 'A$AP Rocky ft. Skepta', genre: 'hiphop', genreLabel: 'Hip-Hop', audioSrc: assetPath('/audio/praise-the-lord.m4a'), externalUrl: 'https://open.spotify.com/search/ASAP%20Rocky%20Praise%20The%20Lord' },
  { id: '05', title: 'A Milli (Instrumental)', artist: 'Lil Wayne', genre: 'hiphop', genreLabel: 'Hip-Hop', audioSrc: assetPath('/audio/a-milli.m4a'), externalUrl: 'https://open.spotify.com/search/Lil%20Wayne%20A%20Milli' },
  { id: '06', title: 'FUNK ABNORMAL (Slowed)', artist: 'DJ V12', genre: 'phonk', genreLabel: 'Phonk & Funk', audioSrc: assetPath('/audio/funk-abnormal.m4a'), externalUrl: 'https://open.spotify.com/search/FUNK%20ABNORMAL%20DJ%20V12' },
  { id: '07', title: 'Party Funk', artist: 'MAFIA', genre: 'phonk', genreLabel: 'Phonk & Funk', audioSrc: assetPath('/audio/mafia-party-funk.m4a'), externalUrl: 'https://open.spotify.com/search/MAFIA%20Party%20Funk' },
  { id: '08', title: 'Taka La DENTRO', artist: 'MAFIA', genre: 'phonk', genreLabel: 'Phonk & Funk', audioSrc: assetPath('/audio/mafia-taka-la-dentro.m4a'), externalUrl: 'https://open.spotify.com/search/MAFIA%20Taka%20La%20DENTRO' },
  { id: '09', title: 'MONTAGEM PEGADORA', artist: 'RUBIKDICE', genre: 'phonk', genreLabel: 'Phonk & Funk', audioSrc: assetPath('/audio/montagem-pegadora.m4a'), externalUrl: 'https://open.spotify.com/search/RUBIKDICE%20MONTAGEM%20PEGADORA' },
  { id: '10', title: 'Uptown Funk', artist: 'Mark Ronson ft. Bruno Mars', genre: 'groove', genreLabel: 'Pop & Groove', audioSrc: assetPath('/audio/uptown-funk.m4a'), externalUrl: 'https://open.spotify.com/search/Mark%20Ronson%20Uptown%20Funk' },
  { id: '11', title: 'Happy', artist: 'Pharrell Williams', genre: 'groove', genreLabel: 'Pop & Groove', audioSrc: assetPath('/audio/happy.m4a'), externalUrl: 'https://open.spotify.com/search/Pharrell%20Williams%20Happy' },
  { id: '12', title: 'Counting Stars', artist: 'OneRepublic', genre: 'groove', genreLabel: 'Pop & Groove', audioSrc: assetPath('/audio/counting-stars.m4a'), externalUrl: 'https://open.spotify.com/search/OneRepublic%20Counting%20Stars' },
  { id: '13', title: 'Maphupho (Dreams Come True)', artist: 'Justin Vibes ft. Onset Music', genre: 'groove', genreLabel: 'Pop & Groove', audioSrc: assetPath('/audio/maphupho.m4a'), externalUrl: 'https://open.spotify.com/search/Justin%20Vibes%20Maphupho' },
  { id: '14', title: 'Dubplate', artist: 'General Levy', genre: 'groove', genreLabel: 'Pop & Groove', audioSrc: assetPath('/audio/general-levy.m4a'), externalUrl: 'https://open.spotify.com/search/General%20Levy%20Dubplate' },
  { id: '15', title: 'Late Night Jazz Vibe', artist: 'Curated Jazz Session', genre: 'jazz_weeknd', genreLabel: 'Jazz', youtubeId: 'sMH9BsfVteE', externalUrl: 'https://youtu.be/sMH9BsfVteE?si=0dZRo3kmjmR5wVfO' },
  { id: '16', title: 'Blinding Lights', artist: 'The Weeknd', genre: 'jazz_weeknd', genreLabel: 'The Weeknd', youtubeId: '4NRXx6U8ABQ', externalUrl: 'https://www.youtube.com/watch?v=4NRXx6U8ABQ' },
  { id: '17', title: 'Starboy', artist: 'The Weeknd ft. Daft Punk', genre: 'jazz_weeknd', genreLabel: 'The Weeknd', youtubeId: '34Na4j8AVgA', externalUrl: 'https://www.youtube.com/watch?v=34Na4j8AVgA' },
  { id: '18', title: 'Save Your Tears', artist: 'The Weeknd', genre: 'jazz_weeknd', genreLabel: 'The Weeknd', youtubeId: 'XXYlFuWEuKI', externalUrl: 'https://www.youtube.com/watch?v=XXYlFuWEuKI' },
];

const UI_COPY = {
  en: { header: 'LIVING INK · PLAYLIST', openLink: 'Open track', ytNote: 'External YouTube track' },
  uz: { header: 'TIRIK SIYOH · PLEYLIST', openLink: 'Trekni ochish', ytNote: 'Tashqi YouTube trek' },
  ru: { header: 'ЖИВЫЕ ЧЕРНИЛА · ПЛЕЙЛИСТ', openLink: 'Открыть трек', ytNote: 'Внешний трек YouTube' },
} as const;

interface AudioSingleton {
  audio: HTMLAudioElement;
  ctx: AudioContext | null;
  analyser: AnalyserNode | null;
  trackId: string;
  playing: boolean;
  volume: number;
  currentSrc: string;
}

const FIRST_VISIT_AUDIO_KEY = 'akobir:dubplate-autoplay-done';

function getAudioSingleton(): AudioSingleton | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as { __akobirAudioSingleton?: AudioSingleton };
  if (!win.__akobirAudioSingleton) {
    const audio = new Audio();
    audio.preload = 'none';
    let shouldAutoplay = false;
    try {
      if (!window.localStorage.getItem(FIRST_VISIT_AUDIO_KEY)) {
        shouldAutoplay = true;
        window.localStorage.setItem(FIRST_VISIT_AUDIO_KEY, '1');
      }
    } catch {
      shouldAutoplay = false;
    }
    win.__akobirAudioSingleton = {
      audio,
      ctx: null,
      analyser: null,
      trackId: '14', // Dubplate from 0:00
      playing: shouldAutoplay,
      volume: 0.75,
      currentSrc: '',
    };
  }
  return win.__akobirAudioSingleton;
}

const VERTEX_SHADER = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// WebGL Fragment Shader: Domain-warped fBm Living Ink with Swirl, Droplets, Pointer Push, Bass Expansion & High-Frequency Fibers
const FRAGMENT_SHADER = `
precision highp float;

uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_bass;
uniform float u_highs;
uniform float u_reform;
uniform float u_playing;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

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

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = rot * p * 2.03;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);

  // Subtle pointer push (smooth organic displacement, no ring shockwave)
  vec2 m = (u_mouse - 0.5 * u_res) / min(u_res.x, u_res.y);
  vec2 toM = uv - m;
  float mDist = length(toM);
  vec2 push = normalize(toM + 0.0001) * exp(-mDist * 3.8) * 0.14;
  vec2 p = uv + push;

  // Gentle organic swirl
  float r = length(p);
  float sw = (0.35 + u_bass * 0.45) * exp(-r * 1.4) * sin(u_time * 0.35);
  float cs = cos(sw);
  float sn = sin(sw);
  p = mat2(cs, -sn, sn, cs) * p;

  // Two-stage domain-warped fBm
  float t = u_time * (0.14 + 0.18 * u_playing);
  vec2 q = vec2(fbm(p * 1.8 + vec2(t, -t * 0.6)), fbm(p * 1.8 + vec2(-t * 0.5, t * 0.8) + 4.2));
  vec2 w = vec2(fbm(p * 2.2 + 2.4 * q + vec2(t * 0.4)), fbm(p * 2.2 + 2.4 * q + 8.1));
  float warp = fbm(p * 1.9 + 2.1 * w);

  // High-frequency radial ink fibers (stronger melody reactivity)
  float ang = atan(p.y, p.x);
  float fiberNoise = fbm(vec2(ang * 4.5 + t * 0.9, r * 3.4 - t * 0.6));
  float fibers = (fiberNoise - 0.45) * (0.12 + u_highs * 0.72);

  // Compact focused ink radius inside left stage, reactive to bass
  float reformEase = u_reform * u_reform * (3.0 - 2.0 * u_reform);
  float baseR = (0.04 + 0.25 * reformEase) * (1.0 + u_bass * 0.55);

  // Invisible noise-distorted soft boundary (no circular clip)
  float field = r - (baseR + (warp - 0.45) * 0.34 + fibers);
  float ink = 1.0 - smoothstep(-0.025, 0.035, field);

  // Detached floating ink droplets
  float dropField = fbm(p * 3.8 + w * 1.6 - t * 0.35);
  float dropMask = smoothstep(0.68 - u_highs * 0.1, 0.74, dropField) * smoothstep(0.68, 0.18, r);
  ink = clamp(max(ink, dropMask * reformEase * 0.9), 0.0, 1.0);

  // Pure black & white monochrome ink contrast
  vec3 bg = vec3(0.035, 0.035, 0.042);
  vec3 fg = vec3(0.955, 0.95, 0.935);
  vec3 col = mix(bg, fg, ink);

  gl_FragColor = vec4(col, 1.0);
}
`;

export function VibePlayer() {
  const { lang } = useAkobirLang();
  const ui = UI_COPY[lang] ?? UI_COPY.en;
  const singleton = typeof window !== 'undefined' ? getAudioSingleton() : null;

  const [genre, setGenre] = useState<GenreId>('all');
  const [trackId, setTrackId] = useState(() => singleton?.trackId ?? TRACKS[0].id);
  const [playing, setPlaying] = useState(() => singleton?.playing ?? false);
  const [deckOpen, setDeckOpen] = useState(false);
  const [volume, setVolume] = useState(() => singleton?.volume ?? 0.75);
  const [currentTime, setCurrentTime] = useState(() => singleton?.audio.currentTime ?? 0);
  const [duration, setDuration] = useState(() => singleton?.audio.duration || 0);

  const track = useMemo(
    () => TRACKS.find((t) => t.id === trackId) ?? TRACKS[0],
    [trackId]
  );

  const filteredTracks = useMemo(
    () => (genre === 'all' ? TRACKS : TRACKS.filter((t) => t.genre === genre)),
    [genre]
  );

  const dialogRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const reformStartRef = useRef(0);
  const prevOpenerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onOpenDeck = () => {
      prevOpenerRef.current = document.activeElement as HTMLElement | null;
      setDeckOpen(true);
    };
    window.addEventListener('akobir:open-vibe-deck', onOpenDeck);
    return () => window.removeEventListener('akobir:open-vibe-deck', onOpenDeck);
  }, []);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('akobir:vibe-state', { detail: { playing } }));
  }, [playing]);

  // Persistent singleton audio listeners
  useEffect(() => {
    const s = getAudioSingleton();
    if (!s) return;
    const { audio } = s;

    const onTime = () => setCurrentTime(audio.currentTime);
    const onMeta = () => {
      setDuration(audio.duration || 0);
    };
    const onEnded = () => {
      const idx = TRACKS.findIndex((t) => t.id === s.trackId);
      const next = TRACKS[(idx + 1) % TRACKS.length];
      s.trackId = next.id;
      reformStartRef.current = performance.now();
      setTrackId(next.id);
    };

    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('loadedmetadata', onMeta);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('loadedmetadata', onMeta);
      audio.removeEventListener('ended', onEnded);
    };
  }, []);

  // Sync audio playback & single createMediaElementSource call
  useEffect(() => {
    const s = getAudioSingleton();
    if (!s) return;
    s.trackId = track.id;
    s.playing = playing;
    const { audio } = s;

    if (!track.audioSrc) {
      audio.pause();
      return;
    }

    if (s.currentSrc !== track.audioSrc) {
      s.currentSrc = track.audioSrc;
      audio.src = track.audioSrc;
      audio.load();
      setCurrentTime(0);
      setDuration(0);
    }

    if (playing) {
      if (!s.ctx) {
        try {
          const AudioCtx =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
          if (AudioCtx) {
            const ctx = new AudioCtx();
            const analyser = ctx.createAnalyser();
            analyser.fftSize = 128;
            analyser.smoothingTimeConstant = 0.42;
            const srcNode = ctx.createMediaElementSource(audio);
            srcNode.connect(analyser);
            analyser.connect(ctx.destination);
            s.ctx = ctx;
            s.analyser = analyser;
          }
        } catch {
          // Safe fallback
        }
      }
      if (s.ctx?.state === 'suspended') s.ctx.resume().catch(() => {});
      if (audio.paused) {
        audio.play().catch(() => {
          const unlock = () => {
            if (s.ctx?.state === 'suspended') s.ctx.resume().catch(() => {});
            if (s.playing) s.audio.play().catch(() => {});
            window.removeEventListener('pointerdown', unlock);
            window.removeEventListener('touchstart', unlock);
            window.removeEventListener('keydown', unlock);
          };
          window.addEventListener('pointerdown', unlock, { once: true });
          window.addEventListener('touchstart', unlock, { once: true });
          window.addEventListener('keydown', unlock, { once: true });
        });
      }
    } else {
      audio.pause();
    }
  }, [playing, track]);

  useEffect(() => {
    const s = getAudioSingleton();
    if (!s) return;
    s.volume = volume;
    s.audio.volume = volume;
  }, [volume]);

  // Focus trap + Esc + Body scroll lock
  useEffect(() => {
    if (!deckOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const root = dialogRef.current;
    const getFocusable = () =>
      root
        ? Array.from(
            root.querySelectorAll<HTMLElement>(
              'button, a[href], input, [tabindex]:not([tabindex="-1"])'
            )
          ).filter((el) => !el.hasAttribute('disabled'))
        : [];

    const first = getFocusable()[0];
    first?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDeckOpen(false);
        return;
      }
      if (e.key === 'Tab' && root) {
        const items = getFocusable();
        if (!items.length) return;
        const firstEl = items[0];
        const lastEl = items[items.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      prevOpenerRef.current?.focus();
    };
  }, [deckOpen]);

  // 60fps WebGL Living Ink Shader Loop (stops completely when closed)
  useEffect(() => {
    if (!deckOpen) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { alpha: false, antialias: false });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );
    const aPos = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');
    const uBass = gl.getUniformLocation(prog, 'u_bass');
    const uHighs = gl.getUniformLocation(prog, 'u_highs');
    const uReform = gl.getUniformLocation(prog, 'u_reform');
    const uPlaying = gl.getUniformLocation(prog, 'u_playing');

    const resize = () => {
      const parent = canvas.parentElement;
      const w = parent?.clientWidth || 860;
      const h = parent?.clientHeight || 580;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    window.addEventListener('resize', resize);

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const freqData = new Uint8Array(64);
    let smoothBass = 0;
    let smoothHighs = 0;
    let prevBass = 0;
    let beatPulse = 0;
    let raf = 0;
    reformStartRef.current = performance.now();

    const render = (now: number) => {
      const s = getAudioSingleton();
      let bassRaw = 0;
      let highsRaw = 0;
      if (s?.analyser && s.playing && !reduceMotion) {
        s.analyser.getByteFrequencyData(freqData);
        for (let i = 0; i < 6; i++) bassRaw += freqData[i] || 0;
        for (let i = 14; i < 38; i++) highsRaw += freqData[i] || 0;
        bassRaw /= 6 * 255;
        highsRaw /= 24 * 255;
      }

      const onset = Math.max(0, bassRaw - prevBass);
      prevBass = bassRaw;
      beatPulse = Math.max(beatPulse * 0.84, onset * 2.4);
      smoothBass += (Math.min(1, bassRaw * 0.85 + beatPulse * 0.55) - smoothBass) * 0.34;
      smoothHighs += (Math.min(1, highsRaw * 1.35) - smoothHighs) * 0.28;

      const reform = reduceMotion ? 1 : Math.min(1, (now - reformStartRef.current) / 700);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, reduceMotion ? 1.2 : now * 0.001);
      gl.uniform2f(
        uMouse,
        pointerRef.current.x * dpr || canvas.width * 0.5,
        canvas.height - pointerRef.current.y * dpr || canvas.height * 0.5
      );
      gl.uniform1f(uBass, smoothBass);
      gl.uniform1f(uHighs, smoothHighs);
      gl.uniform1f(uReform, reform);
      gl.uniform1f(uPlaying, s?.playing && !reduceMotion ? 1 : 0);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!reduceMotion) {
        raf = requestAnimationFrame(render);
      }
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('resize', resize);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [deckOpen]);

  const selectTrack = (nextTrack: VibeTrack) => {
    reformStartRef.current = performance.now();
    setTrackId(nextTrack.id);
    setPlaying(true);
  };

  const stepTrack = (dir: 1 | -1) => {
    const list = filteredTracks.length ? filteredTracks : TRACKS;
    const idx = list.findIndex((t) => t.id === track.id);
    const nextIdx = idx === -1 ? 0 : (idx + dir + list.length) % list.length;
    selectTrack(list[nextIdx]);
  };

  const formatTime = (sec: number) => {
    if (!Number.isFinite(sec) || sec <= 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const s = getAudioSingleton();
    if (!s || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    s.audio.currentTime = ratio * duration;
    setCurrentTime(s.audio.currentTime);
  };

  const progressPct = duration ? (currentTime / duration) * 100 : 0;

  return (
    <>
      {deckOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Living Ink Playlist"
          className="fixed inset-0 z-[125] flex items-center justify-center p-3 sm:p-6"
        >
          {/* Blurred backdrop behind card */}
          <div
            onClick={() => setDeckOpen(false)}
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
          />

          {/* Centered Living Ink Card Modal */}
          <div
            ref={dialogRef}
            className="relative z-10 w-full max-w-4xl h-[84vh] max-h-[640px] rounded-[30px] border border-white/15 bg-[#09090B] text-[#F3F2EE] shadow-[0_40px_100px_rgba(0,0,0,0.8)] flex flex-col justify-between overflow-hidden select-none"
          >
            {/* Top Bar */}
            <header className="relative px-5 sm:px-8 pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center justify-between sm:justify-start gap-4">
              <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-white/75">
                {ui.header}
              </span>
              <button
                type="button"
                onClick={() => setDeckOpen(false)}
                aria-label="Close playlist"
                className="sm:hidden w-9 h-9 flex items-center justify-end text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav
              aria-label="Music genres"
              className="flex items-center gap-4 sm:gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {GENRES.map((g) => {
                const isActive = genre === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGenre(g.id)}
                    className={`shrink-0 text-xs uppercase tracking-[0.2em] cursor-pointer transition-opacity ${
                      isActive ? 'text-white font-bold underline underline-offset-8' : 'text-white/50 hover:text-white/85'
                    }`}
                  >
                    {g.label[lang] ?? g.label.en}
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setDeckOpen(false)}
              aria-label="Close playlist"
              className="hidden sm:flex w-10 h-10 items-center justify-center text-white/80 hover:text-white cursor-pointer transition-opacity"
            >
              <X className="w-5 h-5" />
            </button>
          </header>

            {/* Center Stage: Left Focused Living Ink Canvas · Right Clean Track List */}
            <div className="relative flex-1 grid grid-cols-1 lg:grid-cols-12 items-stretch px-5 sm:px-8 gap-5 overflow-hidden py-3">
              {/* Left: Compact Focused WebGL Living Ink Stage */}
              <div
                onPointerMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  pointerRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
                }}
                className="lg:col-span-6 relative min-h-[220px] sm:min-h-[300px] flex flex-col justify-end overflow-hidden"
              >
                <canvas
                  ref={canvasRef}
                  aria-hidden
                  className="absolute inset-0 w-full h-full pointer-events-none"
                />
                <div className="relative pointer-events-none mix-blend-difference pb-2">
                  <p className="text-[11px] uppercase tracking-[0.26em] text-white mb-1.5">
                    {track.artist} · {track.genreLabel}
                  </p>
                  <h2
                    className="font-black uppercase tracking-tighter leading-[0.92] text-white break-words max-w-full"
                    style={{ fontSize: 'clamp(1.75rem, 3.6vw, 3.1rem)' }}
                  >
                    {track.title}
                  </h2>
                  {track.youtubeId && (
                    <a
                      href={track.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pointer-events-auto mt-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white hover:opacity-75 underline underline-offset-4"
                    >
                      <span>{ui.ytNote}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Right: Clean Unobstructed Track List (justify-start so top items 01..05 never clip!) */}
              <div className="lg:col-span-6 max-h-[30vh] lg:max-h-[46vh] overflow-y-auto pr-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden flex flex-col justify-start gap-1.5">
              {filteredTracks.map((item) => {
                const isCurrent = item.id === track.id;
                return (
                  <div
                    key={item.id}
                    className="group flex items-center justify-between gap-3 py-1"
                  >
                    <button
                      type="button"
                      onClick={() => selectTrack(item)}
                      className={`text-left text-lg sm:text-2xl font-black uppercase tracking-tight truncate cursor-pointer transition-opacity ${
                        isCurrent ? 'text-white opacity-100' : 'text-white opacity-35 hover:opacity-75'
                      }`}
                    >
                      <span className="text-xs font-mono mr-3 opacity-60">{item.id}</span>
                      {item.title}
                    </button>

                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={ui.openLink}
                      aria-label={`${ui.openLink}: ${item.title}`}
                      className="opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity text-white/70 hover:text-white shrink-0 p-1"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>

            {/* Bottom Transport & Seek Bar inside Card */}
            <footer className="relative px-5 sm:px-8 pb-5 sm:pb-6 flex flex-col gap-3">
            {/* Seek Bar */}
            <div className="flex items-center gap-3 w-full">
              <span className="text-[11px] font-mono text-white/60 w-9">
                {formatTime(currentTime)}
              </span>
              <div
                onClick={handleSeek}
                className="relative flex-1 h-4 flex items-center cursor-pointer"
              >
                <div className="w-full h-px bg-white/25" />
                <div
                  className="absolute left-0 h-px bg-white"
                  style={{ width: `${progressPct}%` }}
                />
                {/* Acid-Lime ONLY on the progress dot */}
                <span
                  className="absolute -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#C8FF00] shadow-[0_0_12px_rgba(200,255,0,0.8)]"
                  style={{ left: `${progressPct}%` }}
                />
              </div>
              <span className="text-[11px] font-mono text-white/60 w-9 text-right">
                {formatTime(duration)}
              </span>
            </div>

            {/* Transport + Volume */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  onClick={() => stepTrack(-1)}
                  aria-label="Previous track"
                  className="text-white/70 hover:text-white cursor-pointer transition-colors"
                >
                  <SkipBack className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? 'Pause' : 'Play'}
                  className="text-white hover:opacity-75 cursor-pointer transition-opacity"
                >
                  {playing ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                </button>
                <button
                  type="button"
                  onClick={() => stepTrack(1)}
                  aria-label="Next track"
                  className="text-white/70 hover:text-white cursor-pointer transition-colors"
                >
                  <SkipForward className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center gap-2.5">
                <Volume2 className="w-4 h-4 text-white/60" />
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  aria-label="Volume"
                  className="w-24 sm:w-32 accent-white cursor-pointer h-1"
                />
              </div>
            </div>
          </footer>
          </div>
        </div>
      )}
    </>
  );
}
