'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Home } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GlassCard } from '@/components/ui/glass-card'
import { LazyScene3D } from '@/components/three/lazy-scene'

export default function NotFound() {
  return (
    <>
      <LazyScene3D />
      
      <div className="relative z-10 flex min-h-screen items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <GlassCard glow className="max-w-md text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="mb-6 text-8xl font-bold gold-gradient-text"
            >
              404
            </motion.div>
            
            <h1 className="mb-4 text-2xl font-bold">Page Not Found</h1>
            
            <p className="mb-8 text-muted-foreground">
              The page you&apos;re looking for doesn&apos;t exist or has been moved.
            </p>
            
            <Link href="/">
              <Button className="gold-gradient text-primary-foreground">
                <Home className="mr-2 h-4 w-4" />
                Back to Dashboard
              </Button>
            </Link>
          </GlassCard>
        </motion.div>
      </div>
    </>
  )
}
