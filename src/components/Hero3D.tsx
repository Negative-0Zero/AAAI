import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { 
  Float, 
  Environment, 
  ContactShadows,
  Html,
  useProgress
} from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center gap-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-gold/30 border-t-gold rounded-full"
        />
        <span className="text-gold text-sm font-medium">
          {Math.round(progress)}%
        </span>
      </div>
    </Html>
  );
}

function ProceduralLotus() {
  const groupRef = useRef<THREE.Group>(null);
  const petalsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.08;
    }
    if (petalsRef.current) {
      petalsRef.current.rotation.y = -state.clock.elapsedTime * 0.05;
    }
  });

  const petals = [];
  const petalCount = 12;
  
  for (let i = 0; i < petalCount; i++) {
    const angle = (i / petalCount) * Math.PI * 2;
    const layer = Math.floor(i / 4);
    const height = 0.5 + layer * 0.8;
    const radius = 1.5 - layer * 0.3;
    const tilt = 0.3 + layer * 0.4;
    
    petals.push(
      <group 
        key={i} 
        rotation={[0, angle, 0]}
      >
        <mesh position={[radius, height * 0.5, 0]} rotation={[0, 0, tilt]}>
          <sphereGeometry args={[0.6, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
          <meshStandardMaterial 
            color={0xd4af37}
            metalness={0.9}
            roughness={0.2}
            emissive={0x332200}
            emissiveIntensity={0.3}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    );
  }

  return (
    <group ref={groupRef}>
      <mesh>
        <octahedronGeometry args={[0.5, 0]} />
        <meshStandardMaterial 
          color={0xffd700}
          metalness={1}
          roughness={0.1}
          emissive={0xffaa00}
          emissiveIntensity={0.5}
        />
      </mesh>
      
      <pointLight 
        color={0xffd700} 
        intensity={2} 
        distance={5}
        position={[0, 0, 0]}
      />
      
      <group ref={petalsRef}>
        {petals}
      </group>
      
      <mesh position={[0, -0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.8, 0.1, 8, 32]} />
        <meshStandardMaterial 
          color={0xb8941f}
          metalness={0.9}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight 
        position={[5, 10, 5]} 
        intensity={1.5}
        castShadow
        shadow-mapSize={1024}
      />
      <pointLight position={[-5, 5, -5]} intensity={0.5} color={0xffd700} />
      <spotLight
        position={[0, 10, 0]}
        angle={Math.PI / 6}
        penumbra={0.5}
        intensity={1}
        castShadow
      />

      <Environment preset="city" />

      <Float
        speed={2}
        rotationIntensity={0.5}
        floatIntensity={2}
        floatingRange={[-0.5, 0.5]}
      >
        <ProceduralLotus />
      </Float>

      <ContactShadows
        position={[0, -3, 0]}
        opacity={0.4}
        scale={10}
        blur={2.5}
        far={4}
      />
    </>
  );
}

interface Hero3DProps {
  className?: string;
}

const Hero3D = ({ className }: Hero3DProps) => {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: "high-performance"
        }}
        dpr={[1, 2]}
      >
        <Suspense fallback={<Loader />}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Hero3D;
