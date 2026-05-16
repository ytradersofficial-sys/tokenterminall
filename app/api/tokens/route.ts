import { NextResponse } from 'next/server'
import { fetchTokens } from '@/lib/api'

export const dynamic = 'force-dynamic'
export const revalidate = 60

export async function GET() {
  try {
    const tokens = await fetchTokens()
    
    return NextResponse.json(tokens)
  } catch (error) {
    console.error('Error fetching tokens:', error)
    
    return NextResponse.json(
      { error: 'Failed to fetch tokens' },
      { status: 500 }
    )
  }
}
