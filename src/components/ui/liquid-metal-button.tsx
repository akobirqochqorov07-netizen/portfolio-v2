"use client";

import { Sparkles } from "lucide-react";
import type React from "react";
import { useEffect, useMemo, useRef, useState } from "react";

function canRunMetalShader(): boolean {
  if (typeof window === "undefined") return false;
  if (window.innerWidth < 768) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  return true;
}

function ensureShaderCanvasStyle() {
  const styleId = "shader-canvas-style-exploded";
  if (typeof document === "undefined" || document.getElementById(styleId)) return;
  const style = document.createElement("style");
  style.id = styleId;
  style.textContent = `
    .shader-container-exploded canvas {
      width: 100% !important;
      height: 100% !important;
      display: block !important;
      position: absolute !important;
      top: 0 !important;
      left: 0 !important;
      border-radius: 100px !important;
    }
    @keyframes ripple-animation {
      0% {
        transform: translate(-50%, -50%) scale(0);
        opacity: 0.6;
      }
      100% {
        transform: translate(-50%, -50%) scale(4);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
}

export interface LiquidMetalButtonProps {
  label?: string;
  children?: React.ReactNode;
  icon?: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  viewMode?: "text" | "icon";
  width?: number;
  height?: number;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function LiquidMetalButton({
  label = "Get Started",
  children,
  icon,
  onClick,
  viewMode = "text",
  width,
  height,
  href,
  target,
  rel,
  type = "button",
  disabled = false,
  className = "",
  ariaLabel,
}: LiquidMetalButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [inView, setInView] = useState(false);
  const [ripples, setRipples] = useState<
    Array<{ x: number; y: number; id: number }>
  >([]);
  const rootRef = useRef<HTMLDivElement>(null);
  const shaderRef = useRef<HTMLDivElement>(null);
  // biome-ignore lint/suspicious/noExplicitAny: External library without types
  const shaderMount = useRef<any>(null);
  const interactiveRef = useRef<HTMLButtonElement & HTMLAnchorElement>(null);
  const rippleId = useRef(0);
  const isHoveredRef = useRef(false);

  const dimensions = useMemo(() => {
    const h = height ?? 46;
    const w =
      width ??
      (viewMode === "icon"
        ? h
        : Math.max(142, (label?.length ?? 10) * 9 + (icon ? 46 : 34)));
    return {
      width: w,
      height: h,
      innerWidth: w - 4,
      innerHeight: h - 4,
      shaderWidth: w,
      shaderHeight: h,
    };
  }, [viewMode, width, height, label, icon]);

  useEffect(() => {
    ensureShaderCanvasStyle();
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "160px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || !canRunMetalShader()) {
      if (shaderMount.current?.destroy) {
        shaderMount.current.destroy();
        shaderMount.current = null;
      }
      return;
    }

    let cancelled = false;
    const loadShader = async () => {
      try {
        const { liquidMetalFragmentShader, ShaderMount } = await import("@paper-design/shaders");
        if (!cancelled && shaderRef.current) {
          if (shaderMount.current?.destroy) {
            shaderMount.current.destroy();
          }

          shaderMount.current = new ShaderMount(
            shaderRef.current,
            liquidMetalFragmentShader,
            {
              u_repetition: 4,
              u_softness: 0.5,
              u_shiftRed: 0.3,
              u_shiftBlue: 0.3,
              u_distortion: 0,
              u_contour: 0,
              u_angle: 45,
              u_scale: 8,
              u_shape: 1,
              u_offsetX: 0.1,
              u_offsetY: -0.1,
            },
            undefined,
            0.6,
          );
        }
      } catch {
        // Fallback metallic CSS ring remains visible if WebGL is unavailable
      }
    };

    loadShader();

    return () => {
      cancelled = true;
      if (shaderMount.current?.destroy) {
        shaderMount.current.destroy();
        shaderMount.current = null;
      }
    };
  }, [inView]);

  const handleMouseEnter = () => {
    isHoveredRef.current = true;
    setIsHovered(true);
    shaderMount.current?.setSpeed?.(1);
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
    setIsHovered(false);
    setIsPressed(false);
    shaderMount.current?.setSpeed?.(0.6);
  };

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    if (disabled) return;
    if (shaderMount.current?.setSpeed) {
      shaderMount.current.setSpeed(2.4);
      setTimeout(() => {
        if (isHoveredRef.current) {
          shaderMount.current?.setSpeed?.(1);
        } else {
          shaderMount.current?.setSpeed?.(0.6);
        }
      }, 300);
    }

    if (interactiveRef.current) {
      const rect = interactiveRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const ripple = { x, y, id: rippleId.current++ };

      setRipples((prev) => [...prev, ripple]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== ripple.id));
      }, 600);
    }

    onClick?.(e);
  };

  const content = children ?? (
    <>
      {viewMode === "icon" &&
        (icon ?? (
          <Sparkles
            size={16}
            style={{
              color: "#e4e4e7",
              filter: "drop-shadow(0px 1px 2px rgba(0, 0, 0, 0.5))",
              transition: "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)",
              transform: "scale(1)",
            }}
          />
        ))}
      {viewMode === "text" && (
        <span
          className="inline-flex items-center gap-2"
          style={{
            fontSize: "13px",
            color: "#f4f4f5",
            fontWeight: 600,
            letterSpacing: "0.04em",
            textShadow: "0px 1px 2px rgba(0, 0, 0, 0.55)",
            transition: "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)",
            transform: "scale(1)",
            whiteSpace: "nowrap",
          }}
        >
          <span>{label}</span>
          {icon}
        </span>
      )}
    </>
  );

  const interactiveStyle: React.CSSProperties = {
    position: "absolute",
    top: 0,
    left: 0,
    width: `${dimensions.width}px`,
    height: `${dimensions.height}px`,
    background: "transparent",
    border: "none",
    cursor: disabled ? "not-allowed" : "pointer",
    outline: "none",
    zIndex: 40,
    transformStyle: "preserve-3d",
    transform: "translateZ(25px)",
    transition:
      "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.4s ease, height 0.4s ease",
    overflow: "hidden",
    borderRadius: "100px",
  };

  const rippleElements = ripples.map((ripple) => (
    <span
      key={ripple.id}
      style={{
        position: "absolute",
        left: `${ripple.x}px`,
        top: `${ripple.y}px`,
        width: "20px",
        height: "20px",
        borderRadius: "50%",
        background:
          "radial-gradient(circle, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0) 70%)",
        pointerEvents: "none",
        animation: "ripple-animation 0.6s ease-out",
      }}
    />
  ));

  return (
    <div ref={rootRef} className={`relative inline-block ${className}`}>
      <div
        style={{
          perspective: "1000px",
          perspectiveOrigin: "50% 50%",
        }}
      >
        <div
          style={{
            position: "relative",
            width: `${dimensions.width}px`,
            height: `${dimensions.height}px`,
            transformStyle: "preserve-3d",
            transition:
              "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.4s ease, height 0.4s ease",
            transform: "none",
            opacity: disabled ? 0.55 : 1,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: `${dimensions.width}px`,
              height: `${dimensions.height}px`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              transformStyle: "preserve-3d",
              transition:
                "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.4s ease, height 0.4s ease, gap 0.4s ease",
              transform: "translateZ(20px)",
              zIndex: 30,
              pointerEvents: "none",
            }}
          >
            {content}
          </div>

          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: `${dimensions.width}px`,
              height: `${dimensions.height}px`,
              transformStyle: "preserve-3d",
              transition:
                "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.4s ease, height 0.4s ease",
              transform: `translateZ(10px) ${isPressed ? "translateY(1px) scale(0.98)" : "translateY(0) scale(1)"}`,
              zIndex: 20,
            }}
          >
            <div
              style={{
                width: `${dimensions.innerWidth}px`,
                height: `${dimensions.innerHeight}px`,
                margin: "2px",
                borderRadius: "100px",
                background: "linear-gradient(180deg, #202020 0%, #000000 100%)",
                boxShadow: isPressed
                  ? "inset 0px 2px 4px rgba(0, 0, 0, 0.4), inset 0px 1px 2px rgba(0, 0, 0, 0.3)"
                  : "none",
                transition:
                  "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.4s ease, height 0.4s ease, box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            />
          </div>

          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: `${dimensions.width}px`,
              height: `${dimensions.height}px`,
              transformStyle: "preserve-3d",
              transition:
                "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.4s ease, height 0.4s ease",
              transform: `translateZ(0px) ${isPressed ? "translateY(1px) scale(0.98)" : "translateY(0) scale(1)"}`,
              zIndex: 10,
            }}
          >
            <div
              style={{
                height: `${dimensions.height}px`,
                width: `${dimensions.width}px`,
                borderRadius: "100px",
                boxShadow: isPressed
                  ? "0px 0px 0px 1px rgba(0, 0, 0, 0.5), 0px 1px 2px 0px rgba(0, 0, 0, 0.3)"
                  : isHovered
                    ? "0px 0px 0px 1px rgba(0, 0, 0, 0.4), 0px 12px 6px 0px rgba(0, 0, 0, 0.05), 0px 8px 5px 0px rgba(0, 0, 0, 0.1), 0px 4px 4px 0px rgba(0, 0, 0, 0.15), 0px 1px 2px 0px rgba(0, 0, 0, 0.2)"
                    : "0px 0px 0px 1px rgba(0, 0, 0, 0.3), 0px 36px 14px 0px rgba(0, 0, 0, 0.02), 0px 20px 12px 0px rgba(0, 0, 0, 0.08), 0px 9px 9px 0px rgba(0, 0, 0, 0.12), 0px 2px 5px 0px rgba(0, 0, 0, 0.15)",
                transition:
                  "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.4s ease, height 0.4s ease, box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
                background:
                  "linear-gradient(135deg, #d4d4d8 0%, #52525b 45%, #e4e4e7 75%, #3f3f46 100%)",
              }}
            >
              <div
                ref={shaderRef}
                className="shader-container-exploded"
                style={{
                  borderRadius: "100px",
                  overflow: "hidden",
                  position: "relative",
                  width: `${dimensions.shaderWidth}px`,
                  maxWidth: `${dimensions.shaderWidth}px`,
                  height: `${dimensions.shaderHeight}px`,
                  transition: "width 0.4s ease, height 0.4s ease",
                }}
              />
            </div>
          </div>

          {href ? (
            <a
              ref={interactiveRef}
              href={href}
              target={target}
              rel={rel}
              onClick={handleClick}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onMouseDown={() => setIsPressed(true)}
              onMouseUp={() => setIsPressed(false)}
              style={interactiveStyle}
              aria-label={ariaLabel ?? label}
            >
              {rippleElements}
            </a>
          ) : (
            <button
              ref={interactiveRef}
              type={type}
              disabled={disabled}
              onClick={handleClick}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onMouseDown={() => setIsPressed(true)}
              onMouseUp={() => setIsPressed(false)}
              style={interactiveStyle}
              aria-label={ariaLabel ?? label}
            >
              {rippleElements}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export interface LiquidMetalFrameProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  onLightSurface?: boolean;
}

export function LiquidMetalFrame({
  children,
  className = "",
  innerClassName = "",
  onLightSurface = false,
}: LiquidMetalFrameProps) {
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const shaderRef = useRef<HTMLDivElement>(null);
  // biome-ignore lint/suspicious/noExplicitAny: External library without types
  const shaderMount = useRef<any>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "160px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    ensureShaderCanvasStyle();
  }, []);

  useEffect(() => {
    if (!inView || !canRunMetalShader()) {
      if (shaderMount.current?.destroy) {
        shaderMount.current.destroy();
        shaderMount.current = null;
      }
      return;
    }

    let cancelled = false;
    let ro: ResizeObserver | null = null;
    (async () => {
      try {
        const { liquidMetalFragmentShader, ShaderMount } = await import("@paper-design/shaders");
        if (!cancelled && shaderRef.current) {
          if (shaderMount.current?.destroy) {
            shaderMount.current.destroy();
          }
          shaderMount.current = new ShaderMount(
            shaderRef.current,
            liquidMetalFragmentShader,
            {
              u_repetition: 4,
              u_softness: 0.5,
              u_shiftRed: 0.3,
              u_shiftBlue: 0.3,
              u_distortion: 0,
              u_contour: 0,
              u_angle: 45,
              u_scale: 8,
              u_shape: 0,
              u_offsetX: 0.1,
              u_offsetY: -0.1,
            },
            undefined,
            0.6,
          );
          if (typeof ResizeObserver !== "undefined" && shaderRef.current) {
            ro = new ResizeObserver(() => {
              const canvas = shaderRef.current?.querySelector("canvas");
              if (canvas && shaderRef.current) {
                canvas.style.width = "100%";
                canvas.style.height = "100%";
              }
            });
            ro.observe(shaderRef.current);
          }
        }
      } catch {
        // Fallback metallic CSS ring remains visible if WebGL is unavailable
      }
    })();

    return () => {
      cancelled = true;
      ro?.disconnect();
      if (shaderMount.current?.destroy) {
        shaderMount.current.destroy();
        shaderMount.current = null;
      }
    };
  }, [inView]);

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => shaderMount.current?.setSpeed?.(1)}
      onMouseLeave={() => shaderMount.current?.setSpeed?.(0.6)}
      className={`relative inline-flex rounded-full p-[2px] overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.38)] ${className}`}
      style={{
        background:
          "linear-gradient(135deg, #d4d4d8 0%, #52525b 45%, #e4e4e7 75%, #3f3f46 100%)",
      }}
    >
      <div
        ref={shaderRef}
        className="shader-container-exploded pointer-events-none absolute inset-0 rounded-full overflow-hidden"
      />
      <div
        className={`relative z-10 inline-flex items-center rounded-full ${innerClassName}`}
        style={{
          background: onLightSurface
            ? "linear-gradient(180deg, rgba(250,250,250,0.96) 0%, rgba(235,235,238,0.96) 100%)"
            : "linear-gradient(180deg, #1b1b1e 0%, #09090b 100%)",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export default LiquidMetalButton;
