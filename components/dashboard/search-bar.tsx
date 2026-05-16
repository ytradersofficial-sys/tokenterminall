'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useCryptoStore } from '@/lib/store'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'

export function SearchBar() {
  const { searchQuery, setSearchQuery, tokens } = useCryptoStore()
  const [isFocused, setIsFocused] = useState(false)
  const [showResults, setShowResults] = useState(false)
  
  const filteredTokens = searchQuery
    ? tokens
        .filter(
          (token) =>
            token.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            token.symbol.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 5)
    : []
  
  useEffect(() => {
    setShowResults(isFocused && searchQuery.length > 0)
  }, [isFocused, searchQuery])
  
  return (
    <div className="relative w-full max-w-md">
      <motion.div
        animate={{
          boxShadow: isFocused
            ? '0 0 20px rgba(255, 215, 0, 0.2)'
            : '0 0 0px rgba(255, 215, 0, 0)',
        }}
        className="relative"
      >
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search tokens..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          className={cn(
            'w-full bg-secondary/50 pl-10 pr-10 backdrop-blur-sm',
            'border-border/50 focus:border-primary/50',
            'placeholder:text-muted-foreground'
          )}
        />
        {searchQuery && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSearchQuery('')}
            className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2 p-0"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </motion.div>
      
      <AnimatePresence>
        {showResults && filteredTokens.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-lg glass-card"
          >
            {filteredTokens.map((token) => (
              <Link
                key={token.id}
                href={`/token/${token.id}`}
                onClick={() => {
                  setSearchQuery('')
                  setShowResults(false)
                }}
                className="flex items-center gap-3 p-3 transition-colors hover:bg-primary/10"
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
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default SearchBar
