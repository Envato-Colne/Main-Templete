import { createSeaView } from "./sea-view";

const GAP = 8;
const SPEED = 430;
const GRAVITY = 900;

export type Body = {
  text: string;
  element: HTMLElement | null;
  home: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  radius: number;
  half: number;
  float: number;
  wet: boolean;
};

export type Drop = {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  size: number;
};
export type Bubble = {
  x: number;
  y: number;
  z: number;
  size: number;
  phase: number;
};
export type Fish = {
  x: number;
  y: number;
  z: number;
  depth: number;
  vx: number;
  vy: number;
  turn: number;
  size: number;
  phase: number;
  kind: number;
};

function random(from: number, to: number) {
  return from + Math.random() * (to - from);
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function createSea(
  canvas: HTMLCanvasElement,
  elements: HTMLElement[],
  still: boolean,
) {
  const view = createSeaView(canvas);
  let width = 0;
  let height = 0;
  let level = 0.5;
  let time = 0;
  let floor = 0;
  let size = 0;
  let heights = new Float32Array(0);
  let speeds = new Float32Array(0);
  let drops: Drop[] = [];
  let held: Body | null = null;
  let frame = 0;
  let last = 0;
  let windowX = window.screenX;
  let windowY = window.screenY;
  const pointer = { x: -999, y: -999 };

  const makeBody = (text: string, element: HTMLElement | null): Body => ({
    text,
    element,
    home: 0,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    angle: random(-0.25, 0.25),
    spin: 0,
    radius: 0,
    half: 0,
    float: 1.3,
    wet: true,
  });

  const bodies = [
    makeBody("4", null),
    makeBody("0", null),
    makeBody("4", null),
    ...elements.map((element) => makeBody("", element)),
  ];
  bodies[1].float = 1.08;

  const bubbles: Bubble[] = Array.from({ length: 40 }, () => ({
    x: Math.random(),
    y: Math.random(),
    z: random(-300, 70),
    size: random(1.5, 4.5),
    phase: random(0, 6),
  }));
  const fish: Fish[] = [];
  const turtle = { x: 0.1 };

  function surface(x: number) {
    const place = clamp(x / GAP, 0, heights.length - 1.001);
    const index = Math.floor(place);
    const rest = place - index;
    const wave = heights[index] * (1 - rest) + heights[index + 1] * rest;
    const calm = still
      ? 0
      : Math.sin(x * 0.012 + time * 1.3) * 3 +
        Math.sin(x * 0.027 - time * 1.9) * 1.6;
    return height * (1 - level) + wave + calm;
  }

  function push(x: number, reach: number, force: number) {
    const from = Math.max(0, Math.floor((x - reach) / GAP));
    const to = Math.min(speeds.length - 1, Math.ceil((x + reach) / GAP));
    for (let i = from; i <= to; i++) {
      const near = 1 - Math.abs(i * GAP - x) / reach;
      if (near > 0) speeds[i] += force * near;
    }
  }

  function splash(x: number, force: number) {
    const amount = Math.min(34, Math.floor(force / 22));
    for (let i = 0; i < amount && drops.length < 260; i++) {
      drops.push({
        x: x + random(-30, 30),
        y: surface(x) - 4,
        z: random(-50, 60),
        vx: random(-0.45, 0.45) * force,
        vy: -random(0.35, 1.05) * force,
        size: random(1.5, 5),
      });
    }
  }

  function wave() {
    const edge = Math.min(30, Math.floor(speeds.length / 4));
    for (let i = 0; i < edge; i++) speeds[i] -= 1250 * (1 - i / edge);
    splash(30, 420);
  }

  function shake(force: number) {
    const count = speeds.length;
    for (let i = 0; i < count; i++) speeds[i] += force * (i / count - 0.5) * 2;
    for (const body of bodies) body.vx -= force * 0.35;
    if (Math.abs(force) > 260) {
      splash(force > 0 ? 40 : width - 40, Math.min(620, Math.abs(force)));
    }
  }

  function resize() {
    const box = canvas.getBoundingClientRect();
    const first = width === 0;
    const oldWidth = width || box.width;
    width = box.width;
    height = box.height;
    floor = height - clamp(height * 0.1, 54, 84);
    size = clamp(width * 0.23, 120, 250);
    heights = new Float32Array(Math.ceil(width / GAP) + 2);
    speeds = new Float32Array(heights.length);

    const homes =
      width < 700
        ? [0.19, 0.5, 0.81, 0.28, 0.72]
        : [0.28, 0.5, 0.72, 0.12, 0.88];
    bodies.forEach((body, index) => {
      body.home = width * homes[index];
      body.radius = body.element ? body.element.offsetWidth / 2 : size * 0.33;
      body.half = body.element ? body.element.offsetHeight / 2 : size * 0.36;
      if (body.element) body.float = 1.7;
      if (first) {
        body.x = body.home;
        body.y = still ? height * (1 - level) : -size * (0.4 + index * 0.35);
      } else {
        body.x *= width / oldWidth;
      }
    });

    view.resize({ width, height, floor, size });

    if (first) {
      const count = width < 700 ? 8 : 16;
      for (let i = 0; i < count; i++) {
        fish.push({
          x: random(0, width),
          y: floor - 30,
          depth: (i * 0.37) % 1,
          vx: random(25, 60) * (Math.random() < 0.5 ? -1 : 1),
          vy: 0,
          z: i % 5 === 0 ? 62 : random(-330, -70),
          turn: 0,
          size: random(11, 20),
          phase: random(0, 6),
          kind: i % 3,
        });
      }
    }
  }

  function moveWater(dt: number) {
    const count = heights.length;
    const spread = (SPEED * SPEED) / (GAP * GAP);
    for (let i = 0; i < count; i++) {
      const before = heights[Math.max(0, i - 1)];
      const after = heights[Math.min(count - 1, i + 1)];
      const pull =
        spread * (before + after - 2 * heights[i]) - 2.2 * heights[i];
      speeds[i] += (pull - 0.75 * speeds[i]) * dt;
    }
    let sum = 0;
    const limit = height * 0.27;
    for (let i = 0; i < count; i++) {
      heights[i] = clamp(heights[i] + speeds[i] * dt, -limit, limit);
      sum += heights[i];
    }
    const extra = sum / count;
    for (let i = 0; i < count; i++) heights[i] -= extra;
  }

  function moveBodies(dt: number) {
    for (const body of bodies) {
      const top = surface(body.x);
      const under = clamp((body.y + body.half - top) / (body.half * 2), 0, 1);
      const slope = (surface(body.x + 20) - surface(body.x - 20)) / 40;

      if (body === held) {
        body.vx = clamp((pointer.x - body.x) * 14, -1800, 1800);
        body.vy = clamp((pointer.y - body.y) * 14, -1800, 1800);
      } else {
        const deep = Boolean(body.text) && width < 700;
        body.vy += GRAVITY * (1 - under * (deep ? 1 : body.float)) * dt;
        if (deep) body.vy += (top + size * 0.95 - body.y) * 6 * under * dt;
        body.vx +=
          (slope * 520 * under + (body.home - body.x) * 0.9 * under) * dt;
        const drag = Math.exp(-(0.1 + under * 2.4) * dt);
        body.vx *= drag;
        body.vy *= drag;
      }

      const upright = body.element ? 26 : 9;
      body.spin += (Math.atan(slope) - body.angle) * upright * under * dt;
      body.spin += body.vx * 0.0012 * dt;
      body.spin *= Math.exp(-(0.3 + under * 1.8) * dt);
      body.angle += body.spin * dt;
      body.x += body.vx * dt;
      body.y += body.vy * dt;

      const side = Math.min(body.radius, width / 2);
      if (body.x < side || body.x > width - side) {
        body.x = clamp(body.x, side, width - side);
        body.vx *= -0.4;
      }
      if (body.y > floor - body.half) {
        body.y = floor - body.half;
        body.vy *= -0.3;
      }

      const wet = under > 0.12;
      if (wet !== body.wet) {
        const force = Math.abs(body.vy);
        if (force > 130) {
          push(body.x, body.radius * 1.6, clamp(body.vy, -900, 900) * 0.5);
          splash(body.x, Math.min(640, force));
        }
        body.wet = wet;
      } else if (under > 0.05 && under < 0.95) {
        push(body.x, body.radius * 1.2, body.vy * dt * 1.4);
      }
    }

    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) {
        const a = bodies[i];
        const b = bodies[j];
        if (Boolean(a.element) !== Boolean(b.element)) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const distance = Math.hypot(dx, dy) || 1;
        const overlap = a.radius + b.radius - distance;
        if (overlap <= 0) continue;
        const nx = dx / distance;
        const ny = dy / distance;
        a.x -= (nx * overlap) / 2;
        a.y -= (ny * overlap) / 2;
        b.x += (nx * overlap) / 2;
        b.y += (ny * overlap) / 2;
        const hit = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
        if (hit < 0) {
          a.vx += nx * hit * 0.7;
          a.vy += ny * hit * 0.7;
          b.vx -= nx * hit * 0.7;
          b.vy -= ny * hit * 0.7;
        }
      }
    }
  }

  function moveLife(dt: number) {
    drops = drops.filter((drop) => {
      drop.vy += GRAVITY * dt;
      drop.x += drop.vx * dt;
      drop.y += drop.vy * dt;
      if (drop.vy > 0 && drop.y > surface(drop.x)) {
        push(drop.x, 14, drop.size * 4);
        return false;
      }
      return drop.y < height;
    });

    for (const bubble of bubbles) {
      bubble.y -= (dt * (14 + bubble.size * 9)) / height;
      if (bubble.y * height < surface(bubble.x * width) + 8) {
        bubble.y = floor / height;
        bubble.x = Math.random();
      }
    }

    for (const one of fish) {
      const dx = one.x - pointer.x;
      const dy = one.y - pointer.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 110) {
        one.vx += (dx / (distance || 1)) * 900 * dt;
        one.vy += (dy / (distance || 1)) * 700 * dt;
      }
      const pace = Math.abs(one.vx);
      if (pace > 60) one.vx *= Math.exp(-1.4 * dt);
      if (pace < 22) one.vx += (one.vx < 0 ? -30 : 30) * dt;
      one.vy =
        one.vy * Math.exp(-1.6 * dt) + Math.sin(time + one.phase) * 12 * dt;
      const facing = one.vx < 0 ? Math.PI : 0;
      one.turn += (facing - one.turn) * Math.min(1, dt * 5);
      one.x += one.vx * dt;
      one.y += one.vy * dt;
      if (one.x < -40) one.x = width + 40;
      if (one.x > width + 40) one.x = -40;
      const roof = surface(one.x) + 34;
      const target = roof + one.depth * (floor - 40 - roof);
      one.vy += (target - one.y) * 0.7 * dt;
      if (one.y < roof) one.vy += 160 * dt;
      one.y = clamp(one.y, Math.min(roof - 14, floor - 24), floor - 20);
    }

    turtle.x += dt * 0.014;
    if (turtle.x > 1.15) turtle.x = -0.15;
  }

  function draw() {
    const tops = new Float32Array(heights.length * 2);
    for (let i = 0; i < heights.length; i++) {
      tops[i * 2] = surface(i * GAP);
      tops[i * 2 + 1] = speeds[i];
    }
    view.draw({
      time,
      tops,
      digits: bodies.filter((body) => body.text),
      fish,
      drops,
      bubbles,
      turtle: turtle.x * width,
    });

    for (const body of bodies) {
      if (!body.element) continue;
      body.element.style.transform = `translate(${body.x}px, ${body.y}px) translate(-50%, -50%) rotate(${body.angle}rad)`;
      body.element.style.opacity = "1";
    }
  }

  function advance(seconds: number) {
    const steps = Math.max(1, Math.ceil(seconds / 0.008));
    const dt = seconds / steps;
    for (let i = 0; i < steps; i++) {
      time += dt;
      moveWater(dt);
      moveBodies(dt);
      moveLife(dt);
    }
  }

  function loop(now: number) {
    const seconds = Math.min(0.05, (now - last) / 1000);
    last = now;

    const movedX = window.screenX - windowX;
    const movedY = window.screenY - windowY;
    windowX = window.screenX;
    windowY = window.screenY;
    if (movedX) shake(clamp(movedX * 14, -900, 900));
    if (movedY)
      for (const body of bodies) body.vy -= clamp(movedY * 6, -300, 300);

    advance(seconds);
    draw();
    frame = requestAnimationFrame(loop);
  }

  function settle() {
    advance(8);
    drops = [];
    draw();
  }

  function play() {
    if (still || frame) return;
    last = performance.now();
    frame = requestAnimationFrame(loop);
  }

  function pause() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  return {
    resize() {
      resize();
      if (still) settle();
      else draw();
    },
    play,
    pause,
    close: view.close,
    wave,
    shake,
    setLevel(value: number) {
      level = value;
      if (still) settle();
    },
    movePointer(x: number, y: number) {
      const speedY = y - pointer.y;
      const nearTop = Math.abs(y - surface(x)) < 40;
      if (!held && nearTop && pointer.x > -900)
        push(x, 40, clamp(speedY * 8, -220, 220));
      pointer.x = x;
      pointer.y = y;
    },
    leavePointer() {
      pointer.x = -999;
      pointer.y = -999;
    },
    isOnDigit(x: number, y: number) {
      return bodies.some(
        (body) =>
          body.text && Math.hypot(body.x - x, body.y - y) < body.radius * 1.25,
      );
    },
    grab(x: number, y: number, element?: HTMLElement) {
      pointer.x = x;
      pointer.y = y;
      held =
        bodies.find((body) =>
          element
            ? body.element === element
            : body.text &&
              Math.hypot(body.x - x, body.y - y) < body.radius * 1.25,
        ) ?? null;
      if (!held && !element && y > surface(x) - 30) {
        push(x, 60, 620);
        splash(x, 380);
      }
      return Boolean(held);
    },
    release() {
      held = null;
    },
  };
}
