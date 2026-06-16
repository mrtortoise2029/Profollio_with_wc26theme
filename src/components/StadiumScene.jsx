import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Float,
  PerspectiveCamera,
  Points,
  PointMaterial,
  RoundedBox,
  Sparkles,
  Trail,
} from "@react-three/drei";
import {
  Bloom,
  DepthOfField,
  EffectComposer,
  Glitch,
  Noise,
} from "@react-three/postprocessing";
import { useEffect, useRef } from "react";
import * as THREE from "three";

const sectionTargets = {
  home: { position: [0, 4, 16], lookAt: [0, 1, 0] },
  match: { position: [0, 3.7, 9], lookAt: [0, 0.8, -8] },
  about: { position: [-6, 4, 12], lookAt: [-7, 1.8, 3] },
  museum: { position: [8, 4, 7], lookAt: [8, 1.7, -1] },
  skills: { position: [-7, 3, 4], lookAt: [-1, 1, -9] },
  cv: { position: [6, 3.5, 6], lookAt: [1.5, 1.5, -10] },
  contact: { position: [0, 4, 13], lookAt: [0, 1, -12] },
};

const particlePositions = new Float32Array(4500);
for (let index = 0; index < particlePositions.length; index += 3) {
  particlePositions[index] = (Math.random() - 0.5) * 40;
  particlePositions[index + 1] = Math.random() * 14;
  particlePositions[index + 2] = (Math.random() - 0.5) * 40;
}

function CameraRig({ activeSection, entered }) {
  const { pointer } = useThree();
  const cameraRef = useRef(null);
  const lookTarget = useRef(new THREE.Vector3(0, 1, 0));
  const desiredPosition = useRef(new THREE.Vector3(0, 4, 16));

  useFrame((_, delta) => {
    if (!cameraRef.current) {
      return;
    }

    const target = sectionTargets[activeSection] || sectionTargets.home;
    desiredPosition.current.set(
      target.position[0] + pointer.x * 1.2,
      target.position[1] + pointer.y * 0.8,
      entered ? target.position[2] : 24,
    );
    lookTarget.current.set(...target.lookAt);
    cameraRef.current.position.lerp(
      desiredPosition.current,
      1 - Math.exp(-delta * 1.2),
    );
    cameraRef.current.lookAt(lookTarget.current);
  });

  return <PerspectiveCamera ref={cameraRef} makeDefault position={[0, 6, 24]} fov={40} />;
}

function Floodlights({ entered }) {
  const groupRef = useRef(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) {
      return;
    }

    groupRef.current.children.forEach((light, index) => {
      light.intensity = entered
        ? 2.2 + Math.sin(clock.elapsedTime * 1.4 + index) * 0.18
        : Math.max(0.12, (clock.elapsedTime - index * 0.35) * 0.9);
    });
  });

  return (
    <group ref={groupRef}>
      {[-10, -5, 0, 5, 10].map((x) => (
        <spotLight
          key={`north-${x}`}
          position={[x, 10, 9]}
          angle={0.45}
          penumbra={0.5}
          intensity={0.1}
          color="#f4fbff"
          castShadow
        />
      ))}
      {[-10, -5, 0, 5, 10].map((x) => (
        <spotLight
          key={`south-${x}`}
          position={[x, 10, -12]}
          angle={0.55}
          penumbra={0.7}
          intensity={0.1}
          color="#90d7ff"
          castShadow
        />
      ))}
    </group>
  );
}

function SkyDome() {
  return (
    <mesh scale={42}>
      <sphereGeometry args={[1, 48, 48]} />
      <meshBasicMaterial
        color="#0c1a26"
        side={THREE.BackSide}
        fog={false}
      />
    </mesh>
  );
}

function Pitch() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, -0.01, -4]}>
        <planeGeometry args={[28, 34]} />
        <meshStandardMaterial color="#145737" roughness={0.88} metalness={0.08} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -4]}>
        <ringGeometry args={[2.8, 3, 64]} />
        <meshBasicMaterial color="#cfe7da" transparent opacity={0.45} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -4]}>
        <planeGeometry args={[0.08, 33]} />
        <meshBasicMaterial color="#dffbea" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -12]}>
        <boxGeometry args={[7, 0.05, 3]} />
        <meshBasicMaterial color="#dffbea" transparent opacity={0.25} />
      </mesh>
    </group>
  );
}

function StadiumBowl() {
  return (
    <group>
      <mesh position={[0, 3.2, -4]} castShadow receiveShadow>
        <cylinderGeometry args={[22, 18, 4.4, 72, 1, true]} />
        <meshStandardMaterial color="#d9e2ea" metalness={0.26} roughness={0.78} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 6.35, -4]} castShadow receiveShadow>
        <cylinderGeometry args={[26.5, 23.3, 3.8, 72, 1, true]} />
        <meshStandardMaterial color="#c8d3de" metalness={0.24} roughness={0.72} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 8.9, -4]} rotation={[0.12, 0, 0]} castShadow>
        <torusGeometry args={[24.7, 1.05, 24, 96]} />
        <meshStandardMaterial color="#f4f8fb" metalness={0.58} roughness={0.24} emissive="#8db6d0" emissiveIntensity={0.18} />
      </mesh>
      <mesh position={[0, 7.85, -4]} castShadow>
        <torusGeometry args={[19.6, 0.22, 18, 88]} />
        <meshStandardMaterial color="#8ecfff" emissive="#8ecfff" emissiveIntensity={0.6} metalness={0.65} roughness={0.18} />
      </mesh>
    </group>
  );
}

