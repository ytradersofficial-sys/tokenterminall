'use client'

import { Suspense, useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Environment, PerspectiveCamera, useTexture } from '@react-three/drei'
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import * as THREE from 'three'

// Particle system for the background
function Particles({ count = 500 }) {
  const mesh = useRef<THREE.Points>(null)
  
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    
    const goldColor = new THREE.Color('#FFD700')
    const darkGoldColor = new THREE.Color('#B8860B')
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 50
      positions[i * 3 + 1] = (Math.random() - 0.5) * 50
      positions[i * 3 + 2] = (Math.random() - 0.5) * 50
      
      const color = Math.random() > 0.5 ? goldColor : darkGoldColor
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b
      
      sizes[i] = Math.random() * 2 + 0.5
    }
    
    return { positions, colors, sizes }
  }, [count])
  
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.02
      mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.1
    }
  })
  
  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particles.positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[particles.colors, 3]}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[particles.sizes, 1]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

// Glowing crypto sphere
interface CryptoSphereProps {
  position: [number, number, number]
  color: string
  symbol: string
  size?: number
  floatIntensity?: number
}

function CryptoSphere({ position, color, size = 1, floatIntensity = 1 }: CryptoSphereProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const glowRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2
    }
    if (glowRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05
      glowRef.current.scale.setScalar(scale * 1.2)
    }
  })
  
  return (
    <Float
      speed={2}
      rotationIntensity={0.5}
      floatIntensity={floatIntensity}
      position={position}
    >
      <group>
        {/* Glow effect */}
        <mesh ref={glowRef} scale={1.2}>
          <sphereGeometry args={[size, 32, 32]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.15}
            side={THREE.BackSide}
          />
        </mesh>
        
        {/* Main sphere */}
        <mesh ref={meshRef}>
          <sphereGeometry args={[size, 64, 64]} />
          <meshStandardMaterial
            color={color}
            metalness={0.9}
            roughness={0.1}
            emissive={color}
            emissiveIntensity={0.2}
          />
        </mesh>
        
        {/* Inner glow */}
        <mesh scale={0.95}>
          <sphereGeometry args={[size, 32, 32]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.3}
          />
        </mesh>
      </group>
    </Float>
  )
}

// Wireframe torus for decoration
function WireframeTorus({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })
  
  return (
    <mesh ref={meshRef} position={position}>
      <torusGeometry args={[2, 0.02, 16, 100]} />
      <meshBasicMaterial color="#FFD700" transparent opacity={0.3} />
    </mesh>
  )
}

// Camera controller with scroll effect
function CameraController() {
  const { camera } = useThree()
  
  useFrame((state) => {
    // Subtle camera movement based on time
    camera.position.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.5
    camera.position.y = Math.cos(state.clock.elapsedTime * 0.1) * 0.3 + 2
    camera.lookAt(0, 0, 0)
  })
  
  return null
}

// Grid floor
function GridFloor() {
  return (
    <gridHelper
      args={[50, 50, '#FFD700', '#1a1a1a']}
      position={[0, -5, 0]}
      rotation={[0, 0, 0]}
    />
  )
}

// Main 3D scene content
function SceneContent() {
  return (
    <>
      <CameraController />
      <PerspectiveCamera makeDefault position={[0, 2, 10]} fov={60} />
      
      {/* Lighting */}
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#FFD700" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#B8860B" />
      <spotLight
        position={[0, 10, 0]}
        angle={0.3}
        penumbra={1}
        intensity={1}
        color="#FFD700"
      />
      
      {/* Particles */}
      <Particles count={800} />
      
      {/* Crypto spheres */}
      <CryptoSphere
        position={[-3, 1, -2]}
        color="#F7931A"
        symbol="BTC"
        size={1.2}
        floatIntensity={1.5}
      />
      <CryptoSphere
        position={[3, 0, -1]}
        color="#627EEA"
        symbol="ETH"
        size={1}
        floatIntensity={1.2}
      />
      <CryptoSphere
        position={[0, -1, 2]}
        color="#FFD700"
        symbol="BNB"
        size={0.8}
        floatIntensity={1}
      />
      <CryptoSphere
        position={[-2, 2, 1]}
        color="#26A17B"
        symbol="USDT"
        size={0.6}
        floatIntensity={0.8}
      />
      <CryptoSphere
        position={[2.5, 2.5, -3]}
        color="#E84142"
        symbol="AVAX"
        size={0.5}
        floatIntensity={1.3}
      />
      
      {/* Decorative elements */}
      <WireframeTorus position={[0, 0, -5]} />
      
      {/* Grid floor */}
      <GridFloor />
      
      {/* Post-processing effects */}
      <EffectComposer>
        <Bloom
          intensity={0.5}
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
        />
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={new THREE.Vector2(0.0005, 0.0005)}
        />
      </EffectComposer>
    </>
  )
}

// Loading fallback
function Loader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
    </div>
  )
}

export function Scene3D() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  )
}

export default Scene3D
