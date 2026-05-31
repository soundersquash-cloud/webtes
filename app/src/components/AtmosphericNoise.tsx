import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
varying vec2 v_uv;
void main() {
  v_uv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
uniform float u_time;
uniform vec2 u_resolution;
uniform float u_scrollOffset;
uniform float u_amplitude;
uniform float u_lineCount;
uniform float u_speed;
uniform vec3 u_color;

varying vec2 v_uv;

vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec2 mod289(vec2 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec3 permute(vec3 x) {
  return mod289(((x*34.0)+1.0)*x);
}

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m;
  m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float smoothLine(float y, float center, float thickness) {
  float d = abs(y - center);
  return 1.0 - smoothstep(0.0, thickness, d);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  float t = u_time * u_speed;

  vec2 uvScroll = uv;
  uvScroll.y += u_scrollOffset;

  float noise1 = snoise(vec2(uvScroll.x * 3.0, uvScroll.y * 2.0 - t * 0.5));
  float noise2 = snoise(vec2(uvScroll.x * 6.0 + 1.3, uvScroll.y * 5.0 - t * 0.8 + 2.7));
  float noise3 = snoise(vec2(uvScroll.x * 12.0 + 4.1, uvScroll.y * 8.0 - t * 1.2 + 7.1));

  float combinedNoise = noise1 * 0.5 + noise2 * 0.3 + noise3 * 0.2;

  float wave = sin(uv.x * 6.0 + t) * 0.5 + sin(uv.x * 12.0 - t * 1.5) * 0.25;
  float displacement = wave * u_amplitude + combinedNoise * 0.3;

  float adjustedY = uv.y + displacement;
  float lineIndex = adjustedY * u_lineCount;
  float linePos = fract(lineIndex);
  float lineId = floor(lineIndex);

  float centerPull = combinedNoise * 0.15;
  float pulledLinePos = fract(linePos - centerPull + 0.5);

  float line = smoothLine(pulledLinePos, 0.5, 0.15);

  float thickness = 0.05 + 0.1 * (sin(lineId * 0.5 + t * 0.3) * 0.5 + 0.5);
  float intensity = 0.7 + 0.3 * sin(lineId * 0.8 - t * 0.7);

  line *= thickness * intensity;

  float detailLine = smoothLine(pulledLinePos, 0.5, 0.05) * 0.3 * (sin(lineId * 2.3 + t) * 0.5 + 0.5);
  line += detailLine;

  float fadeOut = (1.0 - uv.y) * uv.y * 4.0;
  line *= clamp(fadeOut, 0.0, 1.0);

  float colorDrift = snoise(vec2(lineId * 0.1, t * 0.1));
  vec3 finalColor = mix(vec3(0.05), u_color * 0.8, colorDrift * 0.5 + 0.5);

  gl_FragColor = vec4(finalColor, line);
}
`;

function NoisePlane() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      u_time: { value: 0 },
      u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      u_scrollOffset: { value: 0 },
      u_amplitude: { value: 0.4 },
      u_lineCount: { value: 120.0 },
      u_speed: { value: 0.15 },
      u_color: { value: new THREE.Color(1.0, 0.65, 0.15) },
    }),
    []
  );

  useFrame((state) => {
    uniforms.u_time.value = state.clock.getElapsedTime();
  });

  return (
    <mesh ref={meshRef} scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  );
}

export default function AtmosphericNoise() {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
      <Canvas
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: false }}
        camera={{ position: [0, 0, 1], fov: 75 }}
        style={{ width: '100%', height: '100%' }}
      >
        <NoisePlane />
      </Canvas>
    </div>
  );
}
