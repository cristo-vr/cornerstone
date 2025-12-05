
import React, { useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Edges, ContactShadows, Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { RefreshCw } from 'lucide-react';
import { brandColors } from '../brand';

// Locally extend JSX namespace to include Three.js elements that are missing from the environment types
declare global {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      mesh: any;
      meshStandardMaterial: any;
      meshBasicMaterial: any;
      boxGeometry: any;
      fog: any;
      ambientLight: any;
      spotLight: any;
      pointLight: any;
    }
  }
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      mesh: any;
      meshStandardMaterial: any;
      meshBasicMaterial: any;
      boxGeometry: any;
      fog: any;
      ambientLight: any;
      spotLight: any;
      pointLight: any;
    }
  }
}

// --- Types ---
interface CubeData {
  id: string;
  position: [number, number, number];
  isCornerstone: boolean;
  isRemoving?: boolean;
}

// --- Constants ---
const CORNERSTONE_COLOR = brandColors.accent;
const EDGE_COLOR_DEFAULT = brandColors.white;
const CUBE_SIZE = 0.95; // Visual size
const MAX_CUBES = 50;

// --- Components ---

const CubeBlock = ({ 
  id,
  position, 
  isCornerstone, 
  isRemoving,
  onClick,
  onRemoveComplete
}: { 
  id: string,
  position: [number, number, number], 
  isCornerstone: boolean, 
  isRemoving?: boolean,
  onClick?: () => void,
  onRemoveComplete?: (id: string) => void
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      if (isRemoving) {
        // Crumble animation: scale down and rotate randomly
        const shrinkSpeed = 5 * delta;
        meshRef.current.scale.x = THREE.MathUtils.lerp(meshRef.current.scale.x, 0, shrinkSpeed);
        meshRef.current.scale.y = THREE.MathUtils.lerp(meshRef.current.scale.y, 0, shrinkSpeed);
        meshRef.current.scale.z = THREE.MathUtils.lerp(meshRef.current.scale.z, 0, shrinkSpeed);
        
        // Random rotation while shrinking
        meshRef.current.rotation.x += delta * 5;
        meshRef.current.rotation.z += delta * 5;

        // Trigger removal from state when fully shrunk
        if (meshRef.current.scale.x < 0.05 && onRemoveComplete) {
           onRemoveComplete(id);
        }
      } else {
        // Entrance/Idle animation
        meshRef.current.scale.x = THREE.MathUtils.lerp(meshRef.current.scale.x, 1, 0.15);
        meshRef.current.scale.y = THREE.MathUtils.lerp(meshRef.current.scale.y, 1, 0.15);
        meshRef.current.scale.z = THREE.MathUtils.lerp(meshRef.current.scale.z, 1, 0.15);
      }
    }
  });

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        scale={[0,0,0]} // Initial scale for animation
        onClick={(e) => {
          e.stopPropagation();
          // Prevent clicking if it's already leaving
          if (!isRemoving && onClick) onClick();
        }}
        onPointerOver={() => { document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { document.body.style.cursor = 'auto' }}
      >
        <boxGeometry args={[CUBE_SIZE, CUBE_SIZE, CUBE_SIZE]} />
        {/* Invisible material ensures we can still click the cube, but we only see the edges */}
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        
        {/* The Visual Wireframe */}
        <Edges 
          scale={1} 
          threshold={15} 
          color={isCornerstone ? CORNERSTONE_COLOR : EDGE_COLOR_DEFAULT}
          renderOrder={1}
        />
      </mesh>
    </group>
  );
};

export const InteractiveScene = () => {
  // Initial State: The Cornerstone
  const [cubes, setCubes] = useState<CubeData[]>([
    { id: 'root', position: [0, 0, 0], isCornerstone: true }
  ]);

  const addBlock = () => {
    if (cubes.length >= MAX_CUBES) return;

    setCubes(prev => {
      // 1. Get Set of occupied positions for fast lookup
      const occupied = new Set(prev.map(c => c.position.join(',')));
      
      // 2. Find all possible valid neighbor positions
      const potentialPositions: [number, number, number][] = [];
      const directions = [
        [1, 0, 0], [-1, 0, 0],
        [0, 1, 0], [0, -1, 0],
        [0, 0, 1], [0, 0, -1]
      ];

      prev.forEach(cube => {
        // Don't build off cubes that are currently removing
        if (cube.isRemoving) return;

        directions.forEach(([dx, dy, dz]) => {
          const nx = cube.position[0] + dx;
          const ny = cube.position[1] + dy;
          const nz = cube.position[2] + dz;
          
          // Constraint: y >= 0 (Build upwards/on ground)
          if (ny >= 0 && !occupied.has(`${nx},${ny},${nz}`)) {
            potentialPositions.push([nx, ny, nz]);
          }
        });
      });

      if (potentialPositions.length === 0) return prev;

      // 3. Pick a random valid position
      const newPos = potentialPositions[Math.floor(Math.random() * potentialPositions.length)];
      
      return [
        ...prev,
        {
          id: `block-${Date.now()}-${Math.random()}`,
          position: newPos,
          isCornerstone: false
        }
      ];
    });
  };

  const resetStructure = () => {
    // Mark all non-cornerstone cubes as removing
    setCubes(prev => prev.map(c => 
      c.isCornerstone ? c : { ...c, isRemoving: true }
    ));
  };

  const handleRemoveComplete = (id: string) => {
    setCubes(prev => prev.filter(c => c.id !== id));
  };

  return (
    <div className="w-full h-full relative group">
        
      {/* 3D Scene */}
      <Canvas shadows camera={{ position: [5, 4, 5], fov: 35 }}>
        <fog attach="fog" args={[brandColors.background, 10, 25]} />
        
        {/* Environment & Lighting - Dramatic Studio Settings */}
        <ambientLight intensity={0.2} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={5} />
        <pointLight position={[-10, -10, -10]} intensity={1} />
        
        {/* Floating Animation for the whole structure */}
        <Float 
          speed={2} 
          rotationIntensity={0.2} 
          floatIntensity={0.5} 
          floatingRange={[-0.2, 0.2]}
        >
           <group position={[0, -1, 0]}>
              {cubes.map((cube) => (
                <CubeBlock 
                  key={cube.id} 
                  id={cube.id}
                  position={cube.position} 
                  isCornerstone={cube.isCornerstone} 
                  isRemoving={cube.isRemoving}
                  onClick={addBlock}
                  onRemoveComplete={handleRemoveComplete}
                />
              ))}
           </group>
        </Float>

        {/* Shadows for depth perception */}
        <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={20} blur={2} far={4.5} />
        
        {/* Controls */}
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} minPolarAngle={0} maxPolarAngle={Math.PI / 2} />
      </Canvas>

      {/* Interactive Hints & Controls */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span className="text-orange text-xs font-mono tracking-widest uppercase bg-background/80 px-3 py-1 border border-orange/30 rounded backdrop-blur-md">
            Click Structure to Scale
        </span>
      </div>

      {/* Reset Button */}
      {cubes.length > 1 && (
        <button 
          onClick={resetStructure}
          className="absolute top-4 right-4 text-mist/60 hover:text-orange transition-colors flex items-center gap-2 bg-background/50 backdrop-blur-sm px-3 py-2 rounded-md border border-steel/50 hover:border-orange/50"
        >
          <RefreshCw className="w-4 h-4" />
          <span className="text-xs font-mono uppercase tracking-widest">Reset</span>
        </button>
      )}
      
    </div>
  );
};
