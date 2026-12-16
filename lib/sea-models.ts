import * as THREE from "three";
import {
  mergeGeometries,
  mergeVertices,
} from "three/examples/jsm/utils/BufferGeometryUtils.js";

function random(from: number, to: number) {
  return from + Math.random() * (to - from);
}

export function digitGeometry(text: string, size: number) {
  const height = size * 0.74;
  const shape = new THREE.Shape();
  const hole = new THREE.Path();

  if (text === "4") {
    const draw = (path: THREE.Path, points: number[][]) => {
      points.forEach(([x, y], index) => {
        const px = (x - 0.43) * height;
        const py = (y - 0.5) * height;
        if (index === 0) path.moveTo(px, py);
        else path.lineTo(px, py);
      });
      path.closePath();
    };
    draw(shape, [
      [0.4, 1],
      [0.72, 1],
      [0.72, 0.42],
      [0.88, 0.42],
      [0.88, 0.19],
      [0.72, 0.19],
      [0.72, 0],
      [0.45, 0],
      [0.45, 0.19],
      [-0.02, 0.19],
      [-0.02, 0.4],
    ]);
    draw(hole, [
      [0.45, 0.42],
      [0.22, 0.42],
      [0.45, 0.76],
    ]);
  } else {
    const round = Math.PI * 2;
    shape.absellipse(0, 0, height * 0.42, height * 0.52, 0, round, false, 0);
    hole.absellipse(0, 0, height * 0.17, height * 0.27, 0, round, true, 0);
  }
  shape.holes.push(hole);

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: height * 0.2,
    bevelEnabled: true,
    bevelThickness: height * 0.035,
    bevelSize: height * 0.03,
    bevelOffset: -height * 0.015,
    bevelSegments: 6,
    curveSegments: 56,
  });
  geometry.translate(0, 0, -height * 0.1);
  return geometry;
}

export function sandHeight(x: number, z: number) {
  return (
    Math.sin(x * 0.0051 + z * 0.003) * 9 +
    Math.sin(x * 0.013 - z * 0.011) * 4 +
    Math.sin(x * 0.034 + z * 0.052 + Math.sin(x * 0.011) * 2) * 1.8
  );
}

export function sandGeometry(width: number, floorY: number, bottom: number) {
  const ground = new THREE.PlaneGeometry(width, 850, 200, 90);
  ground.rotateX(-Math.PI / 2);
  ground.translate(0, 0, -335);
  const points = ground.attributes.position;
  for (let i = 0; i < points.count; i++) {
    points.setY(i, floorY + sandHeight(points.getX(i), points.getZ(i)));
  }
  ground.computeVertexNormals();

  const wall = new THREE.PlaneGeometry(width, 1, 200, 1);
  const edge = wall.attributes.position;
  for (let i = 0; i < edge.count; i++) {
    const top = edge.getY(i) > 0;
    edge.setZ(i, 90);
    edge.setY(i, top ? floorY + sandHeight(edge.getX(i), 90) : bottom);
  }
  return mergeGeometries([ground, wall]);
}

export function rockGeometry(size: number) {
  const ball = new THREE.IcosahedronGeometry(1, 14);
  ball.deleteAttribute("normal");
  ball.deleteAttribute("uv");
  const rock = mergeVertices(ball, 0.0001);
  const points = rock.attributes.position;
  const seed = random(0, 50);
  const point = new THREE.Vector3();
  for (let i = 0; i < points.count; i++) {
    point.fromBufferAttribute(points, i);
    const bumps =
      Math.sin(point.x * 2.3 + seed) * Math.cos(point.z * 2.1 + seed) * 0.18 +
      Math.sin(point.y * 4.7 + point.x * 3.9 + seed) * 0.08 +
      Math.sin(point.z * 9.1 + point.y * 8.3 + seed) * 0.035 +
      Math.sin(point.x * 19 + point.z * 17 + seed) * 0.014;
    point.multiplyScalar(size * (1 + bumps));
    points.setXYZ(i, point.x, point.y * 0.68, point.z);
  }
  rock.computeVertexNormals();
  return rock;
}

