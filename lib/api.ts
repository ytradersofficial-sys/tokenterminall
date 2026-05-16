import type { Token, GlobalMetrics, TimeFilter } from './store'

const COINGECKO_API = 'https://api.coingecko.com/api/v3'
const DEFILLAMA_API = 'https://api.llama.fi'

// Helper to add random DeFi metrics for demo purposes
function addDeFiMetrics(token: Token): Token {
  const baseMultiplier = token.market_cap / 1000000000 // Scale by market cap
  return {
    ...token,
    tvl: token.total_volume * (0.5 + Math.random() * 2),
    revenue: baseMultiplier * (1000000 + Math.random() * 50000000),
    fees: baseMultiplier * (500000 + Math.random() * 25000000),
  }
}

export async function fetchTokens(): Promise<Token[]> {
  const response = await fetch(
    `${COINGECKO_API}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=true&price_change_percentage=24h,7d,30d`,
    {
      next: { revalidate: 60 }, // Cache for 60 seconds
    }
  )
  
  if (!response.ok) {
    throw new Error('Failed to fetch tokens')
  }
  
  const data: Token[] = await response.json()
  return data.map(addDeFiMetrics)
}

export async function fetchToken(id: string): Promise<Token | null> {
  const response = await fetch(
    `${COINGECKO_API}/coins/${id}?localization=false&tickers=false&community_data=false&developer_data=false&sparkline=true`,
    {
      next: { revalidate: 60 },
    }
  )
  
  if (!response.ok) {
    return null
  }
  
  const data = await response.json()
  
  const token: Token = {
    id: data.id,
    symbol: data.symbol,
    name: data.name,
    image: data.image?.large || data.image?.small || '',
    current_price: data.market_data?.current_price?.usd || 0,
    market_cap: data.market_data?.market_cap?.usd || 0,
    market_cap_rank: data.market_cap_rank || 0,
    fully_diluted_valuation: data.market_data?.fully_diluted_valuation?.usd || null,
    total_volume: data.market_data?.total_volume?.usd || 0,
    price_change_percentage_24h: data.market_data?.price_change_percentage_24h || 0,
    price_change_percentage_7d_in_currency: data.market_data?.price_change_percentage_7d || 0,
    price_change_percentage_30d_in_currency: data.market_data?.price_change_percentage_30d || 0,
    sparkline_in_7d: data.market_data?.sparkline_7d,
  }
  
  return addDeFiMetrics(token)
}

export async function fetchTokenHistory(
  id: string,
  days: number
): Promise<{ timestamp: number; price: number }[]> {
  const response = await fetch(
    `${COINGECKO_API}/coins/${id}/market_chart?vs_currency=usd&days=${days}`,
    {
      next: { revalidate: 300 }, // Cache for 5 minutes
    }
  )
  
  if (!response.ok) {
    throw new Error('Failed to fetch token history')
  }
  
  const data = await response.json()
  
  return data.prices.map(([timestamp, price]: [number, number]) => ({
    timestamp,
    price,
  }))
}

export async function fetchGlobalMetrics(): Promise<GlobalMetrics> {
  const response = await fetch(`${COINGECKO_API}/global`, {
    next: { revalidate: 60 },
  })
  
  if (!response.ok) {
    throw new Error('Failed to fetch global metrics')
  }
  
  const data = await response.json()
  
  // Fetch TVL from DefiLlama
  let tvl = 0
  try {
    const tvlResponse = await fetch(`${DEFILLAMA_API}/v2/historicalChainTvl`, {
      next: { revalidate: 300 },
    })
    if (tvlResponse.ok) {
      const tvlData = await tvlResponse.json()
      tvl = tvlData[tvlData.length - 1]?.tvl || 0
    }
  } catch {
    // Use fallback TVL
    tvl = 50000000000
  }
  
  return {
    total_market_cap: data.data?.total_market_cap?.usd || 0,
    total_volume: data.data?.total_volume?.usd || 0,
    total_tvl: tvl,
    total_fees: tvl * 0.0001, // Estimated daily fees
    total_revenue: tvl * 0.00005, // Estimated daily revenue
    market_cap_change_percentage_24h: data.data?.market_cap_change_percentage_24h_usd || 0,
    volume_change_percentage_24h: 0, // Not available in API
  }
}

export function getTimeFilterDays(filter: TimeFilter): number {
  switch (filter) {
    case '24h':
      return 1
    case '7d':
      return 7
    case '30d':
      return 30
    case '1y':
      return 365
    default:
      return 7
  }
}

export function formatCurrency(value: number, compact = false): string {
  if (compact) {
    if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`
    if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`
    if (value >= 1e3) return `$${(value / 1e3).toFixed(2)}K`
  }
  
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: value < 1 ? 4 : 2,
    maximumFractionDigits: value < 1 ? 6 : 2,
  }).format(value)
}

export function formatPercentage(value: number | null | undefined): string {
  if (value == null || isNaN(value)) return '0.00%'
  const sign = value >= 0 ? '+' : ''
  return `${sign}${value.toFixed(2)}%`
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value)
}
