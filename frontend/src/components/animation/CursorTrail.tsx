import { useEffect, useRef } from "react";

interface CursorTrailProps {
  friction?: number;
  trails?: number;
  size?: number;
  dampening?: number;
  tension?: number;
  className?: string;
}

interface TrailNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

class TrailLine {
  private readonly spring: number;
  private readonly friction: number;
  private readonly nodes: TrailNode[];

  constructor(
    spring: number,
    size: number,
    friction: number,
    start: { x: number; y: number },
  ) {
    this.spring = spring + 0.1 * Math.random() - 0.02;
    this.friction = friction + 0.01 * Math.random() - 0.002;
    this.nodes = Array.from({ length: size }, () => ({
      x: start.x,
      y: start.y,
      vx: 0,
      vy: 0,
    }));
  }

  update(
    pointer: { x: number; y: number },
    dampening: number,
    tension: number,
  ): void {
    let spring = this.spring;
    let node = this.nodes[0];

    node.vx += (pointer.x - node.x) * spring;
    node.vy += (pointer.y - node.y) * spring;

    for (let index = 0; index < this.nodes.length; index += 1) {
      node = this.nodes[index];

      if (index > 0) {
        const previous = this.nodes[index - 1];
        node.vx += (previous.x - node.x) * spring;
        node.vy += (previous.y - node.y) * spring;
        node.vx += previous.vx * dampening;
        node.vy += previous.vy * dampening;
      }

      node.vx *= this.friction;
      node.vy *= this.friction;
      node.x += node.vx;
      node.y += node.vy;
      spring *= tension;
    }
  }

  draw(context: CanvasRenderingContext2D): void {
    context.beginPath();
    context.moveTo(this.nodes[0].x, this.nodes[0].y);

    for (let index = 1; index < this.nodes.length - 1; index += 1) {
      const current = this.nodes[index];
      const next = this.nodes[index + 1];
      const midpointX = (current.x + next.x) / 2;
      const midpointY = (current.y + next.y) / 2;

      context.quadraticCurveTo(current.x, current.y, midpointX, midpointY);
    }

    const previous = this.nodes[this.nodes.length - 2];
    const last = this.nodes[this.nodes.length - 1];
    context.quadraticCurveTo(previous.x, previous.y, last.x, last.y);
    context.stroke();
    context.closePath();
  }
}

export default function CursorTrail({
  friction = 0.5,
  trails = 20,
  size = 50,
  dampening = 0.25,
  tension = 0.98,
  className,
}: CursorTrailProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const pointer = { x: 0, y: 0 };
    const lines: TrailLine[] = [];
    const nodeCount = Math.max(2, Math.floor(size));
    const trailCount = Math.max(0, Math.floor(trails));
    let frameId: number | null = null;
    let started = false;
    let hue = 0;

    const resizeCanvas = () => {
      const pixelRatio = window.devicePixelRatio || 1;
      canvas.width = Math.round(window.innerWidth * pixelRatio);
      canvas.height = Math.round(window.innerHeight * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const render = () => {
      context.globalCompositeOperation = "source-over";
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      context.globalCompositeOperation = "lighter";
      context.lineWidth = 1.1;

      hue = (hue + 0.65) % 360;

      for (let i = 0; i < lines.length; i += 1) {
        const lineHue = Math.round((hue + i * 7) % 360);
        context.strokeStyle = `hsla(${lineHue}, 85%, 60%, 0.14)`;
        lines[i].update(pointer, dampening, tension);
        lines[i].draw(context);
      }

      frameId = window.requestAnimationFrame(render);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;

      if (!started) {
        started = true;
        for (let index = 0; index < trailCount; index += 1) {
          lines.push(
            new TrailLine(
              0.4 + (index / Math.max(trailCount, 1)) * 0.025,
              nodeCount,
              friction,
              pointer,
            ),
          );
        }
        if (lines.length > 0) render();
      }
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    document.addEventListener("pointermove", onPointerMove);

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resizeCanvas);
      document.removeEventListener("pointermove", onPointerMove);
    };
  }, [dampening, friction, size, tension, trails]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
