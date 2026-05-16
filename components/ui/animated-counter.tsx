'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useSpring, useTransform, useInView } from 'framer-motion'

interface AnimatedCounterProps {
  value: number
  prefix?: string
  suffix?: string
  duration?: number
  decimals?: number
  className?: string
  compact?: boolean
}

function formatCompact(value: number): { num: number; suffix: string } {
  if (value >= 1e12) return { num: value / 1e12, suffix: 'T' }
  if (value >= 1e9) return { num: value / 1e9, suffix: 'B' }
  if (value >= 1e6) return { num: value / 1e6, suffix: 'M' }
  if (value >= 1e3) return { num: value / 1e3, suffix: 'K' }
  return { num: value, suffix: '' }
}

export function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  duration = 2,
  decimals = 2,
  className = '',
  compact = false,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  
  const { num: displayValue, suffix: compactSuffix } = compact
    ? formatCompact(value)
    : { num: value, suffix: '' }
  
  const spring = useSpring(0, {
    duration: duration * 1000,
    bounce: 0,
  })
  
  const display = useTransform(spring, (current) =>
    current.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
  )
  
  const [displayText, setDisplayText] = useState('0')
  
  useEffect(() => {
    if (isInView) {
      spring.set(displayValue)
    }
  }, [isInView, displayValue, spring])
  
  useEffect(() => {
    const unsubscribe = display.on('change', (latest) => {
      setDisplayText(latest)
    })
    return () => unsubscribe()
  }, [display])
  
  return (
    <span ref={ref} className={className}>
      {prefix}
      <motion.span>{displayText}</motion.span>
      {compactSuffix}
      {suffix}
    </span>
  )
}

export default AnimatedCounter
