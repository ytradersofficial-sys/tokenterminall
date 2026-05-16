'use client'

import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, DollarSign, Activity, Layers, Receipt } from 'lucide-react'
import { GlassCard } from '@/components/ui/glass-card'
import { AnimatedCounter } from '@/components/ui/animated-counter'
import { cn } from '@/lib/utils'

interface MetricCardProps {
  title: string
  value: number
  change?: number
  icon?: 'tvl' | 'volume' | 'fees' | 'revenue' | 'market_cap'
  delay?: number
}

const icons = {
  tvl: Layers,
  volume: Activity,
  fees: Receipt,
  revenue: DollarSign,
  market_cap: DollarSign,
}

export function MetricCard({ title, value, change, icon = 'tvl', delay = 0 }: MetricCardProps) {
  const Icon = icons[icon]
  const isPositive = change !== undefined && change >= 0
  
  return (
    <GlassCard delay={delay} glow className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-primary/5 blur-2xl" />
      
      <div className="relative">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm font-medium text-muted-foreground">{title}</span>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Icon className="h-5 w-5 text-primary" />
          </div>
        </div>
        
        <div className="mb-2">
          <AnimatedCounter
            value={value}
            prefix="$"
            compact
            decimals={2}
            className="text-3xl font-bold text-foreground gold-gradient-text"
          />
        </div>
        
        {change !== undefined && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: delay + 0.3 }}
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
            <span>{isPositive ? '+' : ''}{change.toFixed(2)}%</span>
            <span className="text-muted-foreground">24h</span>
          </motion.div>
        )}
      </div>
    </GlassCard>
  )
}

export default MetricCard
