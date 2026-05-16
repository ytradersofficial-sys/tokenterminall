'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpDown, Star, TrendingUp, TrendingDown } from 'lucide-react'
import { GlassCard } from '@/components/ui/glass-card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { formatCurrency, formatPercentage } from '@/lib/api'
import { useCryptoStore, type SortField, type Token } from '@/lib/store'

interface TokenTableProps {
  tokens: Token[]
}

const columns: { key: SortField; label: string }[] = [
  { key: 'market_cap', label: 'Market Cap' },
  { key: 'price', label: 'Price' },
  { key: 'volume', label: 'Volume 24h' },
  { key: 'tvl', label: 'TVL' },
  { key: 'revenue', label: 'Revenue' },
  { key: 'fees', label: 'Fees' },
]

function SparklineChart({ data, isPositive }: { data?: number[]; isPositive: boolean }) {
  if (!data || data.length === 0) return null
  
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  
  const points = data
    .map((value, i) => {
      const x = (i / (data.length - 1)) * 100
      const y = 100 - ((value - min) / range) * 100
      return `${x},${y}`
    })
    .join(' ')
  
  return (
    <svg className="h-8 w-24" viewBox="0 0 100 100" preserveAspectRatio="none">
      <polyline
        fill="none"
        stroke={isPositive ? '#10b981' : '#ef4444'}
        strokeWidth="2"
        points={points}
      />
    </svg>
  )
}

export function TokenTable({ tokens }: TokenTableProps) {
  const { sortField, sortDirection, toggleSort, favoriteTokens, toggleFavorite } = useCryptoStore()
  
  return (
    <GlassCard hover={false} className="overflow-hidden p-0">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50">
              <th className="p-4 text-left text-sm font-medium text-muted-foreground">
                <span className="sr-only">Favorite</span>
              </th>
              <th className="p-4 text-left text-sm font-medium text-muted-foreground">#</th>
              <th className="p-4 text-left text-sm font-medium text-muted-foreground">Name</th>
              {columns.map((col) => (
                <th key={col.key} className="p-4 text-right">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleSort(col.key)}
                    className={cn(
                      'gap-1 text-sm font-medium text-muted-foreground hover:text-foreground',
                      sortField === col.key && 'text-primary'
                    )}
                  >
                    {col.label}
                    <ArrowUpDown className="h-3 w-3" />
                  </Button>
                </th>
              ))}
              <th className="p-4 text-right text-sm font-medium text-muted-foreground">24h</th>
              <th className="p-4 text-right text-sm font-medium text-muted-foreground">7d Chart</th>
            </tr>
          </thead>
          <tbody>
            {tokens.map((token, index) => {
              const isPositive = (token.price_change_percentage_24h ?? 0) >= 0
              const isFavorite = favoriteTokens.includes(token.id)
              
              return (
                <motion.tr
                  key={token.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className="group border-b border-border/30 transition-colors hover:bg-primary/5"
                >
                  <td className="p-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleFavorite(token.id)}
                      className="h-8 w-8 p-0"
                    >
                      <Star
                        className={cn(
                          'h-4 w-4 transition-colors',
                          isFavorite
                            ? 'fill-primary text-primary'
                            : 'text-muted-foreground'
                        )}
                      />
                    </Button>
                  </td>
                  <td className="p-4 text-sm text-muted-foreground">
                    {token.market_cap_rank}
                  </td>
                  <td className="p-4">
                    <Link
                      href={`/token/${token.id}`}
                      className="flex items-center gap-3 transition-colors hover:text-primary"
                    >
                      <div className="relative h-8 w-8 overflow-hidden rounded-full">
                        <Image
                          src={token.image}
                          alt={token.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-medium">{token.name}</div>
                        <div className="text-xs uppercase text-muted-foreground">
                          {token.symbol}
                        </div>
                      </div>
                    </Link>
                  </td>
                  <td className="p-4 text-right text-sm">
                    {formatCurrency(token.market_cap, true)}
                  </td>
                  <td className="p-4 text-right text-sm font-medium">
                    {formatCurrency(token.current_price)}
                  </td>
                  <td className="p-4 text-right text-sm text-muted-foreground">
                    {formatCurrency(token.total_volume, true)}
                  </td>
                  <td className="p-4 text-right text-sm text-muted-foreground">
                    {formatCurrency(token.tvl || 0, true)}
                  </td>
                  <td className="p-4 text-right text-sm text-muted-foreground">
                    {formatCurrency(token.revenue || 0, true)}
                  </td>
                  <td className="p-4 text-right text-sm text-muted-foreground">
                    {formatCurrency(token.fees || 0, true)}
                  </td>
                  <td className="p-4 text-right">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1 text-sm font-medium',
                        isPositive ? 'text-emerald-400' : 'text-red-400'
                      )}
                    >
                      {isPositive ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      {formatPercentage(token.price_change_percentage_24h)}
                    </span>
                  </td>
                  <td className="p-4">
                    <SparklineChart
                      data={token.sparkline_in_7d?.price}
                      isPositive={isPositive}
                    />
                  </td>
                </motion.tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </GlassCard>
  )
}

export default TokenTable
