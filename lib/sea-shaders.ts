export const seaCommon = /* glsl */ `
uniform sampler2D uTops;
uniform float uCount;
uniform float uWidth;
uniform float uHeight;
uniform float uTime;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float clouds(vec2 p) {
  float sum = 0.0;
  float power = 0.5;
  for (int i = 0; i < 4; i++) {
    sum += noise(p) * power;
    p = mat2(1.6, 1.2, -1.2, 1.6) * p;
    power *= 0.5;
  }
  return sum;
}

vec2 topAt(float x) {
  float place = clamp((x + uWidth * 0.5) / 8.0, 0.0, uCount - 1.01);
  int index = int(floor(place));
  vec2 a = texelFetch(uTops, ivec2(index, 0), 0).rg;
  vec2 b = texelFetch(uTops, ivec2(index + 1, 0), 0).rg;
  return mix(a, b, fract(place));
}

float ripple(vec2 p) {
  return sin(p.x * 0.031 + p.y * 0.017 + uTime * 1.7) * 1.6
    + sin(p.x * -0.019 + p.y * 0.043 + uTime * 2.1) * 1.3
    + (noise(p * 0.045 + uTime * 0.5) - 0.5) * 5.0;
}

float surfaceAt(vec2 p) {
  return uHeight * 0.5 - topAt(p.x).x + ripple(p) * 0.7;
}

float caustics(vec2 p, float time) {
  float sum = 0.0;
  for (int i = 0; i < 3; i++) {
    float turn = float(i) * 2.1;
    vec2 q = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p * (1.0 + float(i) * 0.35);
    q += vec2(sin(q.y * 1.4 + time * 0.9), cos(q.x * 1.2 - time * 0.8)) * 0.75;
    q += vec2(sin(q.y * 2.3 - time * 1.1), cos(q.x * 2.7 + time * 0.7)) * 0.32;
    float line = 1.0 - abs(sin(q.x + sin(q.y * 1.1)));
    sum += pow(line, 7.0);
  }
  return sum * 0.75;
}

vec3 waterColor(float down) {
  float depth = clamp(down / (uHeight * 0.5), 0.0, 1.0);
  return mix(vec3(0.012, 0.19, 0.235), vec3(0.002, 0.028, 0.07), pow(depth, 0.65));
}
`;

export const underwater = /* glsl */ `
  float seaDown = surfaceAt(vSea.xz) - vSea.y;
  float seaWet = smoothstep(-1.5, 1.5, seaDown);
  if (seaWet > 0.0) {
    float down = max(seaDown, 0.0);
    float away = 90.0 - vSea.z;
    float light = caustics(vSea.xz * 0.016 + vSea.y * 0.008, uTime);
    vec3 wetColor = gl_FragColor.rgb
      * (0.46 + light * exp(-down * 0.0022) * (0.3 + 1.6 * max(normal.y, 0.0)));
    wetColor *= exp(-(down * 0.65 + away * 0.8) * vec3(0.0062, 0.0016, 0.0013));
    wetColor = mix(wetColor, waterColor(down), 1.0 - exp(-away * 0.0021));
    gl_FragColor.rgb = mix(gl_FragColor.rgb, wetColor, seaWet);
  }
  gl_FragColor *= smoothstep(-750.0, -260.0, vSea.z);
`;

export const frontVertex = /* glsl */ `
${seaCommon}
varying vec3 vSea;
varying float vTop;
void main() {
  vec3 p = position;
  float top = surfaceAt(vec2(p.x, p.z));
  p.y = mix(-uHeight * 0.75, top, uv.y);
  vTop = top;
  vSea = p;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`;

