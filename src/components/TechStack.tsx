import * as THREE from "three";
import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import {
  BallCollider,
  Physics,
  RigidBody,
  CylinderCollider,
  RapierRigidBody,
} from "@react-three/rapier";

const imageUrls = [
  "/images/typescript.webp",
  "/images/javascript.webp",
  "/images/react2.webp",
  "/images/node2.webp",
  "/images/express.webp",
  "/images/mongo.webp",
  "/images/mysql.webp",
  "/images/next2.webp",
];

const sphereGeometry = new THREE.SphereGeometry(1, 20, 20);
const tempVec = new THREE.Vector3();
const tempTarget = new THREE.Vector3();

const spheres = [...Array(24)].map((_, i) => ({
  scale: [0.75, 1, 0.85, 1, 0.95][i % 5],
  materialIndex: i % imageUrls.length,
}));

type SphereProps = {
  scale: number;
  r?: typeof THREE.MathUtils.randFloatSpread;
  material: THREE.MeshPhysicalMaterial;
  isActive: boolean;
};

function SphereGeo({
  scale,
  r = THREE.MathUtils.randFloatSpread,
  material,
  isActive,
}: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);
  const initialPos = useMemo<[number, number, number]>(
    () => [r(20), r(20) - 25, r(20) - 10],
    [r]
  );

  useFrame((_state, delta) => {
    if (!isActive || !api.current) return;
    const dt = Math.min(0.1, delta);
    const pos = api.current.translation();
    tempVec.set(pos.x, pos.y, pos.z).normalize();
    tempVec.set(
      tempVec.x * -50 * dt * scale,
      tempVec.y * -150 * dt * scale,
      tempVec.z * -50 * dt * scale
    );
    api.current.applyImpulse(tempVec, true);
  });

  return (
    <RigidBody
      linearDamping={0.75}
      angularDamping={0.15}
      friction={0.2}
      position={initialPos}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <CylinderCollider
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 1.2 * scale]}
        args={[0.15 * scale, 0.275 * scale]}
      />
      <mesh
        scale={scale}
        geometry={sphereGeometry}
        material={material}
        rotation={[0.3, 1, 1]}
      />
    </RigidBody>
  );
}

type PointerProps = {
  isActive: boolean;
};

function Pointer({ isActive }: PointerProps) {
  const ref = useRef<RapierRigidBody>(null);
  const currentVec = useRef(new THREE.Vector3());

  useFrame(({ pointer, viewport }) => {
    if (!isActive || !ref.current) return;
    tempTarget.set(
      (pointer.x * viewport.width) / 2,
      (pointer.y * viewport.height) / 2,
      0
    );
    currentVec.current.lerp(tempTarget, 0.2);
    ref.current.setNextKinematicTranslation(currentVec.current);
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

function TechStackScene({ isActive }: { isActive: boolean }) {
  const textures = useMemo(() => {
    const loader = new THREE.TextureLoader();
    return imageUrls.map((url) => loader.load(url));
  }, []);

  const materials = useMemo(() => {
    return textures.map(
      (texture) =>
        new THREE.MeshPhysicalMaterial({
          map: texture,
          emissive: "#ffffff",
          emissiveMap: texture,
          emissiveIntensity: 0.3,
          metalness: 0.5,
          roughness: 1,
          clearcoat: 0.1,
        })
    );
  }, [textures]);

  useEffect(() => {
    return () => {
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    };
  }, [materials, textures]);

  return (
    <>
      <ambientLight intensity={1} />
      <spotLight
        position={[20, 20, 25]}
        penumbra={1}
        angle={0.2}
        color="white"
      />
      <directionalLight position={[0, 5, -4]} intensity={2} />
      <Physics gravity={[0, 0, 0]} paused={!isActive}>
        <Pointer isActive={isActive} />
        {spheres.map((props, i) => (
          <SphereGeo
            key={i}
            scale={props.scale}
            material={materials[props.materialIndex]}
            isActive={isActive}
          />
        ))}
      </Physics>
      <Environment
        files="/models/char_enviorment.hdr"
        environmentIntensity={0.5}
        environmentRotation={[0, 4, 2]}
      />
    </>
  );
}

const TechStack = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [shouldMount, setShouldMount] = useState(false);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mountObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldMount(true);
          mountObserver.disconnect();
        }
      },
      { rootMargin: "400px 0px" }
    );
    mountObserver.observe(el);

    const activeObserver = new IntersectionObserver(
      ([entry]) => {
        setIsActive(entry.isIntersecting);
      },
      { rootMargin: "100px 0px" }
    );
    activeObserver.observe(el);

    return () => {
      mountObserver.disconnect();
      activeObserver.disconnect();
    };
  }, []);

  return (
    <div className="techstack" ref={sectionRef}>
      <h2> Tech I Use & Learn</h2>

      {shouldMount && (
        <Canvas
          dpr={[1, 1.5]}
          frameloop={isActive ? "always" : "demand"}
          gl={{
            alpha: true,
            stencil: false,
            depth: true,
            antialias: false,
            powerPreference: "high-performance",
          }}
          camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
          onCreated={(state) => (state.gl.toneMappingExposure = 1.5)}
          className="tech-canvas"
        >
          <TechStackScene isActive={isActive} />
        </Canvas>
      )}
    </div>
  );
};

export default TechStack;
