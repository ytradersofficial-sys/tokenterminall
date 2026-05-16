'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import useSWR from 'swr'
import { MetricCard } from './metric-card'
import { TokenTable } from './token-table'
import { PriceChart } from './price-chart'
import { TrustedBy } from './trusted-by'
import { SkeletonCard, SkeletonTable, SkeletonChart } from '@/components/ui/skeleton-card'
import { useCryptoStore, type Token, type GlobalMetrics } from '@/lib/store'

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function DashboardClient() {
  const { setTokens, setGlobalMetrics, getFilteredTokens, timeFilter } = useCryptoStore()
  
  // Fetch global metrics
  const { data: metrics, isLoading: metricsLoading } = useSWR<GlobalMetrics>(
    '/api/metrics',
    fetcher,
    { refreshInterval: 60000 }
  )
  
  // Fetch tokens
  const { data: tokens, isLoading: tokensLoading } = useSWR<Token[]>(
    '/api/tokens',
    fetcher,
    { refreshInterval: 60000 }
  )
  
  // Update store when data changes
  useEffect(() => {
    if (tokens) setTokens(tokens)
  }, [tokens, setTokens])
  
  useEffect(() => {
    if (metrics) setGlobalMetrics(metrics)
  }, [metrics, setGlobalMetrics])
  
  const filteredTokens = getFilteredTokens()
  
  // Generate chart data from top token sparkline
  const chartData = tokens?.[0]?.sparkline_in_7d?.price?.map((price, i) => ({
    timestamp: Date.now() - (168 - i) * 3600 * 1000, // 7 days of hourly data
    price,
  })) || []
  
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
          <span className="gold-gradient-text">Premium</span> Crypto Analytics
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
          Real-time market data, DeFi metrics, and advanced analytics 
          for the modern crypto investor.
        </p>
      </motion.div>
      
      {/* Metrics Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metricsLoading ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : (
          <>
            <MetricCard
              title="Total Market Cap"
              value={metrics?.total_market_cap || 0}
              change={metrics?.market_cap_change_percentage_24h}
              icon="market_cap"
              delay={0}
            />
            <MetricCard
              title="24h Volume"
              value={metrics?.total_volume || 0}
              change={metrics?.volume_change_percentage_24h}
              icon="volume"
              delay={0.1}
            />
            <MetricCard
              title="Total TVL"
              value={metrics?.total_tvl || 0}
              icon="tvl"
              delay={0.2}
            />
            <MetricCard
              title="24h Fees"
              value={metrics?.total_fees || 0}
              icon="fees"
              delay={0.3}
            />
          </>
        )}
      </div>
      
      {/* Charts Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        {tokensLoading ? (
          <>
            <SkeletonChart />
            <SkeletonChart />
          </>
        ) : (
          <>
            <PriceChart
              data={chartData}
              title="Bitcoin Price"
              type="area"
            />
            <PriceChart
              data={tokens?.[1]?.sparkline_in_7d?.price?.map((price, i) => ({
                timestamp: Date.now() - (168 - i) * 3600 * 1000,
                price,
              })) || []}
              title="Ethereum Price"
              type="area"
            />
          </>
        )}
      </div>
      
      {/* Token Table */}
      <div id="tokens">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-6 flex items-center justify-between"
        >
          <div>
            <h2 className="text-2xl font-bold text-foreground">Top Tokens</h2>
            <p className="text-sm text-muted-foreground">
              Market data and DeFi metrics for leading cryptocurrencies
            </p>
          </div>
        </motion.div>
        
        {tokensLoading ? (
          <SkeletonTable rows={10} />
        ) : (
          <TokenTable tokens={filteredTokens} />
        )}
      </div>
      
      {/* Trusted By Section */}
      <TrustedBy />
    </div>
  )
}

export default DashboardClient
