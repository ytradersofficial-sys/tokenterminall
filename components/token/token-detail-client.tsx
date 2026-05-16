'use client'

import { useEffect } from 'react'
import useSWR from 'swr'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Star, TrendingUp, TrendingDown, ExternalLink } from 'lucide-react'
import { GlassCard } from '@/components/ui/glass-card'
import { AnimatedCounter } from '@/components/ui/animated-counter'
import { PriceChart } from '@/components/dashboard/price-chart'
import { SkeletonCard, SkeletonChart } from '@/components/ui/skeleton-card'
import { Button } from '@/components/ui/button'
import { useCryptoStore, type Token } from '@/lib/store'
import { formatCurrency, formatPercentage, formatNumber } from '@/lib/api'
import { cn } from '@/lib/utils'

interface TokenDetailClientProps {
  tokenId: string
}

interface TokenResponse {
  token: Token
  history: { timestamp: number; price: number }[]
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

function StatCard({ 
  label, 
  value, 
  prefix = '', 
  compact = false,
  delay = 0 
}: { 
  label: string
  value: number
  prefix?: string
  compact?: boolean
  delay?: number
}) {
  return (
    <GlassCard delay={delay} className="text-center">
      <p className="mb-2 text-sm text-muted-foreground">{label}</p>
      <AnimatedCounter
        value={value}
        prefix={prefix}
        compact={compact}
        decimals={compact ? 2 : value < 1 ? 6 : 2}
        className="text-xl font-bold gold-gradient-text"
      />
    </GlassCard>
  )
}

export function TokenDetailClient({ tokenId }: TokenDetailClientProps) {
  const { timeFilter, favoriteTokens, toggleFavorite } = useCryptoStore()
  
  const { data, isLoading, error } = useSWR<TokenResponse>(
    `/api/token/${tokenId}?timeFilter=${timeFilter}`,
    fetcher,
    { refreshInterval: 60000 }
  )
  
  const token = data?.token
  const history = data?.history || []
  const isFavorite = favoriteTokens.includes(tokenId)
  
  if (error) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <GlassCard className="text-center">
          <h2 className="text-xl font-bold text-foreground">Token Not Found</h2>
          <p className="mt-2 text-muted-foreground">
            The requested token could not be found.
          </p>
          <Link href="/">
            <Button className="mt-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>
        </GlassCard>
      </div>
    )
  }
  
  if (isLoading || !token) {
    return (
      <div className="space-y-8">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 animate-pulse rounded-full bg-muted" />
          <div>
            <div className="h-8 w-48 animate-pulse rounded bg-muted" />
            <div className="mt-2 h-4 w-24 animate-pulse rounded bg-muted" />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
        <SkeletonChart />
      </div>
    )
  }
  
  const isPositive = token.price_change_percentage_24h >= 0
  
  return (
    <div className="space-y-8">
      {/* Back Button */}
      <Link href="/">
        <Button variant="ghost" className="group">
          <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Dashboard
        </Button>
      </Link>
      
      {/* Token Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16 overflow-hidden rounded-full ring-2 ring-primary/20">
            <Image
              src={token.image}
              alt={token.name}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-foreground">{token.name}</h1>
              <span className="rounded bg-secondary px-2 py-1 text-sm uppercase text-muted-foreground">
                {token.symbol}
              </span>
              <span className="rounded bg-primary/10 px-2 py-1 text-sm text-primary">
                #{token.market_cap_rank}
              </span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-2xl font-bold gold-gradient-text">
                {formatCurrency(token.current_price)}
              </span>
              <span
                className={cn(
                  'flex items-center gap-1 text-sm font-medium',
                  isPositive ? 'text-emerald-400' : 'text-red-400'
                )}
              >
                {isPositive ? (
                  <TrendingUp className="h-4 w-4" />
                ) : (
                  <TrendingDown className="h-4 w-4" />
                )}
                {formatPercentage(token.price_change_percentage_24h)}
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => toggleFavorite(tokenId)}
            className={cn(
              'border-primary/30',
              isFavorite && 'bg-primary/10'
            )}
          >
            <Star
              className={cn(
                'mr-2 h-4 w-4',
                isFavorite && 'fill-primary text-primary'
              )}
            />
            {isFavorite ? 'Saved' : 'Save'}
          </Button>
          <Button variant="outline" className="border-primary/30">
            <ExternalLink className="mr-2 h-4 w-4" />
            Website
          </Button>
        </div>
      </motion.div>
      
      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard
          label="Market Cap"
          value={token.market_cap}
          prefix="$"
          compact
          delay={0}
        />
        <StatCard
          label="24h Volume"
          value={token.total_volume}
          prefix="$"
          compact
          delay={0.1}
        />
        <StatCard
          label="FDV"
          value={token.fully_diluted_valuation || 0}
          prefix="$"
          compact
          delay={0.2}
        />
        <StatCard
          label="TVL"
          value={token.tvl || 0}
          prefix="$"
          compact
          delay={0.3}
        />
        <StatCard
          label="Revenue"
          value={token.revenue || 0}
          prefix="$"
          compact
          delay={0.4}
        />
      </div>
      
      {/* Price Chart */}
      <PriceChart
        data={history}
        title={`${token.name} Price Chart`}
        type="area"
        showTimeFilter
      />
      
      {/* Additional Stats */}
      <div className="grid gap-6 lg:grid-cols-2">
        <GlassCard delay={0.5}>
          <h3 className="mb-4 text-lg font-semibold">Price Statistics</h3>
          <div className="space-y-4">
            <div className="flex justify-between border-b border-border/30 pb-2">
              <span className="text-muted-foreground">24h Change</span>
              <span
                className={cn(
                  'font-medium',
                  token.price_change_percentage_24h >= 0
                    ? 'text-emerald-400'
                    : 'text-red-400'
                )}
              >
                {formatPercentage(token.price_change_percentage_24h)}
              </span>
            </div>
            <div className="flex justify-between border-b border-border/30 pb-2">
              <span className="text-muted-foreground">7d Change</span>
              <span
                className={cn(
                  'font-medium',
                  (token.price_change_percentage_7d_in_currency || 0) >= 0
                    ? 'text-emerald-400'
                    : 'text-red-400'
                )}
              >
                {formatPercentage(token.price_change_percentage_7d_in_currency || 0)}
              </span>
            </div>
            <div className="flex justify-between border-b border-border/30 pb-2">
              <span className="text-muted-foreground">30d Change</span>
              <span
                className={cn(
                  'font-medium',
                  (token.price_change_percentage_30d_in_currency || 0) >= 0
                    ? 'text-emerald-400'
                    : 'text-red-400'
                )}
              >
                {formatPercentage(token.price_change_percentage_30d_in_currency || 0)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Market Cap Rank</span>
              <span className="font-medium">#{token.market_cap_rank}</span>
            </div>
          </div>
        </GlassCard>
        
        <GlassCard delay={0.6}>
          <h3 className="mb-4 text-lg font-semibold">DeFi Metrics</h3>
          <div className="space-y-4">
            <div className="flex justify-between border-b border-border/30 pb-2">
              <span className="text-muted-foreground">Total Value Locked</span>
              <span className="font-medium">{formatCurrency(token.tvl || 0, true)}</span>
            </div>
            <div className="flex justify-between border-b border-border/30 pb-2">
              <span className="text-muted-foreground">24h Revenue</span>
              <span className="font-medium">{formatCurrency(token.revenue || 0, true)}</span>
            </div>
            <div className="flex justify-between border-b border-border/30 pb-2">
              <span className="text-muted-foreground">24h Fees</span>
              <span className="font-medium">{formatCurrency(token.fees || 0, true)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Volume / TVL</span>
              <span className="font-medium">
                {token.tvl ? (token.total_volume / token.tvl).toFixed(2) : 'N/A'}
              </span>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}

export default TokenDetailClient
