import * as THREE from "three";
import { seaCommon, underwater } from "./sea-shaders";

type Look = { pars?: string; move?: string; bend?: string; paint?: string };

export function createMaterials(uniforms: Record<string, THREE.IUniform>) {
  function wet<T extends THREE.Material>(
    material: T,
    name: string,
    look: Look = {},
  ) {
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      const shared = `
        ${seaCommon}
        varying vec3 vSea;
        varying vec3 vLocal;
      `;
      shader.vertexShader = shader.vertexShader
        .replace(
          "#include <common>",
          `#include <common>\n${shared}\n${look.pars ?? ""}`,
        )
        .replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>\nvLocal = position;\n${look.move ?? ""}`,
        )
        .replace(
          "#include <project_vertex>",
          `vec4 seaPlace = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            seaPlace = instanceMatrix * seaPlace;
          #endif
          seaPlace = modelMatrix * seaPlace;
          ${look.bend ?? ""}
          vSea = seaPlace.xyz;
          vec4 mvPosition = viewMatrix * seaPlace;
          gl_Position = projectionMatrix * mvPosition;`,
        );
      shader.fragmentShader = shader.fragmentShader
        .replace(
          "#include <common>",
          `#include <common>\n${shared}\n${(look.pars ?? "").replace(/attribute [^;]+;/g, "")}`,
        )
        .replace(
          "#include <color_fragment>",
          `#include <color_fragment>\n${look.paint ?? ""}`,
        )
        .replace(
          "#include <opaque_fragment>",
          `#include <opaque_fragment>\n${underwater}`,
        );
    };
    material.customProgramCacheKey = () => name;
    return material;
  }

  const marble = wet(
    new THREE.MeshPhysicalMaterial({
      color: "#ffffff",
      emissive: "#9fd8dc",
      emissiveIntensity: 0.1,
      roughness: 0.3,
      clearcoat: 0.7,
      clearcoatRoughness: 0.2,
    }),
    "marble",
    {
      paint: `
        vec2 vein = vLocal.xy * 0.018 + vLocal.z * 0.012;
        float lines = abs(clouds(vein + clouds(vein * 1.7) * 1.6) - 0.47);
        diffuseColor.rgb *= mix(vec3(0.5, 0.56, 0.62), vec3(1.0), smoothstep(0.0, 0.085, lines));
        diffuseColor.rgb *= 0.9 + 0.16 * clouds(vLocal.xy * 0.06);
      `,
    },
  );

  const sand = wet(new THREE.MeshStandardMaterial({ roughness: 1 }), "sand", {
    paint: `
      vec2 grain = vSea.z > 89.0 ? vSea.xy : vSea.xz;
      vec3 tone = mix(vec3(0.46, 0.33, 0.19), vec3(0.82, 0.66, 0.43), clouds(grain * 0.017));
      tone *= 0.78 + 0.34 * noise(grain * 0.9) + 0.16 * (hash(floor(grain * 1.4)) - 0.5);
      float bands = sin(grain.x * 0.09 + grain.y * 0.21 + clouds(grain * 0.02) * 9.0);
      tone *= 0.93 + 0.1 * bands;
      float pebble = smoothstep(0.64, 0.7, clouds(mat2(0.8, 0.6, -0.6, 0.8) * grain * 0.07));
      tone = mix(tone, vec3(0.3, 0.25, 0.2), pebble * 0.55);
      diffuseColor.rgb = tone;
    `,
  });

  const rock = wet(
    new THREE.MeshStandardMaterial({ roughness: 0.95 }),
    "rock",
    {
      paint: `
      float spots = clouds(vSea.xy * 0.035 + vSea.z * 0.02);
      vec3 tone = mix(vec3(0.1, 0.095, 0.085), vec3(0.36, 0.31, 0.25), spots);
      float moss = smoothstep(0.48, 0.72, clouds(vSea.xz * 0.028 + 9.0))
        * smoothstep(-0.1, 0.7, normalize(vNormal).y);
      tone = mix(tone, vec3(0.13, 0.24, 0.07), moss);
      diffuseColor.rgb = tone * (0.75 + 0.5 * noise(vSea.xy * 0.4));
    `,
    },
  );

  const corals = ["#e8503f", "#d63d74", "#e88a2d", "#8a45c9"].map((color) =>
    wet(new THREE.MeshStandardMaterial({ color, roughness: 0.75 }), "coral", {
      paint: `
        float polyps = noise(vLocal.xy * 0.75 + vLocal.z * 0.6);
        diffuseColor.rgb *= 0.8 + polyps * 0.95;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.86, 0.78), smoothstep(0.8, 0.95, polyps) * 0.5);
      `,
    }),
  );

  const brain = wet(
    new THREE.MeshStandardMaterial({ color: "#b98a3c", roughness: 0.8 }),
    "brain",
    {
      paint: `
        float maze = sin(clouds(vLocal.xz * 0.05 + vLocal.y * 0.03) * 46.0);
        diffuseColor.rgb *= mix(0.32, 1.15, smoothstep(-0.5, 0.45, maze));
      `,
    },
  );

  const blades = wet(
    new THREE.MeshStandardMaterial({
      color: "#3f9c3c",
      roughness: 0.6,
      side: THREE.DoubleSide,
    }),
    "blades",
    {
      bend: `
        float lean = position.y * position.y;
        float flow = topAt(seaPlace.x).y;
        seaPlace.x += lean * (
          sin(uTime * 1.1 + seaPlace.x * 0.012 + seaPlace.z * 0.02 + position.y * 1.6) * 20.0
          + clamp(flow * 0.11, -70.0, 70.0)
        );
        seaPlace.z += lean * sin(uTime * 0.8 + seaPlace.x * 0.03) * 12.0;
      `,
      paint: `
        diffuseColor.rgb *= mix(0.28, 1.25, vLocal.y);
        diffuseColor.rgb *= 0.8 + 0.4 * noise(vec2(vLocal.x * 16.0, vLocal.y * 5.0));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5, 0.55, 0.12), smoothstep(0.7, 1.0, vLocal.y) * 0.35);
      `,
    },
  );

  const scales = wet(
    new THREE.MeshPhysicalMaterial({
      roughness: 0.36,
      clearcoat: 0.5,
      side: THREE.DoubleSide,
    }),
    "scales",
    {
      pars: `
        attribute vec2 aFish;
        varying vec2 vFish;
      `,
      move: `
        vFish = aFish;
        float wag = smoothstep(0.7, -1.6, position.x);
        transformed.z += sin(uTime * 8.0 + vFish.y + position.x * 2.1) * 0.34 * wag * wag;
      `,
      paint: `
        float x = vLocal.x;
        vec3 tone;
        if (vFish.x < 0.5) {
          tone = vec3(0.95, 0.24, 0.02);
          float bend = x + vLocal.y * vLocal.y * 0.5;
          float band = min(min(abs(bend - 0.42), abs(bend + 0.2) - 0.03), abs(bend + 0.82) + 0.03);
          tone = mix(tone, vec3(0.02), smoothstep(0.17, 0.14, band));
          tone = mix(tone, vec3(0.92), smoothstep(0.12, 0.09, band));
        } else if (vFish.x < 1.5) {
          tone = mix(vec3(0.98, 0.72, 0.04), vec3(0.98, 0.9, 0.6), smoothstep(0.0, -0.5, vLocal.y));
          tone = mix(tone, vec3(0.03), smoothstep(0.13, 0.09, abs(x - 0.6)));
          tone *= 0.86 + 0.14 * sin((x + vLocal.y * 1.5) * 34.0);
        } else {
          tone = mix(vec3(0.02, 0.13, 0.72), vec3(0.05, 0.36, 0.95), smoothstep(-0.4, 0.4, vLocal.y));
          float curve = abs(vLocal.y - 0.16 + x * x * 0.25);
          tone = mix(tone, vec3(0.01, 0.012, 0.05), smoothstep(0.16, 0.1, curve) * step(x, 0.45));
          tone = mix(tone, vec3(0.98, 0.75, 0.03), smoothstep(-0.95, -1.1, x));
        }
        float eye = length(vec2(x - 0.66, vLocal.y - 0.1));
        tone = mix(tone, vec3(0.9, 0.85, 0.6), smoothstep(0.12, 0.1, eye));
        tone = mix(tone, vec3(0.005), smoothstep(0.08, 0.065, eye));
        diffuseColor.rgb = tone * (0.9 + 0.16 * noise(vLocal.xy * 24.0));
      `,
    },
  );

  const shell = wet(
    new THREE.MeshPhysicalMaterial({ roughness: 0.5, clearcoat: 0.3 }),
    "shell",
    {
      paint: `
        vec2 plates = vLocal.xz * vec2(3.4, 3.8) + vec2(0.5, 0.0);
        vec2 id = floor(plates);
        float first = 9.0;
        float second = 9.0;
        for (int i = -1; i <= 1; i++) {
          for (int j = -1; j <= 1; j++) {
            vec2 cell = id + vec2(float(i), float(j));
            vec2 shift = vec2(hash(cell), hash(cell + 4.0)) - 0.5;
            float far = length(plates - cell - 0.5 - 0.25 * shift);
            if (far < first) {
              second = first;
              first = far;
            } else {
              second = min(second, far);
            }
          }
        }
        vec3 tone = mix(vec3(0.2, 0.1, 0.03), vec3(0.52, 0.32, 0.1), noise(plates * 4.0));
        diffuseColor.rgb = mix(vec3(0.75, 0.62, 0.34), tone, smoothstep(0.03, 0.13, second - first));
      `,
    },
  );

  const skin = wet(new THREE.MeshStandardMaterial({ roughness: 0.6 }), "skin", {
    paint: `
      float patches = smoothstep(0.4, 0.55, noise(vLocal.xz * 9.0 + vLocal.y * 5.0));
      diffuseColor.rgb = mix(vec3(0.62, 0.58, 0.36), vec3(0.16, 0.2, 0.09), patches);
    `,
  });

  const bubble = wet(
    new THREE.MeshPhysicalMaterial({
      color: "#dffcff",
      roughness: 0,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    }),
    "bubble",
    {
      paint:
        "diffuseColor.a *= 0.35 + 1.6 * pow(1.0 - abs(normalize(vNormal).z), 2.0);",
    },
  );

  return {
    marble,
    sand,
    rock,
    corals,
    brain,
    blades,
    scales,
    shell,
    skin,
    bubble,
  };
}
