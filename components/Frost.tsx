"use client";

import { useEffect, useRef } from "react";

const vertex = `
attribute vec3 snow;
attribute vec3 tree;
attribute vec3 screen;
attribute vec3 cube;
attribute vec3 info;
uniform float from;
uniform float to;
uniform float progress;
uniform float time;
uniform float spin;
uniform float aspect;
uniform float focus;
uniform float lift;
uniform float scale;
uniform vec2 pointer;
varying float light;
varying float tone;

vec3 pick(float shape) {
  if (shape < 0.5) return snow;
  if (shape < 1.5) return tree;
  if (shape < 2.5) return screen;
  return cube;
}

vec3 fall(vec3 p, float shape, float seed) {
  if (shape > 0.5) return p;
  p.y = mod(p.y - time * (0.1 + seed * 0.12) + 1.7, 3.6) - 1.7;
  p.x += sin(time * 0.5 + seed * 30.0) * 0.12;
  return p;
}

vec3 turn(vec3 p, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
}

void main() {
  float seed = info.x;
  float kind = info.y;
  vec3 p = snow;
  tone = seed;

  if (kind < 0.5) {
    float start = seed * 0.45;
    float local = smoothstep(start, start + 0.55, progress);
    vec3 a = fall(pick(from), from, seed);
    vec3 b = fall(pick(to), to, seed);
    p = mix(a, b, local);
    float burst = sin(local * 3.14159);
    p += vec3(sin(seed * 91.0 + time), cos(seed * 53.0 + time * 0.8), sin(seed * 17.0 - time)) * burst * 0.4;
    p += vec3(sin(time * 0.9 + seed * 40.0), cos(time * 0.7 + seed * 30.0), 0.0) * 0.006;
    p = turn(p, spin);
    float sparkle = pow(max(0.0, sin(time * 2.2 + seed * 120.0)), 14.0);
    light = mix(0.45, (0.4 + info.z * 0.6) * (0.85 + sparkle * 0.9), local) + burst * 0.2;
  } else if (kind < 1.5) {
    float d = length(p.xz - vec2(0.0, -0.2));
    float wave = sin(d * 7.0 - time * 1.4);
    p.y += wave * 0.035 * exp(-d * 0.3);
    light = (0.22 + 1.3 * smoothstep(0.4, 1.0, wave)) * exp(-d * 0.16);
  } else {
    light = 0.18 + 0.16 * sin(time * 1.5 + seed * 60.0);
  }

  p = turn(p, pointer.x * 0.12);
  p.y += pointer.y * 0.06;

  vec3 v = p - vec3(0.0, 0.25, 4.3);
  float tilt = 0.1;
  v = vec3(v.x, v.y * cos(tilt) - v.z * sin(tilt), v.y * sin(tilt) + v.z * cos(tilt));
  float depth = max(0.2, -v.z);

  gl_Position = vec4(v.x * focus / aspect, v.y * focus + lift * depth, 0.0, depth);
  float size = kind > 1.5 ? 1.6 : kind > 0.5 ? 3.2 : 2.4 + seed * 2.2;
  gl_PointSize = size * scale * 6.0 / depth;
}
`;

const fragment = `
precision mediump float;
uniform float fade;
varying float light;
varying float tone;

void main() {
  float d = length(gl_PointCoord - 0.5);
  float glow = smoothstep(0.5, 0.0, d);
  vec3 ice = mix(vec3(0.24, 0.45, 1.0), vec3(0.78, 0.9, 1.0), tone * tone);
  ice = mix(ice, vec3(0.62, 0.52, 1.0), step(0.88, tone) * 0.6);
  gl_FragColor = vec4(ice, glow * light * fade * 0.85);
}
`;

type Point = [number, number, number, number];

const random = (low: number, high: number) =>
  low + Math.random() * (high - low);

function makeSnow(count: number) {
  return Array.from({ length: count }, (): Point => [
    random(-3.2, 3.2),
    random(-1.7, 1.9),
    random(-2.5, 1.2),
    0.5,
  ]);
}

type Vector = [number, number, number];

const add = (a: Vector, b: Vector, k = 1): Vector => [
  a[0] + b[0] * k,
  a[1] + b[1] * k,
  a[2] + b[2] * k,
];

