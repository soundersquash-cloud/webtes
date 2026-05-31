import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

const vertexShader = `
uniform float uScrollSpeed;
uniform float uCurveStrength;
uniform float uCurveFrequency;
varying vec2 vUv;

void main() {
  vec3 pos = position;
  vec3 worldPosition = (modelMatrix * vec4(position, 1.0)).xyz;
  float yDisplacement = uCurveStrength * cos(worldPosition.x * uCurveFrequency);
  pos.y -= yDisplacement;
  pos.y -= uCurveStrength;
  pos.y += sin(uv.x * 3.14159265359) * uScrollSpeed;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  vUv = uv;
}
`;

const fragmentShader = `
precision highp float;
uniform sampler2D uTexture;
varying vec2 vUv;

void main() {
  vec4 color = texture2D(uTexture, vUv);
  gl_FragColor = color;
}
`;

interface ImageMeshProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

function ImageMesh({ scrollProgressRef }: ImageMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useTexture('/immersive-reveal.jpg');
  const { viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      uScrollSpeed: { value: 0 },
      uCurveStrength: { value: 1.2 },
      uCurveFrequency: { value: 0.4 },
      uTexture: { value: texture },
    }),
    [texture]
  );

  useFrame(() => {
    const progress = scrollProgressRef.current;
    let speed = 0;
    if (progress < 0.5) {
      speed = -((0.5 - progress) / 0.5) * 0.8;
    } else {
      speed = ((progress - 0.5) / 0.5) * 0.8;
    }
    uniforms.uScrollSpeed.value = speed;
  });

  const imgAspect = 16 / 9;
  const vpAspect = viewport.width / viewport.height;
  let scaleX = viewport.width;
  let scaleY = viewport.height;
  if (vpAspect > imgAspect) {
    scaleY = viewport.width / imgAspect;
  } else {
    scaleX = viewport.height * imgAspect;
  }

  return (
    <mesh ref={meshRef} scale={[scaleX, scaleY, 1]}>
      <planeGeometry args={[1, 1, 64, 64]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

interface UnscrollImageRevealProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

export default function UnscrollImageReveal({ scrollProgressRef }: UnscrollImageRevealProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: false }}
      camera={{ position: [0, 0, 1], fov: 75 }}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
    >
      <ImageMesh scrollProgressRef={scrollProgressRef} />
    </Canvas>
  );
}
