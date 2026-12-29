import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls, Center } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Group } from "three";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";

interface STLModelProps {
  url: string;
  rotationX?: number;
  rotationY?: number;
  rotationZ?: number;
  color?: string;
}

function STLModel({
  url,
  rotationX = 0,
  rotationY = 0,
  rotationZ = 0,
  color = "#a9a9a9ff",
}: STLModelProps) {
  const geometry = useLoader(STLLoader, url);

  return (
    <Center>
      <mesh
        geometry={geometry}
        rotation={[rotationX, rotationY, rotationZ]}
        scale={1.5}
      >
        <meshStandardMaterial
          color={color}
          roughness={0.35}
          metalness={0.0}
          envMapIntensity={0.3}
        />
      </mesh>
    </Center>
  );
}

// OrbitControls moves the camera rather than the model, so the lights have to
// turn with the camera to stay still from the viewer's point of view.
function CameraLights() {
  const group = useRef<Group>(null);

  useFrame(({ camera }) => {
    group.current?.quaternion.copy(camera.quaternion);
  });

  return (
    <group ref={group}>
      {/* Main key light - shines from above and to the right of the camera */}
      <directionalLight position={[4, 5, 10]} intensity={1.6} />

      {/* Fill light - weaker, from the left, so left and right faces differ in shade */}
      <directionalLight position={[-6, 0, 8]} intensity={0.5} />

      {/* Rim/back light - adds definition and separates objects from background */}
      <directionalLight position={[-5, 5, -8]} intensity={0.5} />

      {/* Subtle top light for additional depth */}
      <pointLight position={[0, 10, 0]} intensity={0.3} distance={15} />
    </group>
  );
}

export interface Props {
  modelPath: string;
  height?: string;
  cameraDistance?: number;
  cameraHeight?: number;
  autoRotate?: boolean;
  backgroundColor?: string;
  rotationX?: number;
  rotationY?: number;
  rotationZ?: number;
  className?: string;
  color?: string;
  aspectRatio?: string;
}

export default function STLViewer({
  modelPath,
  aspectRatio = "1 / 1",
  cameraDistance = 2,
  cameraHeight = 45,
  autoRotate = true,
  backgroundColor = "rgba(0,0,0,0)",
  rotationX = 0,
  rotationY = 0,
  rotationZ = 0,
  className,
  color = "#a9a9a9ff",
}: Props) {
  return (
    <div
      className={className}
      style={{
        width: "100%",
        aspectRatio: aspectRatio,
        margin: "2rem auto",
        borderRadius: "8px",
        overflow: "hidden",
      }}
    >
      <Canvas
        camera={{ position: [20, cameraHeight, cameraDistance], fov: 50 }}
        style={{ background: backgroundColor }}
      >
        {/* Ambient light for overall scene brightness */}
        <ambientLight intensity={0.4} />

        <CameraLights />

        <Suspense fallback={null}>
          <STLModel
            url={modelPath}
            rotationX={rotationX}
            rotationY={rotationY}
            rotationZ={rotationZ}
            color={color}
          />
        </Suspense>

        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          autoRotate={autoRotate}
          autoRotateSpeed={2.0}
          enablePan={false}
          enableZoom={false}
        />
      </Canvas>
    </div>
  );
}
