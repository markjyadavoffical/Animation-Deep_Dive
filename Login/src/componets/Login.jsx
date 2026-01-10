import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { motion } from 'framer-motion'

// ------------------- 3D Animated Background -------------------
function ParticleField() {
  const points = useRef()

  const particleCount = 3500
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount * 3; i += 3) {
      pos[i]     = (Math.random() - 0.5) * 25
      pos[i + 1] = (Math.random() - 0.5) * 25
      pos[i + 2] = (Math.random() - 0.5) * 25
    }
    return pos
  }, [])

  useFrame((state) => {
    if (!points.current) return
    
    const time = state.clock.getElapsedTime()
    const { position } = points.current.geometry.attributes

    for (let i = 0; i < particleCount; i++) {
      const ix = i * 3
      position.array[ix + 1] += Math.sin(time + position.array[ix]) * 0.0015
    }
    
    position.needsUpdate = true
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#00d4ff"
        transparent
        opacity={0.7}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  )
}

function Scene() {
  return (
    <>
      <color attach="background" args={['#0f0f1a']} />
      <fog attach="fog" args={['#0f0f1a', 10, 30]} />
      
      <ParticleField />
      <Stars 
        radius={100} 
        depth={50} 
        count={4000} 
        factor={4} 
        saturation={0} 
        fade 
        speed={0.4}
      />
      
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1.2} color="#7c3aed" />
    </>
  )
}

// ------------------- Login Form -------------------
export default function ModernLogin() {
  return (
    <div className="relative w-full h-screen overflow-hidden font-sans">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
          <Scene />
          {/* <OrbitControls enableZoom={false} enablePan={false} /> */}
        </Canvas>
      </div>

      {/* Login Form - Glassmorphism */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 flex items-center justify-center min-h-screen p-4"
      >
        <div className="
          w-full max-w-md 
          backdrop-blur-xl bg-white/10 
          border border-white/20 
          rounded-2xl shadow-2xl 
          p-10
          text-white
        ">
          <h2 className="text-4xl font-bold text-center mb-2 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Welcome Back
          </h2>
          <p className="text-center text-gray-300 mb-8">
            Log in to continue your journey
          </p>

          <form className="space-y-6">
            <div>
              <input
                type="email"
                placeholder="Email"
                className="
                  w-full px-5 py-4 
                  bg-white/10 border border-white/20 
                  rounded-lg focus:outline-none 
                  focus:border-cyan-400/70
                  transition-all duration-300
                  placeholder:text-gray-400
                  text-white
                "
              />
            </div>

            <div>
              <input
                type="password"
                placeholder="Password"
                className="
                  w-full px-5 py-4 
                  bg-white/10 border border-white/20 
                  rounded-lg focus:outline-none 
                  focus:border-cyan-400/70
                  transition-all duration-300
                  placeholder:text-gray-400
                  text-white
                "
              />
            </div>

            <button
              type="submit"
              className="
                w-full py-4 
                bg-gradient-to-r from-cyan-500 to-purple-600 
                rounded-lg font-bold text-lg
                hover:from-cyan-600 hover:to-purple-700
                transform hover:scale-[1.02]
                transition-all duration-300
                shadow-lg shadow-purple-500/30
              "
            >
              Sign In
            </button>

            <div className="text-center text-sm text-gray-400 mt-6">
              Don't have an account?{' '}
              <a href="#" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                Sign up
              </a>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  )
}