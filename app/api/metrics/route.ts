import { NextResponse } from 'next/server'
import { fetchGlobalMetrics } from '@/lib/api'

export const dynamic = 'force-dynamic'
export const revalidate = 60

export async function GET() {
  try {
    const metrics = await fetchGlobalMetrics()
    
    return NextResponse.json(metrics)
  } catch (error) {
    console.error('Error fetching metrics:', error)
    
    // Return fallback data
    return NextResponse.json({
      total_market_cap: 2500000000000,
      total_volume: 75000000000,
      total_tvl: 50000000000,
      total_fees: 5000000,
      total_revenue: 2500000,
      market_cap_change_percentage_24h: 2.5,
      volume_change_percentage_24h: 5.2,
    })
  }
}
