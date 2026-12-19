"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const vertex = `
attribute vec2 place;
void main() {
  gl_Position = vec4(place, 0.0, 1.0);
}
`;

const fragment = `
precision highp float;
uniform sampler2D photo;
uniform sampler2D depth;
uniform vec2 size;
uniform vec2 pointer;
uniform float time;
uniform float walk;

const vec2 arch = vec2(0.493, 0.515);
const vec2 light = vec2(0.535, 0.53);

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

vec2 cover(vec2 p) {
  float ratio = (size.x / size.y) / (16.0 / 9.0);
  vec2 fit = ratio > 1.0 ? vec2(1.0, 1.0 / ratio) : vec2(ratio, 1.0);
  return (p - vec2(0.5, 0.69)) * fit + arch;
}

vec2 move(vec2 at) {
  vec2 result = at;
  for (int i = 0; i < 3; i++) {
    float near = texture2D(depth, result).r;
    float zoom = 1.3 + walk * (0.1 + near * 0.62);
    result = arch + (at - arch) / zoom + pointer * (near - 0.12) * 0.04;
  }
  return clamp(result, 0.002, 0.998);
}

void main() {
  vec2 p = gl_FragCoord.xy / size;
  vec2 at = move(cover(p));
  vec3 color = texture2D(photo, at).rgb;

  float far = 1.0 - texture2D(depth, at).r;
  vec2 toLight = at - light;
  float angle = atan(toLight.y, toLight.x);
  float beams = hash(vec2(floor(angle * 26.0), 1.0)) * 0.6 + 0.4;
  beams *= 0.6 + 0.4 * sin(angle * 9.0 + time * 0.25) * sin(angle * 5.0 - time * 0.18);
  float reach = exp(-length(toLight * vec2(1.6, 1.0)) * 3.2);
  color += vec3(0.45, 0.62, 0.85) * beams * reach * smoothstep(0.6, 0.95, far) * 0.14;
  color = mix(color, vec3(0.2, 0.36, 0.6), far * far * 0.12);
  color += vec3(0.16, 0.26, 0.4) * exp(-distance(at, light) * 6.0) * (0.12 + 0.08 * sin(time * 0.7));

  for (int i = 0; i < 5; i++) {
    float layer = float(i);
    float grid = 4.0 + layer * 5.5;
    vec2 q = (p - 0.5) * vec2(size.x / size.y, 1.0) / (1.0 + walk * (0.9 - layer * 0.16));
    q -= pointer * (0.09 - layer * 0.019);
    q *= grid;
    q.y += time * (1.1 - layer * 0.17);
    q.x += sin(time * 0.5 + q.y * 0.6 + layer * 2.0) * 0.35 + time * (0.18 - layer * 0.025);
    vec2 cell = floor(q);
    vec2 spot = fract(q) - 0.25 - 0.5 * vec2(hash(cell + layer), hash(cell + 7.3));
    float big = (0.035 + 0.05 * hash(cell + 2.1)) * (1.0 + (4.0 - layer) * 0.08);
    float soft = mix(0.05, 0.75, max(0.0, 1.0 - layer * 0.6));
    color += vec3(0.82, 0.91, 1.0)
      * smoothstep(big, big * soft, length(spot))
      * step(0.5 + layer * 0.04, hash(cell + 4.4))
      * mix(0.42, 0.85, smoothstep(0.0, 2.0, layer)) * (1.0 - layer * 0.11);
  }

  gl_FragColor = vec4(color, 1.0);
}
`;

async function loadImage(src: string) {
  const image = document.createElement("img");
  image.src = src;
  await image.decode();
  return image;
}

function build(canvas: HTMLCanvasElement, images: HTMLImageElement[]) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, code] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const place = gl.getAttribLocation(program, "place");
  gl.enableVertexAttribArray(place);
  gl.vertexAttribPointer(place, 2, gl.FLOAT, false, 0, 0);

  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  images.forEach((image, index) => {
    gl.activeTexture(gl.TEXTURE0 + index);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  });

  const find = (name: string) => gl.getUniformLocation(program, name);
  gl.uniform1i(find("photo"), 0);
  gl.uniform1i(find("depth"), 1);
  const size = find("size");
  const pointer = find("pointer");
  const time = find("time");
  const walk = find("walk");

  return (seconds: number, x: number, y: number, steps: number) => {
    const limit = window.innerWidth < 700 ? 1.5 : 1;
    const scale = Math.min(limit, window.devicePixelRatio || 1);
    const width = Math.round(canvas.clientWidth * scale);
    const height = Math.round(canvas.clientHeight * scale);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
    gl.uniform2f(size, width, height);
    gl.uniform2f(pointer, x, y);
    gl.uniform1f(time, seconds);
    gl.uniform1f(walk, steps);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

export default function Cave({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let closed = false;
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let walk = 0;
    let visible: IntersectionObserver | null = null;

    const follow = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetY = (0.5 - event.clientY / window.innerHeight) * 2;
    };

    async function start(canvas: HTMLCanvasElement) {
      const images = await Promise.all([
        loadImage("/cave.webp"),
        loadImage("/cave-depth.webp"),
      ]);
      if (closed) return;
      const draw = build(canvas, images);
      if (!draw) return;

      const startedAt = performance.now();
      const loop = (now: number) => {
        const seconds = (now - startedAt) / 1000;
        const opening = 1 - (1 - Math.min(1, seconds / 4)) ** 3;
        const scrolled = Math.min(1, window.scrollY / canvas.clientHeight);
        const goal = opening * 0.18 + scrolled * 0.9;
        walk += (goal - walk) * 0.1;
        x += (targetX + Math.sin(seconds * 0.25) * 0.35 - x) * 0.05;
        y += (targetY + Math.cos(seconds * 0.2) * 0.25 - y) * 0.05;
        if (activeRef.current) draw(seconds, x, y, walk);
        frame = requestAnimationFrame(loop);
      };

      visible = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(frame);
        if (entry.isIntersecting) frame = requestAnimationFrame(loop);
      });
      visible.observe(canvas);
      canvas.style.opacity = "1";
    }

    window.addEventListener("pointermove", follow);
    start(canvas).catch(() => {});

    return () => {
      closed = true;
      cancelAnimationFrame(frame);
      visible?.disconnect();
      window.removeEventListener("pointermove", follow);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-x-0 top-0 h-[480px] overflow-hidden transition-opacity duration-1000 lg:h-full ${active ? "" : "opacity-0"}`}
    >
      <Image
        src="/cave.webp"
        alt=""
        fill
        preload
        sizes="100vw"
        className="-translate-y-[15%] scale-[1.3] object-cover"
      />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 size-full opacity-0 transition-opacity duration-700"
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,#090e34,rgb(9_14_52/0.82)_30%,transparent_58%)] lg:bg-[linear-gradient(to_top,rgb(5_9_32/0.88),rgb(5_9_32/0.35)_32%,transparent_55%)]" />
    </div>
  );
}
