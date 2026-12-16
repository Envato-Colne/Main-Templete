"use client";

import { useEffect, useRef, type RefObject } from "react";

const sandColors = ["#f4c98b", "#e9a869", "#d98f5b", "#ffe0b0"];

type Grain = {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  lift: number;
  drift: number;
  delay: number;
  sand: string;
  color: string;
};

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

export default function Sand({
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
      const wind = left > area.width / 3 ? 1 : -1;
      const grains: Grain[] = [];

      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
          const index = (row * columns + column) * 4;
          const across = wind === 1 ? column / columns : 1 - column / columns;
          grains.push({
            fromX: Math.random() * area.width,
            fromY: area.height * (0.78 + Math.random() * 0.22),
            toX: left + column * step,
            toY: top + row * step,
            lift: 60 + Math.random() * 220,
            drift: wind * (40 + Math.random() * 160),
            delay: across * 0.3 + Math.random() * 0.15,
            sand: sandColors[Math.floor(Math.random() * sandColors.length)],
            color: `rgb(${pixels[index]},${pixels[index + 1]},${pixels[index + 2]})`,
          });
        }
      }

      for (const reveal of document.querySelectorAll(".sand-reveal")) {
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
        for (const grain of grains) {
          const part = Math.min(1, (time - grain.delay) / 0.55);
          if (part <= 0) continue;
          const eased = 1 - (1 - part) ** 3;
          const arc = Math.sin(eased * Math.PI);
          const x = grain.fromX + (grain.toX - grain.fromX) * eased;
          const y = grain.fromY + (grain.toY - grain.fromY) * eased;
          const size = part === 1 ? step : 1.5 + eased ** 4 * (step - 1.5);
          pen.fillStyle = eased > 0.93 ? grain.color : grain.sand;
          pen.fillRect(x + arc * grain.drift, y - arc * grain.lift, size, size);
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