const cross = (a: Vector, b: Vector): Vector => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];

const unit = (a: Vector): Vector => {
  const size = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / size, a[1] / size, a[2] / size];
};

function around(axis: Vector) {
  const side = unit(
    cross(axis, Math.abs(axis[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]),
  );
  return [side, cross(axis, side)] as const;
}

function makeTree(count: number) {
  const branches: {
    start: Vector;
    axis: Vector;
    length: number;
    radius: number;
  }[] = [];
  const crystals: {
    base: Vector;
    axis: Vector;
    length: number;
    radius: number;
  }[] = [];

  const grow = (
    start: Vector,
    axis: Vector,
    length: number,
    radius: number,
    depth: number,
  ) => {
    branches.push({ start, axis, length, radius });
    const end = add(start, axis, length);
    if (depth === 3) {
      for (let i = 0; i < 3; i++) {
        const [u, v] = around(axis);
        const turn = random(0, Math.PI * 2);
        const lean = random(0.1, 0.7);
        crystals.push({
          base: end,
          axis: unit(
            add(add(axis, u, Math.cos(turn) * lean), v, Math.sin(turn) * lean),
          ),
          length: random(0.3, 0.55),
          radius: random(0.045, 0.07),
        });
      }
      return;
    }
    const [u, v] = around(axis);
    const offset = random(0, Math.PI * 2);
    for (let i = 0; i < 3; i++) {
      const turn = offset + (i / 3) * Math.PI * 2;
      const lean = depth === 0 ? random(0.75, 0.95) : random(0.5, 0.8);
      const next = unit(
        add(add(axis, u, Math.cos(turn) * lean), v, Math.sin(turn) * lean),
      );
      grow(end, next, length * random(0.58, 0.68), radius * 0.62, depth + 1);
    }
  };

  grow([0, -1.28, 0], [0, 1, 0], 0.85, 0.13, 0);

  const weights = branches.map((branch) => branch.length * branch.radius);
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  const points: Point[] = [];

  for (let i = 0; i < count; i++) {
    if (Math.random() < 0.34) {
      let pick = Math.random() * total;
      let index = 0;
      while (pick > weights[index]) pick -= weights[index++];
      const branch = branches[index];
      const t = Math.random();
      const [u, v] = around(branch.axis);
      const angle = random(0, Math.PI * 2);
      const radius = branch.radius * (1 - t * 0.35);
      const at = add(
        add(
          add(branch.start, branch.axis, t * branch.length),
          u,
          Math.cos(angle) * radius,
        ),
        v,
        Math.sin(angle) * radius,
      );
      points.push([...at, Math.random() < 0.3 ? 0.9 : 0.45]);
      continue;
    }

    const crystal = crystals[Math.floor(Math.random() * crystals.length)];
    const [u, v] = around(crystal.axis);
    const middle = add(crystal.base, crystal.axis, crystal.length * 0.3);
    const ring = (k: number) =>
      add(
        add(middle, u, Math.cos((k * Math.PI) / 3) * crystal.radius),
        v,
        Math.sin((k * Math.PI) / 3) * crystal.radius,
      );
    const top = add(crystal.base, crystal.axis, crystal.length);
    const k = Math.floor(random(0, 6));
    const a = ring(k);
    const b = ring(k + 1);
    const t = Math.random();
    const part = Math.random();

    if (part < 0.8) {
      const edge = Math.floor(random(0, 3));
      const [from, to] = [
        [top, a],
        [crystal.base, a],
        [a, b],
      ][edge];
      points.push([
        from[0] + (to[0] - from[0]) * t,
        from[1] + (to[1] - from[1]) * t,
        from[2] + (to[2] - from[2]) * t,
        1,
      ]);
    } else {
      const tip = Math.random() < 0.75 ? top : crystal.base;
      let s = Math.random();
      let r = Math.random();
      if (s + r > 1) {
        s = 1 - s;
        r = 1 - r;
      }
      points.push([
        tip[0] + (a[0] - tip[0]) * s + (b[0] - tip[0]) * r,
        tip[1] + (a[1] - tip[1]) * s + (b[1] - tip[1]) * r,
        tip[2] + (a[2] - tip[2]) * s + (b[2] - tip[2]) * r,
        0.3,
      ]);
    }
  }
  return points;
}

function makeScreen(count: number) {
  const points: Point[] = [];
  const width = 2.5;
  const height = 1.56;
  const blocks = [
    [-1.08, 0.52, -0.8, 0.6],
    [0.3, 0.54, 1.08, 0.58],
    [0.12, 0.28, 1.08, 0.38],
    [0.32, 0.14, 1.08, 0.23],
    [0.5, 0.03, 1.08, 0.07],
    [0.66, -0.14, 1.08, -0.03],
    [-1.08, -0.16, -0.05, 0.4],
    [-1.08, -0.66, -0.42, -0.28],
    [-0.32, -0.66, 0.32, -0.28],
    [0.42, -0.66, 1.08, -0.28],
  ];
  const areas = blocks.map(([a, b, c, d]) => (c - a) * (d - b));
  const total = areas.reduce((sum, area) => sum + area, 0);

  for (let i = 0; i < count; i++) {
    const part = Math.random();
    const z = random(-0.025, 0.025);
    if (part < 0.26) {
      const edge = Math.random() * 2 * (width + height);
      const x =
        edge < width
          ? edge
          : edge < width + height
            ? width
            : edge < 2 * width + height
              ? 2 * width + height - edge
              : 0;
      const y =
        edge < width
          ? 0
          : edge < width + height
            ? edge - width
            : edge < 2 * width + height
              ? height
              : 2 * (width + height) - edge;
      points.push([x - width / 2, y - height / 2 + 0.15, z, 1]);
    } else if (part < 0.31) {
      const x = random(-width / 2, width / 2);
      points.push([x, height / 2 - 0.17 + 0.15, z, 0.8]);
    } else {
      let pick = Math.random() * total;
      let index = 0;
      while (pick > areas[index]) pick -= areas[index++];
      const [a, b, c, d] = blocks[index];
      const outline = Math.random() < 0.35;
      let x = random(a, c);
      let y = random(b, d);
      if (outline) {
        if (Math.random() < 0.5) y = Math.random() < 0.5 ? b : d;
        else x = Math.random() < 0.5 ? a : c;
      }
      points.push([x, y + 0.08, z, outline ? 0.85 : 0.35]);
    }
  }
  return points;
}

function readWord(word: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 240;
  const pen = canvas.getContext("2d", { willReadFrequently: true })!;
  pen.fillStyle = "#fff";
  pen.textAlign = "center";
  pen.textBaseline = "middle";
  pen.direction = /[؀-ۿ]/.test(word) ? "rtl" : "ltr";
  pen.font = '700 150px "Alexandria Variable", sans-serif';
  const fit = Math.min(1, 600 / pen.measureText(word).width);
  pen.font = `700 ${Math.floor(150 * fit)}px "Alexandria Variable", sans-serif`;
  pen.fillText(word, 320, 125);
  const pixels = pen.getImageData(0, 0, 640, 240).data;
  const spots: [number, number][] = [];
  for (let y = 0; y < 240; y += 2) {
    for (let x = 0; x < 640; x += 2) {
      if (pixels[(y * 640 + x) * 4 + 3] > 128) spots.push([x, y]);
    }
  }
  return spots;
}

function makeCube(count: number, word: string) {
  const points: Point[] = [];
  const spots = readWord(word);
  const half = 0.62;
  const tiltX = 0.42;
  const tiltY = 0.62;

  const place = (x: number, y: number, z: number, glow: number): Point => {
    const y1 = y * Math.cos(tiltX) - z * Math.sin(tiltX);
    const z1 = y * Math.sin(tiltX) + z * Math.cos(tiltX);
    const x2 = x * Math.cos(tiltY) + z1 * Math.sin(tiltY);
    const z2 = -x * Math.sin(tiltY) + z1 * Math.cos(tiltY);
    return [x2, y1 + 0.12, z2, glow];
  };

  for (let i = 0; i < count; i++) {
    const part = Math.random();
    if (part < 0.3) {
      const axis = Math.floor(random(0, 3));
      const a = Math.random() < 0.5 ? -half : half;
      const b = Math.random() < 0.5 ? -half : half;
      const t = random(-half, half);
      const edge = [
        [t, a, b],
        [a, t, b],
        [a, b, t],
      ][axis];
      points.push(place(edge[0], edge[1], edge[2], 1));
    } else if (part < 0.58 || spots.length === 0) {
      const axis = Math.floor(random(0, 3));
      const side = Math.random() < 0.5 ? -half : half;
      const u = random(-half, half);
      const v = random(-half, half);
      const face = [
        [side, u, v],
        [u, side, v],
        [u, v, side],
      ][axis];
      points.push(place(face[0], face[1], face[2], 0.3));
    } else {
      const [x, y] = spots[Math.floor(Math.random() * spots.length)];
      points.push([
        ((x + random(0, 2) - 320) / 640) * 1.45,
        ((120 - y - random(0, 2)) / 640) * 1.45 + 0.12,
        random(-0.05, 0.05),
        0.95,
      ]);
    }
  }
  return points;
}

function build(canvas: HTMLCanvasElement, word: string, small: boolean) {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    premultipliedAlpha: false,
  });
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

  const count = small ? 7000 : 14000;
  const columns = small ? 70 : 120;
  const rows = small ? 34 : 56;
  const stars = small ? 350 : 700;
  const shapes = [
    makeSnow(count),
    makeTree(count),
    makeScreen(count),
    makeCube(count, word),
  ];

  const floor: Point[] = [];
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      floor.push([
        -5.5 + (column / (columns - 1)) * 11,
        -1.28,
        -4.5 + (row / (rows - 1)) * 6.8,
        0,
      ]);
    }
  }
  const sky = Array.from({ length: stars }, (): Point => [
    random(-10, 10),
    random(-0.6, 6),
    random(-9, -5),
    0,
  ]);

  const total = count + floor.length + sky.length;
  const info = new Float32Array(total * 3);
  for (let i = 0; i < total; i++) {
    const kind = i < count ? 0 : i < count + floor.length ? 1 : 2;
    info[i * 3] = Math.random();
    info[i * 3 + 1] = kind;
    info[i * 3 + 2] = i < count ? shapes[1][i][3] : 0;
  }

  const names = ["snow", "tree", "screen", "cube"];
  shapes.forEach((shape, index) => {
    const data = new Float32Array(total * 3);
    const all = [...shape, ...floor, ...sky];
    all.forEach((point, i) => data.set(point.slice(0, 3), i * 3));
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const spot = gl.getAttribLocation(program, names[index]);
    gl.enableVertexAttribArray(spot);
    gl.vertexAttribPointer(spot, 3, gl.FLOAT, false, 0, 0);
  });

  const glow = new Float32Array(count * 4);
  shapes.forEach((shape, index) => {
    for (let i = 0; i < count; i++) glow[i * 4 + index] = shape[i][3];
  });

  const infoBuffer = gl.createBuffer();
  const infoSpot = gl.getAttribLocation(program, "info");
  gl.enableVertexAttribArray(infoSpot);

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE);

  const find = (name: string) => gl.getUniformLocation(program, name);
  const uniforms = Object.fromEntries(
    [
      "from",
      "to",
      "progress",
      "time",
      "spin",
      "aspect",
      "focus",
      "lift",
      "scale",
      "pointer",
      "fade",
    ].map((name) => [name, find(name)]),
  );

  let lastTarget = -1;

  return (state: {
    from: number;
    to: number;
    progress: number;
    time: number;
    spin: number;
    fade: number;
    lift: number;
    x: number;
    y: number;
  }) => {
    if (state.to !== lastTarget) {
      lastTarget = state.to;
      for (let i = 0; i < count; i++) info[i * 3 + 2] = glow[i * 4 + state.to];
      gl.bindBuffer(gl.ARRAY_BUFFER, infoBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, info, gl.STATIC_DRAW);
      gl.vertexAttribPointer(infoSpot, 3, gl.FLOAT, false, 0, 0);
    }

    const scale = Math.min(small ? 1.5 : 1.25, window.devicePixelRatio || 1);
    const width = Math.round(canvas.clientWidth * scale);
    const height = Math.round(canvas.clientHeight * scale);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
    const aspect = width / height;

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(uniforms.from, state.from);
    gl.uniform1f(uniforms.to, state.to);
    gl.uniform1f(uniforms.progress, state.progress);
    gl.uniform1f(uniforms.time, state.time);
    gl.uniform1f(uniforms.spin, state.spin);
    gl.uniform1f(uniforms.aspect, aspect);
    gl.uniform1f(uniforms.focus, Math.min(2.3, 2.9 * aspect));
    gl.uniform1f(uniforms.lift, state.lift);
    gl.uniform1f(uniforms.scale, scale * (aspect < 1 ? 0.8 : 1));
    gl.uniform2f(uniforms.pointer, state.x, state.y);
    gl.uniform1f(uniforms.fade, state.fade);
    gl.drawArrays(gl.POINTS, 0, total);
  };
}