function BernabeuFacade() {
  return (
    <group>
      <RoundedBox args={[10, 5, 9]} radius={0.32} position={[-9, 1.9, 4]} castShadow>
        <meshStandardMaterial color="#182531" metalness={0.75} roughness={0.2} emissive="#3f90c0" emissiveIntensity={0.14} />
      </RoundedBox>
      <RoundedBox args={[11.5, 5.2, 10.5]} radius={0.34} position={[9.3, 2.1, -0.4]} castShadow>
        <meshStandardMaterial color="#171720" metalness={0.82} roughness={0.16} emissive="#7d6333" emissiveIntensity={0.16} />
      </RoundedBox>
      <RoundedBox args={[8.8, 4.2, 6.4]} radius={0.24} position={[0, 2.2, 12]} castShadow>
        <meshStandardMaterial color="#0b1118" metalness={0.52} roughness={0.36} emissive="#5d87a3" emissiveIntensity={0.08} />
      </RoundedBox>
    </group>
  );
}

function GoalFrame({ position }) {
  return (
    <group position={position}>
      <mesh position={[-1.6, 0.85, 0]} castShadow>
        <boxGeometry args={[0.08, 1.7, 0.08]} />
        <meshStandardMaterial color="#eefcff" emissive="#a7e8ff" emissiveIntensity={0.45} />
      </mesh>
      <mesh position={[1.6, 0.85, 0]} castShadow>
        <boxGeometry args={[0.08, 1.7, 0.08]} />
        <meshStandardMaterial color="#eefcff" emissive="#a7e8ff" emissiveIntensity={0.45} />
      </mesh>
      <mesh position={[0, 1.65, 0]} castShadow>
        <boxGeometry args={[3.28, 0.08, 0.08]} />
        <meshStandardMaterial color="#eefcff" emissive="#a7e8ff" emissiveIntensity={0.45} />
      </mesh>
      <mesh position={[0, 0.8, -0.95]}>
        <boxGeometry args={[3.2, 1.6, 0.02]} />
        <meshBasicMaterial color="#84dfff" transparent opacity={0.16} />
      </mesh>
    </group>
  );
}

function ZoneBeacon({ position, color }) {
  const groupRef = useRef(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) {
      return;
    }
    groupRef.current.rotation.y += 0.01;
    groupRef.current.position.y = position[1] + Math.sin(clock.elapsedTime * 1.7) * 0.08;
  });

  return (
    <group ref={groupRef} position={position}>
      <mesh>
        <torusGeometry args={[0.65, 0.05, 16, 32]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.1} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.4, 0.6, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.4} />
      </mesh>
      <pointLight color={color} intensity={0.8} distance={4} />
    </group>
  );
}

function StadiumArchitecture() {
  return (
    <group>
      <StadiumBowl />
      <BernabeuFacade />
      <RoundedBox args={[31.5, 2.4, 4.6]} radius={0.28} position={[0, 1.3, 12.2]} castShadow>
        <meshStandardMaterial color="#101821" metalness={0.64} roughness={0.28} emissive="#477ca0" emissiveIntensity={0.12} />
      </RoundedBox>
      <RoundedBox args={[31.5, 2.6, 4.8]} radius={0.28} position={[0, 1.4, -20.2]} castShadow>
        <meshStandardMaterial color="#101821" metalness={0.64} roughness={0.28} emissive="#6f7f8c" emissiveIntensity={0.1} />
      </RoundedBox>
      <RoundedBox args={[4.5, 2.6, 29.5]} radius={0.28} position={[-16.4, 1.4, -4]} castShadow>
        <meshStandardMaterial color="#142231" metalness={0.66} roughness={0.24} />
      </RoundedBox>
      <RoundedBox args={[4.5, 2.6, 29.5]} radius={0.28} position={[16.4, 1.4, -4]} castShadow>
        <meshStandardMaterial color="#142231" metalness={0.66} roughness={0.24} />
      </RoundedBox>
      <RoundedBox args={[12, 1.2, 1.2]} radius={0.15} position={[0, 6.4, 10.6]} castShadow>
        <meshStandardMaterial color="#edf3f8" metalness={0.72} roughness={0.18} emissive="#8ecfff" emissiveIntensity={0.28} />
      </RoundedBox>
      <RoundedBox args={[12, 1.2, 1.2]} radius={0.15} position={[0, 6.4, -18.6]} castShadow>
        <meshStandardMaterial color="#edf3f8" metalness={0.72} roughness={0.18} emissive="#8ecfff" emissiveIntensity={0.24} />
      </RoundedBox>
      {[-12, 12].map((x) => (
        <group key={x} position={[x, 0, -4]}>
          <mesh position={[0, 4.8, 0]} castShadow>
            <cylinderGeometry args={[0.14, 0.18, 9, 12]} />
            <meshStandardMaterial color="#d7e1ea" metalness={0.7} roughness={0.25} />
          </mesh>
          <mesh position={[0, 9.2, 0]} castShadow>
            <boxGeometry args={[0.9, 0.65, 0.9]} />
            <meshStandardMaterial color="#dcefff" emissive="#9ee7ff" emissiveIntensity={0.9} />
          </mesh>
        </group>
      ))}
      <GoalFrame position={[0, 0, -17]} />
      <GoalFrame position={[0, 0, 9.5]} />
      <ZoneBeacon position={[0, 1.15, -10]} color="#74f1ff" />
      <ZoneBeacon position={[-8.5, 1.4, 3]} color="#8cff95" />
      <ZoneBeacon position={[8.5, 1.4, -0.5]} color="#f8d15c" />
    </group>
  );
}