export const frontFragment = /* glsl */ `
${seaCommon}
uniform sampler2D uScene;
uniform vec2 uPixels;
varying vec3 vSea;
varying float vTop;

vec3 look(vec2 at, float down) {
  vec4 seen = texture2D(uScene, clamp(at, 0.001, 0.999));
  return seen.rgb + waterColor(down) * (1.0 - seen.a);
}

void main() {
  float down = vTop - vSea.y;
  vec2 at = gl_FragCoord.xy / uPixels;
  vec2 flow = vSea.xy * 0.011;
  vec2 bend = vec2(
    noise(flow + vec2(uTime * 0.35, -uTime * 0.2)) - 0.5,
    noise(flow * 1.3 + vec2(-uTime * 0.25, uTime * 0.3) + 7.0) - 0.5
  );
  float near = exp(-down * 0.018);
  at += bend * (0.0045 + near * 0.012);

  vec3 color = look(at, down);

  vec2 mirror = at + vec2(bend.x * 0.02, -down * 1.5 / uHeight);
  color = mix(color, look(mirror, down + 60.0) * 1.15, near * 0.26);

  float beam = vSea.x + vSea.y * 0.42;
  float rays = noise(vec2(beam * 0.011 + uTime * 0.09, uTime * 0.13))
    * noise(vec2(beam * 0.027 - uTime * 0.14, 4.0 + uTime * 0.1));
  rays = smoothstep(0.14, 0.7, rays);
  color += vec3(0.16, 0.62, 0.56) * rays * exp(-down * 0.0046) * 0.26;

  float dust = 0.0;
  for (int i = 0; i < 2; i++) {
    float grid = 46.0 + float(i) * 31.0;
    vec2 cell = vSea.xy / grid + vec2(uTime * 0.05, uTime * (0.03 + float(i) * 0.02)) + bend * 0.6;
    vec2 id = floor(cell);
    vec2 spot = fract(cell) - 0.2 - 0.6 * vec2(hash(id), hash(id + 9.1));
    dust += smoothstep(0.045, 0.0, length(spot)) * step(0.62, hash(id + 3.7));
  }
  color += vec3(0.35, 0.6, 0.58) * dust * 0.35;

  color = mix(color, waterColor(down), 0.07);

  float edge = exp(-down * 0.55);
  float rim = smoothstep(16.0, 5.0, down) * smoothstep(1.0, 6.0, down);
  color = mix(color, vec3(0.01, 0.12, 0.15), rim * 0.4);
  color += vec3(0.55, 0.95, 0.92) * edge * 0.9;

  float speed = abs(topAt(vSea.x).y);
  float foam = smoothstep(260.0, 900.0, speed) * exp(-down * 0.035);
  foam *= smoothstep(0.38, 0.72, clouds(vSea.xy * 0.06 + vec2(0.0, uTime * 1.5)));
  color = mix(color, vec3(0.86, 0.97, 0.97), foam * 0.85);

  gl_FragColor = vec4(color, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export const topVertex = /* glsl */ `
${seaCommon}
varying vec3 vSea;
varying float vDepth;
void main() {
  vec3 p = position;
  p.y = surfaceAt(vec2(p.x, p.z));
  vSea = p;
  vec4 seen = viewMatrix * vec4(p, 1.0);
  vDepth = -seen.z;
  gl_Position = projectionMatrix * seen;
}
`;

export const topFragment = /* glsl */ `
${seaCommon}
uniform sampler2D uScene;
uniform sampler2D uDepth;
uniform vec2 uPixels;
uniform vec2 uRange;
varying vec3 vSea;
varying float vDepth;

void main() {
  vec2 at = gl_FragCoord.xy / uPixels;
  float stored = texture2D(uDepth, at).r * 2.0 - 1.0;
  float sceneDepth = 2.0 * uRange.x * uRange.y
    / (uRange.y + uRange.x - stored * (uRange.y - uRange.x));
  if (sceneDepth < vDepth - 1.0) discard;

  vec2 p = vSea.xz;
  float here = surfaceAt(p);
  vec3 normal = normalize(vec3(
    here - surfaceAt(p + vec2(3.0, 0.0)),
    3.0,
    here - surfaceAt(p + vec2(0.0, 3.0))
  ));
  float calm = smoothstep(-700.0, 60.0, vSea.z);
  normal.xz *= mix(0.3, 1.0, calm);
  normal.xz += (vec2(
    noise(p * vec2(0.05, 0.03) + uTime * 0.8),
    noise(p * vec2(0.05, 0.03) + 5.0 - uTime * 0.7)
  ) - 0.5) * 0.22 * calm;
  normal = normalize(normal);

  vec3 toEye = normalize(cameraPosition - vSea);
  float fresnel = 0.03 + 0.97 * pow(1.0 - max(dot(normal, toEye), 0.0), 5.0);
  vec3 mirrored = reflect(-toEye, normal);
  vec3 sky = mix(vec3(0.05, 0.1, 0.22), vec3(0.008, 0.02, 0.08), smoothstep(0.0, 0.55, mirrored.y));
  sky += vec3(0.7, 0.42, 0.3) * pow(max(dot(mirrored, normalize(vec3(-0.35, 0.12, -1.0))), 0.0), 24.0) * 0.5;

  vec4 seen = texture2D(uScene, clamp(at + normal.xz * vec2(0.03, -0.035), 0.001, 0.999));
  vec3 below = seen.rgb + vec3(0.02, 0.26, 0.3) * (1.0 - seen.a);
  below = mix(below, vec3(0.02, 0.26, 0.3), 0.6);

  vec3 color = mix(below, sky, clamp(fresnel * 1.3, 0.0, 1.0));
  vec3 halfway = normalize(toEye + normalize(vec3(-0.3, 0.75, 0.5)));
  color += vec3(1.0, 0.93, 0.8) * pow(max(dot(normal, halfway), 0.0), 240.0) * 1.6;

  float speed = abs(topAt(vSea.x).y);
  float foam = smoothstep(420.0, 1100.0, speed) * smoothstep(0.42, 0.7, clouds(p * 0.05));
  color = mix(color, vec3(0.86, 0.97, 0.97), foam * 0.8);

  float far = smoothstep(-750.0, -200.0, vSea.z);
  gl_FragColor = vec4(color * far, far);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export const copyVertex = /* glsl */ `
varying vec2 vAt;
void main() {
  vAt = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

export const copyFragment = /* glsl */ `
uniform sampler2D uScene;
varying vec2 vAt;
void main() {
  gl_FragColor = texture2D(uScene, vAt);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;