export default function Frost({
  shape,
  word,
}: {
  shape: number;
  word: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shapeRef = useRef(shape);

  useEffect(() => {
    shapeRef.current = shape;
  }, [shape]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let frame = 0;
    let closed = false;
    let targetX = 0;
    let targetY = 0;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const follow = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetY = (0.5 - event.clientY / window.innerHeight) * 2;
    };

    async function start(canvas: HTMLCanvasElement) {
      await document.fonts.load('700 150px "Alexandria Variable"', word);
      if (closed) return;
      const small = window.innerWidth < 768;
      const draw = build(canvas, word, small);
      if (!draw) return;

      const state = {
        from: 0,
        to: shapeRef.current,
        progress: 1,
        time: 0,
        spin: 0,
        fade: shapeRef.current > 0 ? 1 : 0,
        lift: small ? 0.5 : 0.06,
        x: 0,
        y: 0,
      };
      let last = performance.now();
      let running = false;

      const loop = (now: number) => {
        const step = Math.min(0.05, (now - last) / 1000);
        last = now;
        const goal = shapeRef.current;
        if (goal !== state.to) {
          state.from = state.to;
          state.to = goal;
          state.progress = reduced ? 1 : 0;
        }
        state.progress = Math.min(1, state.progress + step / 2.2);
        state.time += reduced ? 0 : step;
        state.fade +=
          ((goal > 0 ? 1 : 0) - state.fade) * Math.min(1, step * 2.5);
        state.lift +=
          ((small ? (goal === 3 ? 0.12 : 0.5) : goal === 3 ? -0.16 : 0.06) -
            state.lift) *
          Math.min(1, step * 2);
        state.x += (targetX - state.x) * 0.04;
        state.y += (targetY - state.y) * 0.04;
        if (state.to === 1 && !reduced) {
          state.spin += step * 0.22;
        } else {
          const rest = Math.round(state.spin / (Math.PI * 2)) * Math.PI * 2;
          const sway = reduced ? 0 : Math.sin(state.time * 0.4) * 0.3;
          state.spin += (rest + sway - state.spin) * Math.min(1, step * 1.5);
        }

        if (state.fade < 0.01 && goal === 0) {
          state.fade = 0;
          canvas.style.opacity = "0";
          running = false;
          return;
        }
        canvas.style.opacity = "1";
        draw(state);
        frame = requestAnimationFrame(loop);
      };

      const wake = () => {
        if (running || closed) return;
        running = true;
        last = performance.now();
        frame = requestAnimationFrame(loop);
      };

      const visible = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(frame);
        running = false;
        if (entry.isIntersecting) wake();
      });
      visible.observe(canvas);
      const timer = window.setInterval(() => {
        if (shapeRef.current > 0) wake();
      }, 200);

      return () => {
        visible.disconnect();
        window.clearInterval(timer);
      };
    }

    window.addEventListener("pointermove", follow);
    let stop: (() => void) | undefined;
    start(canvas)
      .then((cleanup) => {
        if (closed) cleanup?.();
        else stop = cleanup;
      })
      .catch(() => {});

    return () => {
      closed = true;
      cancelAnimationFrame(frame);
      stop?.();
      window.removeEventListener("pointermove", follow);
    };
  }, [word]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full opacity-0"
    />
  );
}
