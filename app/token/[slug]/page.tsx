import { Suspense } from 'react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { TokenDetailClient } from '@/components/token/token-detail-client'
import { LazyScene3D } from '@/components/three/lazy-scene'
import { SkeletonCard, SkeletonChart } from '@/components/ui/skeleton-card'

interface TokenPageProps {
  params: Promise<{ slug: string }>
}

function TokenSkeleton() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="h-16 w-16 animate-pulse rounded-full bg-muted" />
        <div>
          <div className="h-8 w-48 animate-pulse rounded bg-muted" />
          <div className="mt-2 h-4 w-24 animate-pulse rounded bg-muted" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
      <SkeletonChart />
    </div>
  )
}

export async function generateMetadata({ params }: TokenPageProps) {
  const { slug } = await params
  const tokenName = slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, ' ')
  
  return {
    title: `${tokenName} | CryptoTerminal`,
    description: `View real-time price, market cap, volume, and DeFi metrics for ${tokenName}`,
  }
}

export default async function TokenPage({ params }: TokenPageProps) {
  const { slug } = await params
  
  return (
    <>
      {/* 3D Background */}
      <LazyScene3D />
      
      {/* Main Content */}
      <div className="relative z-10 min-h-screen">
        <Header />
        
        <main className="mx-auto max-w-7xl px-4 pb-20 pt-32">
          <Suspense fallback={<TokenSkeleton />}>
            <TokenDetailClient tokenId={slug} />
          </Suspense>
        </main>
        
        <Footer />
      </div>
    </>
  )
}
