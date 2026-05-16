'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts'
import { GlassCard } from '@/components/ui/glass-card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useCryptoStore, type TimeFilter } from '@/lib/store'
import { formatCurrency } from '@/lib/api'

interface ChartData {
  timestamp: number
  price: number
  volume?: number
}

interface PriceChartProps {
  data: ChartData[]
  title?: string
  type?: 'area' | 'bar'
  showTimeFilter?: boolean
}

const timeFilters: { value: TimeFilter; label: string }[] = [
  { value: '24h', label: '24H' },
  { value: '7d', label: '7D' },
  { value: '30d', label: '30D' },
  { value: '1y', label: '1Y' },
]

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  
  const data = payload[0]?.payload
  
  return (
    <div className="glass-card rounded-lg border border-primary/20 p-3">
      <p className="text-xs text-muted-foreground">
        {new Date(data.timestamp).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })}
      </p>
      <p className="mt-1 text-lg font-semibold text-primary">
        {formatCurrency(data.price)}
      </p>
      {data.volume && (
        <p className="text-sm text-muted-foreground">
          Vol: {formatCurrency(data.volume, true)}
        </p>
      )}
    </div>
  )
}

export function PriceChart({
  data,
  title = 'Price Chart',
  type = 'area',
  showTimeFilter = true,
}: PriceChartProps) {
  const { timeFilter, setTimeFilter } = useCryptoStore()
  
  // Calculate price change
  const priceChange = data.length > 1
    ? ((data[data.length - 1].price - data[0].price) / data[0].price) * 100
    : 0
  const isPositive = priceChange >= 0
  
  return (
    <GlassCard hover={false} className="h-full">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          {data.length > 0 && (
            <div className="mt-1 flex items-center gap-2">
              <span className="text-2xl font-bold gold-gradient-text">
                {formatCurrency(data[data.length - 1]?.price || 0)}
              </span>
              <span
                className={cn(
                  'text-sm font-medium',
                  isPositive ? 'text-emerald-400' : 'text-red-400'
                )}
              >
                {isPositive ? '+' : ''}
                {priceChange.toFixed(2)}%
              </span>
            </div>
          )}
        </div>
        
        {showTimeFilter && (
          <div className="flex gap-1 rounded-lg bg-secondary/50 p-1">
            {timeFilters.map((filter) => (
              <Button
                key={filter.value}
                variant={timeFilter === filter.value ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setTimeFilter(filter.value)}
                className={cn(
                  'text-xs',
                  timeFilter === filter.value &&
                    'bg-primary text-primary-foreground'
                )}
              >
                {filter.label}
              </Button>
            ))}
          </div>
        )}
      </div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="h-64 w-full"
      >
        <ResponsiveContainer width="100%" height="100%">
          {type === 'area' ? (
            <AreaChart data={data}>
              <defs>
                <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor={isPositive ? '#10b981' : '#ef4444'}
                    stopOpacity={0.3}
                  />
                  <stop
                    offset="100%"
                    stopColor={isPositive ? '#10b981' : '#ef4444'}
                    stopOpacity={0}
                  />
                </linearGradient>
                <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFD700" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#FFD700" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,215,0,0.1)"
                vertical={false}
              />
              <XAxis
                dataKey="timestamp"
                tickFormatter={(ts) =>
                  new Date(ts).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })
                }
                stroke="rgba(255,255,255,0.3)"
                tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(val) => formatCurrency(val, true)}
                stroke="rgba(255,255,255,0.3)"
                tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                width={60}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="price"
                stroke={isPositive ? '#10b981' : '#ef4444'}
                strokeWidth={2}
                fill="url(#priceGradient)"
                animationDuration={1000}
              />
            </AreaChart>
          ) : (
            <BarChart data={data}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,215,0,0.1)"
                vertical={false}
              />
              <XAxis
                dataKey="timestamp"
                tickFormatter={(ts) =>
                  new Date(ts).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })
                }
                stroke="rgba(255,255,255,0.3)"
                tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(val) => formatCurrency(val, true)}
                stroke="rgba(255,255,255,0.3)"
                tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                width={60}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="price"
                fill="#FFD700"
                radius={[4, 4, 0, 0]}
                animationDuration={1000}
              />
            </BarChart>
          )}
        </ResponsiveContainer>
      </motion.div>
    </GlassCard>
  )
}

export default PriceChart
