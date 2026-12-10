import { useEffect, useRef } from "react";

export function ChronographCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const parallaxRef = useRef({ tx: 0, ty: 0, cx: 0, cy: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 460;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    let rafId = 0;
    const start = performance.now();

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      parallaxRef.current.tx = Math.max(-1, Math.min(1, nx)) * 8;
      parallaxRef.current.ty = Math.max(-1, Math.min(1, ny)) * 8;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const draw = (now: number) => {
      const elapsed = (now - start) / 1000;
      const p = parallaxRef.current;
      p.cx += (p.tx - p.cx) * 0.08;
      p.cy += (p.ty - p.cy) * 0.08;

      ctx.clearRect(0, 0, size, size);

      const cx = size / 2 + p.cx;
      const cy = size / 2 + p.cy;

      // 1. Midnight navy + crimson radial backlight
      const glow = ctx.createRadialGradient(cx, cy, 40, cx, cy, 220);
      glow.addColorStop(0, "rgba(15, 23, 42, 0.9)");
      glow.addColorStop(0.55, "rgba(153, 27, 27, 0.16)");
      glow.addColorStop(1, "rgba(5, 5, 7, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, 220, 0, Math.PI * 2);
      ctx.fill();

      // 2. Slowly rotating outer bezel with 60 blood-red calibration ticks
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(elapsed * 0.05);
      ctx.strokeStyle = "rgba(148, 163, 184, 0.16)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, 198, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < 60; i++) {
        const angle = (i / 60) * Math.PI * 2;
        const isMajor = i % 5 === 0;
        const r1 = isMajor ? 182 : 189;
        const r2 = 198;
        ctx.strokeStyle = isMajor ? "#DC2626" : "rgba(220, 38, 38, 0.38)";
        ctx.lineWidth = isMajor ? 2 : 1;
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * r1, Math.sin(angle) * r1);
        ctx.lineTo(Math.cos(angle) * r2, Math.sin(angle) * r2);
        ctx.stroke();
      }
      ctx.restore();

      // 3. Counter-rotating midnight-navy dashed mechanical ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-elapsed * 0.11);
      ctx.setLineDash([8, 10]);
      ctx.strokeStyle = "#1E3A8A";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 158, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // 4. Dark inner dial
      ctx.save();
      ctx.translate(cx, cy);
      ctx.fillStyle = "rgba(10, 15, 28, 0.88)";
      ctx.strokeStyle = "rgba(148, 163, 184, 0.2)";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(0, 0, 132, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Inner sub-ring
      ctx.strokeStyle = "rgba(220, 38, 38, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, 108, 0, Math.PI * 2);
      ctx.stroke();

      // Sweeping crimson second hand
      const sweepAngle = (elapsed * (Math.PI * 2)) / 12 - Math.PI / 2;
      ctx.strokeStyle = "#EF4444";
      ctx.lineWidth = 2;
      ctx.shadowColor = "rgba(239, 68, 68, 0.6)";
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(-Math.cos(sweepAngle) * 20, -Math.sin(sweepAngle) * 20);
      ctx.lineTo(Math.cos(sweepAngle) * 124, Math.sin(sweepAngle) * 124);
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Center pivot
      ctx.fillStyle = "#DC2626";
      ctx.beginPath();
      ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
      ctx.fill();

      // Center telemetry overlay text
      ctx.textAlign = "center";
      ctx.fillStyle = "#94A3B8";
      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.fillText("SYSTEM TELEMETRY", 0, -24);

      ctx.fillStyle = "#F8FAFC";
      ctx.font = '600 12px "JetBrains Mono", monospace';
      ctx.fillText("ACTIVE // GGV-CSE", 0, 36);
      ctx.restore();

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <div className="chronograph-wrap relative flex items-center justify-center">
      <canvas
        ref={canvasRef}
        className="h-[340px] w-[340px] sm:h-[420px] sm:w-[420px] lg:h-[460px] lg:w-[460px]"
        aria-label="Interactive Chronograph Telemetry Dial"
      />
    </div>
  );
}
