import { Suspense } from 'react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { DashboardClient } from '@/components/dashboard/dashboard-client'
import { LazyScene3D } from '@/components/three/lazy-scene'
import { SkeletonCard, SkeletonTable } from '@/components/ui/skeleton-card'

function DashboardSkeleton() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="mx-auto h-12 w-64 animate-pulse rounded bg-muted" />
        <div className="mx-auto mt-4 h-6 w-96 animate-pulse rounded bg-muted" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
      <SkeletonTable rows={10} />
    </div>
  )
}

export default function HomePage() {
  return (
    <>
      {/* 3D Background */}
      <LazyScene3D />
      
      {/* Main Content */}
      <div className="relative z-10 min-h-screen">
        <Header />
        
        <main className="mx-auto max-w-7xl px-4 pb-20 pt-32">
          <Suspense fallback={<DashboardSkeleton />}>
            <DashboardClient />
          </Suspense>
        </main>
        
        <Footer />
      </div>
    </>
  )
}
