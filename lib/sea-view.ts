import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { Body, Bubble, Drop, Fish } from "./sea";
import { createMaterials } from "./sea-materials";
import {
  bladeGeometry,
  coralGeometry,
  digitGeometry,
  fishGeometry,
  rockGeometry,
  sandGeometry,
  sandHeight,
} from "./sea-models";
import {
  copyFragment,
  copyVertex,
  frontFragment,
  frontVertex,
  topFragment,
  topVertex,
} from "./sea-shaders";

const EYE = 1400;
const NEAR = 200;
const FAR = 4200;
const MAX_DROPS = 260;

type Place = { width: number; height: number; floor: number; size: number };

type Moment = {
  time: number;
  tops: Float32Array;
  digits: Body[];
  fish: Fish[];
  drops: Drop[];
  bubbles: Bubble[];
  turtle: number;
};

function random(from: number, to: number) {
  return from + Math.random() * (to - from);
}

export function createSeaView(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;
  renderer.shadowMap.enabled = true;
  renderer.setClearColor(0x000000, 0);

  const camera = new THREE.PerspectiveCamera();
  const world = new THREE.Scene();
  const overlay = new THREE.Scene();
  const maker = new THREE.PMREMGenerator(renderer);
  const room = maker.fromScene(new RoomEnvironment(), 0.04).texture;
  maker.dispose();
  world.environment = room;
  world.environmentIntensity = 0.3;
  overlay.environment = room;

  const sun = new THREE.DirectionalLight("#fff1d6", 3.4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 1.5;
  sun.shadow.radius = 5;
  world.add(sun, sun.target);
  const fill = new THREE.DirectionalLight("#d9fbff", 1.5);
  fill.position.set(500, 260, 900);
  world.add(fill, fill.target);
  world.add(new THREE.HemisphereLight("#9fe9ff", "#4d5c50", 0.55));

  const uniforms = {
    uTops: { value: new THREE.DataTexture(new Float32Array(8), 2, 1) },
    uCount: { value: 2 },
    uWidth: { value: 1 },
    uHeight: { value: 1 },
    uTime: { value: 0 },
    uScene: { value: null as THREE.Texture | null },
    uDepth: { value: null as THREE.Texture | null },
    uPixels: { value: new THREE.Vector2(1, 1) },
    uRange: { value: new THREE.Vector2(NEAR, FAR) },
  };
  const materials = createMaterials(uniforms);

  const digitMeshes = [0, 1, 2].map(() => {
    const mesh = new THREE.Mesh(new THREE.BufferGeometry(), materials.marble);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    world.add(mesh);
    return mesh;
  });

  const ball = new THREE.SphereGeometry(1, 36, 24);
  const turtle = new THREE.Group();
  const part = (material: THREE.Material, at: number[], scale: number[]) => {
    const mesh = new THREE.Mesh(ball, material);
    mesh.position.set(at[0], at[1], at[2]);
    mesh.scale.set(scale[0], scale[1], scale[2]);
    mesh.castShadow = true;
    const joint = new THREE.Group();
    joint.add(mesh);
    turtle.add(joint);
    return joint;
  };
  part(materials.shell, [0, 0.08, 0], [1, 0.4, 0.8]);
  part(materials.skin, [0, -0.04, 0], [0.96, 0.25, 0.74]);
  part(materials.skin, [1.2, 0.08, 0], [0.31, 0.22, 0.22]);
  const flippers = [1, -1].map((side) => {
    const front = part(
      materials.skin,
      [-0.12, 0, side * 0.62],
      [0.24, 0.05, 0.72],
    );
    front.position.set(0.62, 0, side * 0.46);
    const rear = part(materials.skin, [-0.2, 0, side * 0.2], [0.3, 0.05, 0.2]);
    rear.position.set(-0.78, 0, side * 0.36);
    return { front, rear, side };
  });
  world.add(turtle);

  const fishMesh = new THREE.InstancedMesh(
    fishGeometry(),
    materials.scales,
    40,
  );
  const fishLook = new THREE.InstancedBufferAttribute(new Float32Array(80), 2);
  fishMesh.geometry.setAttribute("aFish", fishLook);
  fishMesh.frustumCulled = false;
  fishMesh.castShadow = true;
  world.add(fishMesh);

  const bubbleMesh = new THREE.InstancedMesh(
    new THREE.SphereGeometry(1, 14, 10),
    materials.bubble,
    60,
  );
  bubbleMesh.frustumCulled = false;
  world.add(bubbleMesh);

  const dropMesh = new THREE.InstancedMesh(
    new THREE.SphereGeometry(1, 12, 9),
    new THREE.MeshPhysicalMaterial({
      color: "#c9f1f5",
      roughness: 0.05,
      transparent: true,
      opacity: 0.75,
    }),
    MAX_DROPS,
  );
  dropMesh.frustumCulled = false;
  dropMesh.renderOrder = 4;
  overlay.add(dropMesh);

  const copy = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      uniforms,
      vertexShader: copyVertex,
      fragmentShader: copyFragment,
      depthTest: false,
      depthWrite: false,
      transparent: true,
      blending: THREE.NoBlending,
    }),
  );
  copy.frustumCulled = false;
  overlay.add(copy);

  const topMaterial = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: topVertex,
    fragmentShader: topFragment,
    depthTest: false,
    depthWrite: false,
    transparent: true,
    side: THREE.DoubleSide,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
  });
  const frontMaterial = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: frontVertex,
    fragmentShader: frontFragment,
    depthTest: false,
    depthWrite: false,
    transparent: true,
    blending: THREE.NoBlending,
  });

  let target: THREE.WebGLRenderTarget | null = null;
  let ground = new THREE.Group();
  let water = new THREE.Group();
  let place: Place = { width: 1, height: 1, floor: 1, size: 1 };
  const helper = new THREE.Object3D();

  function clear(group: THREE.Group) {
    group.removeFromParent();
    group.traverse((item) => {
      if (item instanceof THREE.Mesh) item.geometry.dispose();
    });
  }

  function plant(
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    x: number,
    z: number,
    sink = 0,
  ) {
    const mesh = new THREE.Mesh(geometry, material);
    const floorY = place.height / 2 - place.floor;
    mesh.position.set(x, floorY + sandHeight(x, z) - sink, z);
    mesh.rotation.y = random(0, 6);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    ground.add(mesh);
  }

  function buildGround() {
    const { width, height, floor } = place;
    const small = width < 700;
    const unit = small ? 0.62 : 1;
    clear(ground);
    ground = new THREE.Group();
    world.add(ground);

    const bed = new THREE.Mesh(
      sandGeometry(Math.max(width * 2.2, 1600), height / 2 - floor, -height),
      materials.sand,
    );
    bed.receiveShadow = true;
    ground.add(bed);

    const spread = width * 0.62;
    const rocks = small ? 5 : 11;
    for (let i = 0; i < rocks; i++) {
      const x = ((i + random(0.1, 0.9)) / rocks - 0.5) * 2 * spread;
      const big = random(38, 105) * unit;
      plant(
        rockGeometry(big),
        materials.rock,
        x,
        random(-480, -130),
        big * 0.18,
      );
    }

    const reef = small ? 5 : 12;
    for (let i = 0; i < reef; i++) {
      const x = ((i + random(0.15, 0.85)) / reef - 0.5) * 2 * spread;
      const z = random(-330, -20);
      if (i % 4 === 3) {
        const big = random(24, 46) * unit;
        plant(rockGeometry(big), materials.brain, x, z, big * 0.2);
      } else {
        const color = materials.corals[i % materials.corals.length];
        plant(coralGeometry(random(95, 185) * unit), color, x, z);
      }
    }

    const count = small ? 70 : 230;
    const grass = new THREE.InstancedMesh(
      bladeGeometry(),
      materials.blades,
      count,
    );
    grass.frustumCulled = false;
    grass.castShadow = true;
    grass.receiveShadow = true;
    const tone = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const side = i % 2 ? 1 : -1;
      const patch = Math.floor(random(0, 3));
      const x = side * width * (0.3 + patch * 0.09) + random(-45, 45) * unit;
      const z = -patch * 90 + random(-70, 60);
      helper.position.set(
        x,
        height / 2 - floor + sandHeight(x, z) - 16 * unit,
        z,
      );
      helper.rotation.set(0, random(-0.9, 0.9), random(-0.12, 0.12));
      helper.scale.set(random(7, 14) * unit, random(90, 235) * unit, 10);
      helper.updateMatrix();
      grass.setMatrixAt(i, helper.matrix);
      tone.setHSL(random(0.25, 0.38), 0.6, random(0.4, 0.75));
      grass.setColorAt(i, tone);
    }
    ground.add(grass);
  }

  function buildWater() {
    const { width } = place;
    clear(water);
    water = new THREE.Group();
    overlay.add(water);
    const columns = Math.ceil((width * 1.8) / 8);

    const topSheet = new THREE.PlaneGeometry(width * 1.8, 850, columns, 60);
    topSheet.rotateX(-Math.PI / 2);
    topSheet.translate(0, 0, -335);
    const top = new THREE.Mesh(topSheet, topMaterial);
    top.frustumCulled = false;
    top.renderOrder = 2;

    const frontSheet = new THREE.PlaneGeometry(width * 1.4, 1, columns, 1);
    frontSheet.translate(0, 0, 90);
    const front = new THREE.Mesh(frontSheet, frontMaterial);
    front.frustumCulled = false;
    front.renderOrder = 3;
    water.add(top, front);
  }

  function resize(next: Place) {
    place = next;
    const { width, height, size } = place;
    const limit = width < 700 ? 1.5 : 1.75;
    renderer.setPixelRatio(Math.min(limit, window.devicePixelRatio || 1));
    renderer.setSize(width, height, false);

    const raise = height * 0.33;
    const near = NEAR / EYE;
    camera.position.set(0, raise, EYE);
    camera.projectionMatrix.makePerspective(
      (-width / 2) * near,
      (width / 2) * near,
      (height / 2 - raise) * near,
      (-height / 2 - raise) * near,
      NEAR,
      FAR,
    );
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();

    target?.dispose();
    target = new THREE.WebGLRenderTarget(canvas.width, canvas.height, {
      type: THREE.HalfFloatType,
      samples: 4,
      depthTexture: new THREE.DepthTexture(canvas.width, canvas.height),
    });
    uniforms.uScene.value = target.texture;
    uniforms.uDepth.value = target.depthTexture;
    uniforms.uPixels.value.set(canvas.width, canvas.height);
    uniforms.uWidth.value = width;
    uniforms.uHeight.value = height;

    sun.position.set(-width * 0.22, height * 1.1, 620);
    const view = sun.shadow.camera;
    view.left = -width * 0.75;
    view.right = width * 0.75;
    view.top = height * 0.9;
    view.bottom = -height * 0.9;
    view.near = 50;
    view.far = 2600;
    view.updateProjectionMatrix();

    digitMeshes.forEach((mesh, index) => {
      mesh.geometry.dispose();
      mesh.geometry = digitGeometry(index === 1 ? "0" : "4", size);
    });
    buildGround();
    buildWater();
  }

  function setTops(tops: Float32Array) {
    const count = tops.length / 2;
    if (uniforms.uCount.value !== count) {
      uniforms.uTops.value.dispose();
      uniforms.uTops.value = new THREE.DataTexture(
        tops,
        count,
        1,
        THREE.RGFormat,
        THREE.FloatType,
      );
      uniforms.uCount.value = count;
    } else {
      uniforms.uTops.value.image.data = tops;
    }
    uniforms.uTops.value.needsUpdate = true;
  }

  function draw(moment: Moment) {
    if (!target) return;
    const { width, height, floor } = place;
    const { time } = moment;
    const flatX = (x: number) => x - width / 2;
    const flatY = (y: number) => height / 2 - y;

    setTops(moment.tops);
    uniforms.uTime.value = time;

    moment.digits.forEach((body, index) => {
      const mesh = digitMeshes[index];
      mesh.position.set(flatX(body.x), flatY(body.y), 0);
      mesh.rotation.set(
        0.06 + Math.sin(time * 0.6 + index) * 0.05,
        -0.3 +
          index * 0.16 +
          Math.sin(time * 0.45 + index * 2) * 0.14 +
          body.vx * 0.0004,
        -body.angle,
      );
    });

    moment.fish.forEach((one, index) => {
      const tilt = Math.max(-0.5, Math.min(0.5, -one.vy / 160));
      helper.position.set(flatX(one.x), flatY(one.y), one.z);
      helper.rotation.set(0, one.turn, tilt);
      helper.scale.setScalar(one.size);
      helper.updateMatrix();
      fishMesh.setMatrixAt(index, helper.matrix);
      fishLook.setXY(index, one.kind, one.phase);
    });
    fishMesh.count = moment.fish.length;
    fishMesh.instanceMatrix.needsUpdate = true;
    fishLook.needsUpdate = true;

    moment.bubbles.forEach((bubble, index) => {
      const sway = Math.sin(time * 2 + bubble.phase) * 5;
      helper.position.set(
        flatX(bubble.x * width + sway),
        flatY(bubble.y * height),
        bubble.z,
      );
      helper.rotation.set(0, 0, 0);
      helper.scale.setScalar(bubble.size);
      helper.updateMatrix();
      bubbleMesh.setMatrixAt(index, helper.matrix);
    });
    bubbleMesh.count = moment.bubbles.length;
    bubbleMesh.instanceMatrix.needsUpdate = true;

    const drops = moment.drops.slice(0, MAX_DROPS);
    drops.forEach((drop, index) => {
      const stretch = Math.min(1.6, Math.hypot(drop.vx, drop.vy) / 420);
      helper.position.set(flatX(drop.x), flatY(drop.y), drop.z);
      helper.rotation.set(0, 0, Math.atan2(-drop.vy, drop.vx));
      helper.scale.set(
        drop.size * (0.8 + stretch),
        drop.size * 0.7,
        drop.size * 0.7,
      );
      helper.updateMatrix();
      dropMesh.setMatrixAt(index, helper.matrix);
    });
    dropMesh.count = drops.length;
    dropMesh.instanceMatrix.needsUpdate = true;

    const flap = time * 1.5;
    turtle.scale.setScalar(width < 700 ? 26 : 50);
    turtle.position.set(
      flatX(moment.turtle),
      flatY(floor) * 0.48 + Math.sin(time * 0.7) * 10,
      -210,
    );
    turtle.rotation.set(0.32, 0.22, 0.05 + Math.sin(time * 0.7) * 0.06);
    for (const { front, rear, side } of flippers) {
      front.rotation.set(
        side * Math.sin(flap) * 0.6,
        side * (0.5 + Math.cos(flap) * 0.25),
        0,
      );
      rear.rotation.set(side * Math.sin(flap + 1) * 0.25, side * 0.3, 0);
    }

    renderer.setRenderTarget(target);
    renderer.clear();
    renderer.render(world, camera);
    renderer.setRenderTarget(null);
    renderer.render(overlay, camera);
  }

  function close() {
    clear(ground);
    clear(water);
    target?.dispose();
    room.dispose();
    renderer.dispose();
  }

  return { resize, draw, close };
}
