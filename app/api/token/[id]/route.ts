import { NextRequest, NextResponse } from 'next/server'
import { fetchToken, fetchTokenHistory, getTimeFilterDays } from '@/lib/api'
import type { TimeFilter } from '@/lib/store'

export const dynamic = 'force-dynamic'
export const revalidate = 60

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const searchParams = request.nextUrl.searchParams
    const timeFilter = (searchParams.get('timeFilter') || '7d') as TimeFilter
    const days = getTimeFilterDays(timeFilter)
    
    const [token, history] = await Promise.all([
      fetchToken(id),
      fetchTokenHistory(id, days),
    ])
    
    if (!token) {
      return NextResponse.json(
        { error: 'Token not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json({
      token,
      history,
    })
  } catch (error) {
    console.error('Error fetching token:', error)
    
    return NextResponse.json(
      { error: 'Failed to fetch token data' },
      { status: 500 }
    )
  }
}
