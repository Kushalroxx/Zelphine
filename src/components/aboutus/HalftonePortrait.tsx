"use client";

import React, { useEffect, useRef, useState } from "react";

interface BallSample {
  /** Normalized grid position relative to center */
  dx: number;
  dy: number;
  r: number;
  g: number;
  b: number;
  /** High-contrast black-and-white luminance (0..255) */
  bw: number;
  /** Normalized luminance (0..1) for subtle dot sizing */
  luma: number;
}

interface HalftonePortraitProps {
  src: string;
  alt: string;
  isActive: boolean;
  /** Number of small circular dots horizontally across the portrait */
  columns?: number;
  /** Vertical crop bias (0 = top, 0.5 = center, 1 = bottom) */
  verticalBias?: number;
  className?: string;
}

/**
 * Renders a portrait as a fine hexagonal lattice of small joined circular dots
 * sampled from the real photograph. On hover / active state the dots shift to
 * crisp black-and-white and pull closer together so the portrait sharpens.
 */
export default function HalftonePortrait({
  src,
  alt,
  isActive,
  columns = 56,
  verticalBias = 0.2,
  className = "",
}: HalftonePortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const samplesRef = useRef<BallSample[]>([]);
  const metricsRef = useRef({ cellW: 0, baseRadius: 0 });
  const progressRef = useRef(0);
  const targetRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const [ready, setReady] = useState(false);

  const drawFrame = (progress: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const container = containerRef.current;
    if (!canvas || !ctx || !container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;
    if (width === 0 || height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(width * dpr);
    const targetH = Math.round(height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Clean warm-neutral canvas background shifts lighter on hover so B&W dots read crisply
    const bgVal = Math.round(244 + progress * 10);
    ctx.fillStyle = `rgb(${bgVal}, ${bgVal}, ${bgVal - (1 - progress) * 2})`;
    ctx.fillRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height / 2;

    const t = progress;
    // Dots move closer together toward center on hover
    const spreadScale = 1 - t * 0.08;
    // Dots enlarge slightly on hover to close gaps and sharpen the B&W portrait
    const radiusScale = 0.84 + t * 0.22;

    const { baseRadius } = metricsRef.current;
    const samples = samplesRef.current;
    const dotRadius = baseRadius * radiusScale;

    for (let i = 0; i < samples.length; i++) {
      const s = samples[i];
      const x = cx + s.dx * spreadScale;
      const y = cy + s.dy * spreadScale;

      // On hover, slightly modulate dot radius by darkness for authentic halftone B&W depth
      const halftoneWeight = 1 + t * ((1 - s.luma) * 0.14 - 0.04);
      const r = Math.max(0.9, dotRadius * halftoneWeight);

      const red = Math.round(s.r + (s.bw - s.r) * t);
      const green = Math.round(s.g + (s.bw - s.g) * t);
      const blue = Math.round(s.b + (s.bw - s.b) * t);

      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgb(${red}, ${green}, ${blue})`;
      ctx.fill();

      // Subtle rim/highlight only when resting so dots stay crisp at high density
      if (t < 0.85) {
        ctx.beginPath();
        ctx.arc(x - r * 0.24, y - r * 0.24, r * 0.26, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${0.14 * (1 - t)})`;
        ctx.fill();
      }
    }
  };

  const sampleImage = () => {
    const img = imgRef.current;
    const container = containerRef.current;
    if (!img || !img.complete || img.naturalWidth === 0 || !container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;
    if (width === 0 || height === 0) return;

    // Cover-crop onto offscreen canvas so faces stay centered
    const off = document.createElement("canvas");
    off.width = Math.max(180, Math.round(width));
    off.height = Math.max(180, Math.round(height));
    const offCtx = off.getContext("2d", { willReadFrequently: true });
    if (!offCtx) return;

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const boxRatio = off.width / off.height;
    let drawW = off.width;
    let drawH = off.height;
    let offsetX = 0;
    let offsetY = 0;

    if (imgRatio > boxRatio) {
      drawH = off.height;
      drawW = drawH * imgRatio;
      offsetX = (off.width - drawW) / 2;
    } else {
      drawW = off.width;
      drawH = drawW / imgRatio;
      offsetY = (off.height - drawH) * verticalBias;
    }

    offCtx.drawImage(img, offsetX, offsetY, drawW, drawH);
    const data = offCtx.getImageData(0, 0, off.width, off.height).data;

    // Fine hexagonal packing keeps small dots organically joined without grid lines
    const cellW = width / columns;
    const cellH = cellW * 0.87;
    const rows = Math.ceil(height / cellH) + 3;
    const cols = columns + 3;
    const baseRadius = cellW * 0.5;
    metricsRef.current = { cellW, baseRadius };

    const cx = width / 2;
    const cy = height / 2;
    const samples: BallSample[] = [];

    const readPixel = (px: number, py: number) => {
      const x = Math.max(0, Math.min(off.width - 1, Math.round(px)));
      const y = Math.max(0, Math.min(off.height - 1, Math.round(py)));
      const idx = (y * off.width + x) * 4;
      return [data[idx], data[idx + 1], data[idx + 2]];
    };

    for (let row = -1; row < rows; row++) {
      const rowOffset = row % 2 === 0 ? 0 : cellW * 0.5;
      for (let col = -1; col < cols; col++) {
        const x = col * cellW + rowOffset;
        const y = row * cellH;

        const pC = readPixel(x, y);
        const pL = readPixel(x - cellW * 0.25, y);
        const pR = readPixel(x + cellW * 0.25, y);

        const r = (pC[0] * 2 + pL[0] + pR[0]) / 4;
        const g = (pC[1] * 2 + pL[1] + pR[1]) / 4;
        const b = (pC[2] * 2 + pL[2] + pR[2]) / 4;

        // Perceptual luminance pushed slightly for crisp black-and-white hover dots
        const rawGray = 0.299 * r + 0.587 * g + 0.114 * b;
        const luma = rawGray / 255;
        const contrasted = ((luma - 0.5) * 1.28 + 0.5) * 255;
        const bw = Math.max(0, Math.min(255, contrasted));

        samples.push({
          dx: x - cx,
          dy: y - cy,
          r,
          g,
          b,
          bw,
          luma,
        });
      }
    }

    samplesRef.current = samples;
    setReady(true);
    drawFrame(progressRef.current);
  };

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      sampleImage();
    }

    const container = containerRef.current;
    if (!container) return;

    const ro = new ResizeObserver(() => {
      sampleImage();
    });
    ro.observe(container);

    return () => {
      ro.disconnect();
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, columns, verticalBias]);

  useEffect(() => {
    targetRef.current = isActive ? 1 : 0;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      progressRef.current = targetRef.current;
      drawFrame(progressRef.current);
      return;
    }

    const tick = () => {
      const diff = targetRef.current - progressRef.current;
      if (Math.abs(diff) < 0.004) {
        progressRef.current = targetRef.current;
        drawFrame(progressRef.current);
        rafRef.current = null;
        return;
      }
      progressRef.current += diff * 0.18;
      drawFrame(progressRef.current);
      rafRef.current = requestAnimationFrame(tick);
    };

    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(tick);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isActive]);

  return (
    <div
      ref={containerRef}
      className={`relative aspect-square w-full overflow-hidden bg-muted ${className}`}
    >
      {/* Real image stays in the DOM for SEO, screen readers, and immediate load */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        onLoad={sampleImage}
        crossOrigin="anonymous"
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          ready ? "opacity-0" : "opacity-100"
        }`}
        style={{ objectPosition: `50% ${Math.round(verticalBias * 100)}%` }}
      />

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full transition-transform duration-500 ease-out ${
          isActive ? "scale-[1.02]" : "scale-100"
        } ${ready ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
