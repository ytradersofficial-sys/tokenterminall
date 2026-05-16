import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type TimeFilter = '24h' | '7d' | '30d' | '1y'
export type SortField = 'tvl' | 'volume' | 'revenue' | 'fees' | 'price' | 'market_cap'
export type SortDirection = 'asc' | 'desc'

export interface Token {
  id: string
  symbol: string
  name: string
  image: string
  current_price: number
  market_cap: number
  market_cap_rank: number
  fully_diluted_valuation: number | null
  total_volume: number
  price_change_percentage_24h: number
  price_change_percentage_7d_in_currency?: number
  price_change_percentage_30d_in_currency?: number
  sparkline_in_7d?: {
    price: number[]
  }
  // DeFi specific
  tvl?: number
  revenue?: number
  fees?: number
}

export interface GlobalMetrics {
  total_market_cap: number
  total_volume: number
  total_tvl: number
  total_fees: number
  total_revenue: number
  market_cap_change_percentage_24h: number
  volume_change_percentage_24h: number
}

interface CryptoState {
  // Data
  tokens: Token[]
  globalMetrics: GlobalMetrics | null
  favoriteTokens: string[]
  
  // UI State
  timeFilter: TimeFilter
  searchQuery: string
  sortField: SortField
  sortDirection: SortDirection
  isLoading: boolean
  error: string | null
  
  // Actions
  setTokens: (tokens: Token[]) => void
  setGlobalMetrics: (metrics: GlobalMetrics) => void
  setTimeFilter: (filter: TimeFilter) => void
  setSearchQuery: (query: string) => void
  setSortField: (field: SortField) => void
  setSortDirection: (direction: SortDirection) => void
  toggleSort: (field: SortField) => void
  toggleFavorite: (tokenId: string) => void
  setIsLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  
  // Computed
  getFilteredTokens: () => Token[]
}

export const useCryptoStore = create<CryptoState>()(
  persist(
    (set, get) => ({
      // Initial State
      tokens: [],
      globalMetrics: null,
      favoriteTokens: [],
      timeFilter: '7d',
      searchQuery: '',
      sortField: 'market_cap',
      sortDirection: 'desc',
      isLoading: false,
      error: null,
      
      // Actions
      setTokens: (tokens) => set({ tokens }),
      setGlobalMetrics: (metrics) => set({ globalMetrics: metrics }),
      setTimeFilter: (filter) => set({ timeFilter: filter }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      setSortField: (field) => set({ sortField: field }),
      setSortDirection: (direction) => set({ sortDirection: direction }),
      
      toggleSort: (field) => {
        const { sortField, sortDirection } = get()
        if (sortField === field) {
          set({ sortDirection: sortDirection === 'asc' ? 'desc' : 'asc' })
        } else {
          set({ sortField: field, sortDirection: 'desc' })
        }
      },
      
      toggleFavorite: (tokenId) => {
        const { favoriteTokens } = get()
        if (favoriteTokens.includes(tokenId)) {
          set({ favoriteTokens: favoriteTokens.filter(id => id !== tokenId) })
        } else {
          set({ favoriteTokens: [...favoriteTokens, tokenId] })
        }
      },
      
      setIsLoading: (loading) => set({ isLoading: loading }),
      setError: (error) => set({ error }),
      
      // Computed
      getFilteredTokens: () => {
        const { tokens, searchQuery, sortField, sortDirection } = get()
        
        let filtered = [...tokens]
        
        // Filter by search
        if (searchQuery) {
          const query = searchQuery.toLowerCase()
          filtered = filtered.filter(
            token =>
              token.name.toLowerCase().includes(query) ||
              token.symbol.toLowerCase().includes(query)
          )
        }
        
        // Sort
        filtered.sort((a, b) => {
          let aVal: number = 0
          let bVal: number = 0
          
          switch (sortField) {
            case 'tvl':
              aVal = a.tvl || 0
              bVal = b.tvl || 0
              break
            case 'volume':
              aVal = a.total_volume
              bVal = b.total_volume
              break
            case 'revenue':
              aVal = a.revenue || 0
              bVal = b.revenue || 0
              break
            case 'fees':
              aVal = a.fees || 0
              bVal = b.fees || 0
              break
            case 'price':
              aVal = a.current_price
              bVal = b.current_price
              break
            case 'market_cap':
            default:
              aVal = a.market_cap
              bVal = b.market_cap
          }
          
          return sortDirection === 'asc' ? aVal - bVal : bVal - aVal
        })
        
        return filtered
      },
    }),
    {
      name: 'crypto-storage',
      partialize: (state) => ({
        favoriteTokens: state.favoriteTokens,
        timeFilter: state.timeFilter,
      }),
    }
  )
)
