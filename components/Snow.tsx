"use client";

import { useEffect, useRef, type RefObject } from "react";

type Flake = {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  sway: number;
  turns: number;
  size: number;
  delay: number;
  frost: string;
  color: string;
};

function makeFlake() {
  const canvas = document.createElement("canvas");
  canvas.width = 32;
  canvas.height = 32;
  const pen = canvas.getContext("2d")!;
  const glow = pen.createRadialGradient(16, 16, 0, 16, 16, 16);
  glow.addColorStop(0, "rgba(255,255,255,1)");
  glow.addColorStop(0.35, "rgba(240,248,255,0.95)");
  glow.addColorStop(0.6, "rgba(205,226,255,0.35)");
  glow.addColorStop(1, "rgba(205,226,255,0)");
  pen.fillStyle = glow;
  pen.fillRect(0, 0, 32, 32);
  return canvas;
}

function loadSvg(svg: SVGElement, width: number, height: number) {
  const copy = svg.cloneNode(true) as SVGElement;
  copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  copy.setAttribute("width", String(width));
  copy.setAttribute("height", String(height));
  const image = new Image();
  const code = new XMLSerializer().serializeToString(copy);
  image.src = `data:image/svg+xml,${encodeURIComponent(code)}`;
  return image.decode().then(() => image);
}

async function readColors(screen: HTMLElement, step: number) {
  const box = screen.getBoundingClientRect();
  const columns = Math.floor(box.width / step);
  const rows = Math.floor(box.height / step);
  const canvas = document.createElement("canvas");
  canvas.width = columns;
  canvas.height = rows;
  const pen = canvas.getContext("2d", { willReadFrequently: true })!;
  pen.scale(1 / step, 1 / step);

  for (const element of [screen, ...screen.querySelectorAll("*")]) {
    const rect = element.getBoundingClientRect();
    const x = rect.left - box.left;
    const y = rect.top - box.top;

    if (element instanceof HTMLImageElement) {
      await element.decode();
      const scale = rect.width / element.naturalWidth;
      pen.drawImage(element, x, y, rect.width, element.naturalHeight * scale);
    } else if (element instanceof SVGSVGElement) {
      const image = await loadSvg(element, rect.width, rect.height);
      pen.drawImage(image, x, y, rect.width, rect.height);
    } else if (element instanceof HTMLElement) {
      const style = getComputedStyle(element);
      pen.fillStyle = style.backgroundColor;
      pen.fillRect(x, y, rect.width, rect.height);
      if (element.childElementCount === 0 && element.textContent) {
        const range = document.createRange();
        range.selectNodeContents(element);
        pen.fillStyle = style.color;
        for (const line of range.getClientRects()) {
          pen.fillRect(
            line.left - box.left,
            line.top - box.top + line.height * 0.3,
            line.width,
            line.height * 0.4,
          );
        }
      }
    }
  }

  return { pixels: pen.getImageData(0, 0, columns, rows).data, columns, rows };
}

export default function Snow({
  scene,
  screen,
  duration,
}: {
  scene: string;
  screen: RefObject<HTMLElement | null>;
  duration: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const target = screen.current;
    if (!canvas || !target) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let stopped = false;
    const pen = canvas.getContext("2d")!;
    const picture = makeFlake();
    const step = window.innerWidth < 1024 ? 4 : 5;

    async function start(canvas: HTMLCanvasElement, target: HTMLElement) {
      const { pixels, columns, rows } = await readColors(target, step);
      if (stopped) return;

      const area = canvas.getBoundingClientRect();
      const box = target.getBoundingClientRect();
      canvas.width = area.width;
      canvas.height = area.height;

      const left = box.left - area.left;
      const top = box.top - area.top;
      const flakes: Flake[] = [];

      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
          const index = (row * columns + column) * 4;
          const [r, g, b] = pixels.slice(index, index + 3);
          const x = left + column * step;
          flakes.push({
            fromX: x + (Math.random() - 0.5) * area.width * 0.9,
            fromY: -20 - Math.random() * area.height * 0.35,
            toX: x,
            toY: top + row * step,
            sway: 15 + Math.random() * 70,
            turns: 1 + Math.random() * 1.6,
            size: 4 + Math.random() ** 3 * 15,
            delay: (1 - row / rows) * 0.32 + Math.random() * 0.16,
            frost: `rgb(${170 + r * 0.33},${182 + g * 0.28},${200 + b * 0.21})`,
            color: `rgb(${r},${g},${b})`,
          });
        }
      }

      for (const reveal of document.querySelectorAll(".snow-reveal")) {
        for (const animation of reveal.getAnimations()) {
          animation.currentTime = 0;
        }
      }

      const startedAt = performance.now();

      function draw(now: number) {
        const time = (now - startedAt) / duration;
        pen.clearRect(0, 0, canvas.width, canvas.height);
        if (time >= 1.35) return;

        pen.globalAlpha = Math.min(1, Math.max(0, (1.35 - time) / 0.25));
        for (const flake of flakes) {
          const part = Math.min(1, (time - flake.delay) / 0.46);
          if (part <= 0) continue;
          if (part === 1) {
            const thawed = time - flake.delay > 0.54;
            pen.fillStyle = thawed ? flake.color : flake.frost;
            pen.fillRect(flake.toX, flake.toY, step, step);
            continue;
          }
          const eased = part * part * (3 - 2 * part);
          const wave = Math.sin(part * Math.PI * 2 * flake.turns) * (1 - eased);
          const x = flake.fromX + (flake.toX - flake.fromX) * eased;
          const y = flake.fromY + (flake.toY - flake.fromY) * part ** 1.4;
          const size = flake.size + (step - flake.size) * eased ** 3;
          pen.drawImage(
            picture,
            x + wave * flake.sway - size / 2,
            y - size / 2,
            size,
            size,
          );
        }
        frame = requestAnimationFrame(draw);
      }

      frame = requestAnimationFrame(draw);
    }

    start(canvas, target).catch(() => {});

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      pen.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [scene, screen, duration]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full"
    />
  );
}
