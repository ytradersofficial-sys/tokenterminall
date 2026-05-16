'use client'

import { motion } from 'framer-motion'
import { Header } from '@/components/layout/header'
import { SkeletonCard, SkeletonChart } from '@/components/ui/skeleton-card'

export default function TokenLoading() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="mx-auto max-w-7xl px-4 pb-20 pt-32">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-8"
        >
          {/* Header Skeleton */}
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 animate-pulse rounded-full bg-muted" />
            <div>
              <div className="h-8 w-48 animate-pulse rounded bg-muted" />
              <div className="mt-2 h-4 w-24 animate-pulse rounded bg-muted" />
            </div>
          </div>
          
          {/* Stats Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {Array.from({ length: 5 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
          
          {/* Chart */}
          <SkeletonChart />
          
          {/* Additional Stats */}
          <div className="grid gap-6 lg:grid-cols-2">
            <SkeletonCard className="h-64" />
            <SkeletonCard className="h-64" />
          </div>
        </motion.div>
      </main>
    </div>
  )
}
