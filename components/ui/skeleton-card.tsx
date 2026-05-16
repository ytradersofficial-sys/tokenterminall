'use client'

import { cn } from '@/lib/utils'

interface SkeletonCardProps {
  className?: string
}

export function SkeletonCard({ className }: SkeletonCardProps) {
  return (
    <div
      className={cn(
        'glass-card animate-pulse rounded-xl p-6',
        className
      )}
    >
      <div className="mb-4 h-4 w-24 rounded bg-muted" />
      <div className="mb-2 h-8 w-32 rounded bg-muted" />
      <div className="h-4 w-20 rounded bg-muted" />
    </div>
  )
}

export function SkeletonTable({ rows = 5 }: { rows?: number }) {
  return (
    <div className="glass-card animate-pulse rounded-xl p-6">
      <div className="mb-6 flex gap-4">
        <div className="h-4 w-20 rounded bg-muted" />
        <div className="h-4 w-20 rounded bg-muted" />
        <div className="h-4 w-20 rounded bg-muted" />
        <div className="h-4 w-20 rounded bg-muted" />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="mb-4 flex items-center gap-4">
          <div className="h-8 w-8 rounded-full bg-muted" />
          <div className="h-4 flex-1 rounded bg-muted" />
          <div className="h-4 w-20 rounded bg-muted" />
          <div className="h-4 w-20 rounded bg-muted" />
          <div className="h-4 w-20 rounded bg-muted" />
        </div>
      ))}
    </div>
  )
}

// Deterministic heights to avoid hydration mismatch
const SKELETON_HEIGHTS = [45, 62, 38, 71, 55, 48, 67, 42, 58, 35, 73, 51, 64, 39, 69, 46, 60, 33, 75, 53]

export function SkeletonChart({ className }: SkeletonCardProps) {
  return (
    <div
      className={cn(
        'glass-card animate-pulse rounded-xl p-6',
        className
      )}
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="h-5 w-32 rounded bg-muted" />
        <div className="flex gap-2">
          <div className="h-8 w-12 rounded bg-muted" />
          <div className="h-8 w-12 rounded bg-muted" />
          <div className="h-8 w-12 rounded bg-muted" />
        </div>
      </div>
      <div className="flex h-64 items-end gap-1">
        {SKELETON_HEIGHTS.map((height, i) => (
          <div
            key={i}
            className="flex-1 rounded-t bg-muted"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
    </div>
  )
}

export default SkeletonCard
