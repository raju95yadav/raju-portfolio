import { useEffect, useRef, useState } from "react";

interface Particle {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  alpha: number;
}

const GLYPHS = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];

export function AstrolabeClock() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [istTime, setIstTime] = useState(() =>
    new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).format(new Date()),
  );

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const timer = window.setInterval(() => {
      setIstTime(formatter.format(new Date()));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);
  const stateRef = useRef({
    tx: 0,
    ty: 0,
    cx: 0,
    cy: 0,
    hover: false,
    speedMult: 1,
    angleAcc: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = 520;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    // 40 drifting micro-particles & constellation nodes outside main bezel
    const particles: Particle[] = Array.from({ length: 40 }, (_, i) => ({
      angle: (i / 40) * Math.PI * 2 + (i % 3) * 0.14,
      radius: 212 + (i % 7) * 7,
      speed: (i % 2 === 0 ? 1 : -1) * (0.04 + (i % 5) * 0.012),
      size: i % 4 === 0 ? 1.8 : 1.1,
      alpha: 0.28 + (i % 5) * 0.12,
    }));

    let rafId = 0;
    let lastTime = performance.now();

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      stateRef.current.tx = Math.max(-1, Math.min(1, nx)) * 12;
      stateRef.current.ty = Math.max(-1, Math.min(1, ny)) * 12;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const st = stateRef.current;
      // 0.06 damping lerp for parallax & hover speed boost
      st.cx += (st.tx - st.cx) * 0.06;
      st.cy += (st.ty - st.cy) * 0.06;
      const targetMult = st.hover ? 2.1 : 1;
      st.speedMult += (targetMult - st.speedMult) * 0.06;
      st.angleAcc += dt * st.speedMult;

      const t = st.angleAcc;
      ctx.clearRect(0, 0, size, size);

      const baseX = size / 2;
      const baseY = size / 2;

      // 1. Deep Volumetric Nebula & Aura Backlight + Constellation Particles
      const cx0 = baseX + st.cx * 0.35;
      const cy0 = baseY + st.cy * 0.35;
      const aura = ctx.createRadialGradient(cx0, cy0, 20, cx0, cy0, 250);
      aura.addColorStop(0, "rgba(185, 28, 28, 0.22)");
      aura.addColorStop(0.45, "rgba(15, 23, 42, 0.95)");
      aura.addColorStop(0.8, "rgba(15, 23, 42, 0.35)");
      aura.addColorStop(1, "rgba(5, 5, 7, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx0, cy0, 250, 0, Math.PI * 2);
      ctx.fill();

      // Constellation star-nodes & hairline 0.5px connections
      const pts = particles.map((p) => {
        const a = p.angle + t * p.speed;
        return {
          x: cx0 + Math.cos(a) * p.radius,
          y: cy0 + Math.sin(a) * p.radius,
          size: p.size,
          alpha: p.alpha,
        };
      });

      ctx.strokeStyle = "rgba(226, 232, 240, 0.14)";
      ctx.lineWidth = 0.5;
      for (let i = 0; i < pts.length; i++) {
        const next = pts[(i + 1) % pts.length];
        const dx = pts[i].x - next.x;
        const dy = pts[i].y - next.y;
        if (dx * dx + dy * dy < 3800) {
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(next.x, next.y);
          ctx.stroke();
        }
      }
      for (const pt of pts) {
        ctx.fillStyle = `rgba(226, 232, 240, ${pt.alpha})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Outer Astrolabe Bezel & Degree Vernier Scale (clockwise 0.15 rad/s)
      const cx1 = baseX + st.cx * 0.65;
      const cy1 = baseY + st.cy * 0.65;
      ctx.save();
      ctx.translate(cx1, cy1);
      ctx.rotate(t * 0.15);

      const rimGrad = ctx.createLinearGradient(-210, -210, 210, 210);
      rimGrad.addColorStop(0, "#94A3B8");
      rimGrad.addColorStop(0.5, "#334155");
      rimGrad.addColorStop(1, "#D4AF37");

      ctx.strokeStyle = rimGrad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, 206, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, 194, 0, Math.PI * 2);
      ctx.stroke();

      // 72 precision degree ticks
      for (let i = 0; i < 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        const isMajor = i % 6 === 0;
        const r1 = isMajor ? 190 : 196;
        const r2 = 205;
        ctx.strokeStyle = isMajor ? "#DC2626" : "rgba(226, 232, 240, 0.35)";
        ctx.lineWidth = isMajor ? 1.8 : 0.9;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
        ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
        ctx.stroke();
      }

      // 12 cardinal diamond spikes & engraved glyphs (01-12)
      ctx.font = '600 9px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
        const isCardinal = i % 3 === 0;
        ctx.save();
        ctx.rotate(a + Math.PI / 2);

        // Spike
        ctx.fillStyle = isCardinal ? "#DC2626" : "#D4AF37";
        ctx.beginPath();
        ctx.moveTo(0, isCardinal ? -224 : -216);
        ctx.lineTo(isCardinal ? 4.5 : 3, -206);
        ctx.lineTo(isCardinal ? -4.5 : -3, -206);
        ctx.closePath();
        ctx.fill();

        // Glyph
        ctx.fillStyle = "rgba(226, 232, 240, 0.72)";
        ctx.fillText(GLYPHS[i], 0, -182);
        ctx.restore();
      }
      ctx.restore();

      // 3. Counter-Rotating Midnight-Navy & Crimson Gear Ring (-0.25 rad/s)
      const cx2 = baseX + st.cx * 0.8;
      const cy2 = baseY + st.cy * 0.8;
      ctx.save();
      ctx.translate(cx2, cy2);
      ctx.rotate(-t * 0.25);

      ctx.strokeStyle = "#1E3A8A";
      ctx.lineWidth = 4;
      ctx.setLineDash([16, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, 166, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(220, 38, 38, 0.65)";
      ctx.lineWidth = 1.6;
      ctx.setLineDash([28, 34]);
      ctx.beginPath();
      ctx.arc(0, 0, 160, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Fine gear teeth
      for (let i = 0; i < 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        ctx.strokeStyle = i % 4 === 0 ? "#DC2626" : "rgba(30, 58, 138, 0.85)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 151, Math.sin(a) * 151);
        ctx.lineTo(Math.cos(a) * 157, Math.sin(a) * 157);
        ctx.stroke();
      }
      ctx.restore();

      // 5. Internal Midnight-Navy Dial Face, Geometric Star-Web & Constellation Grid
      const cx3 = baseX + st.cx;
      const cy3 = baseY + st.cy;
      ctx.save();
      ctx.translate(cx3, cy3);

      ctx.fillStyle = "rgba(7, 11, 22, 0.92)";
      ctx.strokeStyle = "rgba(212, 175, 55, 0.32)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, 144, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Latitude / longitude arcs & 8-point astrolabe lattice
      ctx.strokeStyle = "rgba(148, 163, 184, 0.14)";
      ctx.lineWidth = 0.8;
      for (const r of [48, 86, 118]) {
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * 142, Math.sin(a) * 142);
        ctx.stroke();
      }

      // 8-point geometric star-web
      ctx.strokeStyle = "rgba(212, 175, 55, 0.22)";
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a1 = (i / 8) * Math.PI * 2;
        const a2 = ((i + 3) / 8) * Math.PI * 2;
        ctx.moveTo(Math.cos(a1) * 118, Math.sin(a1) * 118);
        ctx.lineTo(Math.cos(a2) * 118, Math.sin(a2) * 118);
      }
      ctx.stroke();
      ctx.restore();

      // 4. Tilted 3D Elliptical Gyroscope / Ecliptic Rings (-32 deg & +28 deg)
      const cx4 = baseX + st.cx * 1.15;
      const cy4 = baseY + st.cy * 1.15;
      const drawEclipticRing = (tiltDeg: number, speed: number, color: string) => {
        ctx.save();
        ctx.translate(cx4, cy4);
        ctx.rotate((tiltDeg * Math.PI) / 180 + Math.sin(t * speed) * 0.08);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(0, 0, 176, 66, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Graduated tick marks along ellipse rim
        for (let i = 0; i < 24; i++) {
          const a = (i / 24) * Math.PI * 2 + t * speed * 0.6;
          const ex = Math.cos(a) * 176;
          const ey = Math.sin(a) * 66;
          ctx.fillStyle = i % 6 === 0 ? "#EF4444" : "rgba(226, 232, 240, 0.55)";
          ctx.beginPath();
          ctx.arc(ex, ey, i % 6 === 0 ? 2.2 : 1, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      };

      drawEclipticRing(-32, 0.35, "rgba(212, 175, 55, 0.52)");
      drawEclipticRing(28, -0.28, "rgba(226, 232, 240, 0.36)");

      // 3 small orbiting satellite rings/nodes intersecting outer perimeter
      for (let i = 0; i < 3; i++) {
        const a = t * (0.28 + i * 0.08) + (i * Math.PI * 2) / 3;
        const sx = cx4 + Math.cos(a) * 188;
        const sy = cy4 + Math.sin(a) * 188;
        ctx.save();
        ctx.fillStyle = i === 0 ? "rgba(239, 68, 68, 0.22)" : "rgba(212, 175, 55, 0.18)";
        ctx.beginPath();
        ctx.arc(sx, sy, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = i === 0 ? "#EF4444" : "#D4AF37";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 6. Ornate Astrolabe Pointer Needle & Center Escapement
      ctx.save();
      ctx.translate(cx3, cy3);
      const needleAngle = t * 0.42 - Math.PI / 4;
      ctx.rotate(needleAngle);

      ctx.shadowColor = "rgba(239, 68, 68, 0.7)";
      ctx.shadowBlur = 14;

      // Double-ended diamond-tipped pointer needle
      ctx.fillStyle = "#E2E8F0";
      ctx.beginPath();
      ctx.moveTo(0, -138);
      ctx.lineTo(4.5, -18);
      ctx.lineTo(0, 52);
      ctx.lineTo(-4.5, -18);
      ctx.closePath();
      ctx.fill();

      // Glowing blood-red core
      ctx.fillStyle = "#EF4444";
      ctx.beginPath();
      ctx.moveTo(0, -124);
      ctx.lineTo(2, -16);
      ctx.lineTo(0, 38);
      ctx.lineTo(-2, -16);
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;

      // Center mechanical jewel bearing hub
      ctx.fillStyle = "#0F172A";
      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#DC2626";
      ctx.beginPath();
      ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#F8FAFC";
      ctx.beginPath();
      ctx.arc(0, 0, 2, 0, Math.PI * 2);
      ctx.fill();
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
    <div
      className="relative flex flex-col items-center justify-center overflow-visible"
      onMouseEnter={() => {
        stateRef.current.hover = true;
      }}
      onMouseLeave={() => {
        stateRef.current.hover = false;
      }}
    >
      {/* Soft outer crimson/slate bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-red-800/15 blur-3xl"
      />
      <canvas
        ref={canvasRef}
        className="relative z-10 h-[340px] w-[340px] sm:h-[440px] sm:w-[440px] lg:h-[520px] lg:w-[520px] overflow-visible"
        aria-label="Royal Celestial Astrolabe Chronograph"
      />
      {/* 7. Live IST Engineering Status Pill */}
      <div className="relative z-20 -mt-3 inline-flex items-center rounded-full border border-white/10 bg-[#0A0E17]/85 px-4 py-1.5 backdrop-blur-md">
        <span className="font-mono text-[11px] tracking-[0.1em] text-slate-300">
          BILASPUR, IN · IST {istTime} · OPEN TO FULL-STACK ROLES
        </span>
      </div>
    </div>
  );
}