export function coralGeometry(size: number) {
  const parts: THREE.BufferGeometry[] = [];
  const up = new THREE.Vector3(0, 1, 0);

  const grow = (
    from: THREE.Vector3,
    direction: THREE.Vector3,
    length: number,
    thick: number,
    left: number,
  ) => {
    const to = from.clone().addScaledVector(direction, length);
    const branch = new THREE.CylinderGeometry(
      thick * 0.74,
      thick,
      length,
      9,
      3,
    );
    branch.translate(0, length / 2, 0);
    branch.applyQuaternion(
      new THREE.Quaternion().setFromUnitVectors(up, direction),
    );
    branch.translate(from.x, from.y, from.z);
    parts.push(branch);

    const joint = new THREE.SphereGeometry(thick * 0.78, 9, 7);
    joint.translate(to.x, to.y, to.z);
    parts.push(joint);
    if (left === 0) return;

    const count = left > 2 ? 3 : 2;
    const turn = random(0, 6);
    for (let i = 0; i < count; i++) {
      const around = turn + (i / count) * Math.PI * 2;
      const next = direction
        .clone()
        .add(
          new THREE.Vector3(
            Math.cos(around) * random(0.45, 0.8),
            random(0.1, 0.4),
            Math.sin(around) * random(0.35, 0.6),
          ),
        )
        .normalize();
      grow(to, next, length * random(0.66, 0.86), thick * 0.74, left - 1);
    }
  };

  grow(new THREE.Vector3(0, -size * 0.08, 0), up, size * 0.3, size * 0.06, 4);
  return mergeGeometries(parts);
}

export function fishGeometry() {
  const body = new THREE.SphereGeometry(1, 34, 22).toNonIndexed();
  const points = body.attributes.position;
  for (let i = 0; i < points.count; i++) {
    const x = points.getX(i);
    const slim = x < 0 ? 1 - 0.42 * x * x : 1 - 0.16 * x * x;
    points.setY(i, points.getY(i) * 0.54 * slim);
    points.setZ(i, points.getZ(i) * 0.25 * slim);
  }
  const normals = body.attributes.normal;
  const normal = new THREE.Vector3();
  for (let i = 0; i < normals.count; i++) {
    normal.fromBufferAttribute(normals, i);
    normal.set(normal.x, normal.y / 0.54, normal.z / 0.25).normalize();
    normals.setXYZ(i, normal.x, normal.y, normal.z);
  }

  const fin = (draw: (shape: THREE.Shape) => void) => {
    const shape = new THREE.Shape();
    draw(shape);
    return new THREE.ShapeGeometry(shape, 10).toNonIndexed();
  };
  const tail = fin((shape) => {
    shape.moveTo(-0.84, 0.12);
    shape.quadraticCurveTo(-1.2, 0.3, -1.62, 0.56);
    shape.quadraticCurveTo(-1.42, 0, -1.62, -0.56);
    shape.quadraticCurveTo(-1.2, -0.3, -0.84, -0.12);
  });
  const back = fin((shape) => {
    shape.moveTo(0.4, 0.44);
    shape.quadraticCurveTo(0.1, 0.86, -0.35, 0.74);
    shape.quadraticCurveTo(-0.62, 0.62, -0.74, 0.32);
    shape.lineTo(0.4, 0.44);
  });
  const belly = fin((shape) => {
    shape.moveTo(0.1, -0.46);
    shape.quadraticCurveTo(-0.25, -0.82, -0.5, -0.7);
    shape.quadraticCurveTo(-0.6, -0.5, -0.7, -0.32);
  });
  return mergeGeometries([body, tail, back, belly]);
}

export function bladeGeometry() {
  const blade = new THREE.PlaneGeometry(1, 1, 2, 14);
  blade.translate(0, 0.5, 0);
  const points = blade.attributes.position;
  for (let i = 0; i < points.count; i++) {
    const y = points.getY(i);
    points.setX(
      i,
      points.getX(i) * (1 - y * y * 0.92) * Math.min(1, 0.35 + y * 4),
    );
    points.setZ(i, -Math.abs(points.getX(i)) * 0.5);
  }
  blade.computeVertexNormals();
  return blade;
}