function TunnelBall({ entered }) {
  const ballRef = useRef(null);
  const coreRef = useRef(null);
  const transformRef = useRef(0);

  useEffect(() => {
    let frameId;
    let start = 0;

    const tick = (time) => {
      if (!start) {
        start = time;
      }
      const progress = Math.min((time - start) / 1800, 1);
      transformRef.current = entered ? progress : 0;
      if (entered && progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => {
      transformRef.current = 0;
      window.cancelAnimationFrame(frameId);
    };
  }, [entered]);

  useFrame(({ clock }) => {
    const time = clock.elapsedTime;
    const transform = transformRef.current;
    if (ballRef.current) {
      ballRef.current.position.z = THREE.MathUtils.lerp(12, -4, transform);
      ballRef.current.position.y = 0.4 + Math.sin(time * 4) * 0.06 * (1 - transform);
      ballRef.current.rotation.x += 0.05;
      ballRef.current.rotation.z += 0.03;
      ballRef.current.scale.setScalar(1 - transform * 0.55);
    }
    if (coreRef.current) {
      coreRef.current.scale.setScalar(0.2 + transform * 1.2);
      coreRef.current.material.emissiveIntensity = 0.8 + transform * 2.4;
      coreRef.current.rotation.y += 0.03;
    }
  });

  return (
    <group position={[0, 0.55, 0]}>
      <Trail width={1.5} length={entered ? 6 : 0.5} color="#66e3ff" attenuation={(t) => t * t}>
        <mesh ref={ballRef} castShadow>
          <icosahedronGeometry args={[0.66, 1]} />
          <meshStandardMaterial
            color="#ffffff"
            roughness={0.35}
            metalness={0.2}
            emissive="#4abfff"
            emissiveIntensity={0.25}
          />
        </mesh>
      </Trail>
      <Float speed={2} rotationIntensity={2} floatIntensity={1.1}>
        <mesh ref={coreRef} position={[0, 0.2, -4]} castShadow>
          <dodecahedronGeometry args={[0.75, 0]} />
          <meshStandardMaterial
            color="#7cf7ff"
            emissive="#7cf7ff"
            emissiveIntensity={1.5}
            metalness={0.85}
            roughness={0.12}
          />
        </mesh>
      </Float>
    </group>
  );
}

function StadiumWorld({ activeSection, entered, isLite }) {
  return (
    <>
      <color attach="background" args={["#09131c"]} />
      <fog attach="fog" args={["#0d1b24", 16, 42]} />
      <SkyDome />
      <ambientLight intensity={0.46} color="#d8e4ef" />
      <hemisphereLight intensity={0.48} color="#f7fbff" groundColor="#113226" />
      <directionalLight position={[4, 10, 5]} intensity={1.05} color="#ffffff" castShadow />
      <CameraRig activeSection={activeSection} entered={entered} />
      <Floodlights entered={entered} />
      <Pitch />
      <StadiumArchitecture />
      <TunnelBall entered={entered} />
      <Sparkles count={isLite ? 40 : 120} scale={22} size={4} speed={0.25} color="#c7fbff" />
      <Points positions={particlePositions} stride={3} frustumCulled>
        <PointMaterial transparent color="#9bd4ff" size={0.06} sizeAttenuation depthWrite={false} />
      </Points>
      {!isLite && (
        <EffectComposerLike />
      )}
    </>
  );
}

function EffectComposerLike() {
  return (
    <EffectComposer>
      <Bloom intensity={1.15} luminanceThreshold={0.18} luminanceSmoothing={0.6} />
      <DepthOfField focusDistance={0.012} focalLength={0.018} bokehScale={1.8} />
      <Noise premultiply opacity={0.18} />
      <Glitch delay={[4, 9]} duration={[0.1, 0.25]} strength={[0.02, 0.06]} />
    </EffectComposer>
  );
}

export default function StadiumScene({ activeSection, entered, isLite }) {
  return (
    <Canvas shadows dpr={[1, isLite ? 1.4 : 2]}>
      <StadiumWorld activeSection={activeSection} entered={entered} isLite={isLite} />
    </Canvas>
  );
}
