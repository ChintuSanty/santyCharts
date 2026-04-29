import { memo, useLayoutEffect, useRef } from "react";

export type LineCanvasProps = {
  points: readonly { px: number; py: number }[];
  stroke: string;
  width: number;
  height: number;
};

/** @public High-density polyline rasterized on Canvas 2D. */
export const LineCanvas = memo(function LineCanvas({ points, stroke, width, height }: LineCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const _canvas = canvasRef.current;
    if (!_canvas || points.length === 0) return;
    const ctx = _canvas.getContext("2d");
    if (!ctx) return;
    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
    _canvas.width = Math.floor(width * dpr);
    _canvas.height = Math.floor(height * dpr);
    _canvas.style.width = `${width}px`;
    _canvas.style.height = `${height}px`;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.beginPath();
    const p0 = points[0]!;
    ctx.moveTo(p0.px, p0.py);
    for (let i = 1; i < points.length; i++) {
      const p = points[i]!;
      ctx.lineTo(p.px, p.py);
    }
    ctx.stroke();
  }, [points, stroke, width, height]);

  return <canvas ref={canvasRef} width={width} height={height} role="presentation" aria-hidden />;
});
