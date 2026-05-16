'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Menu, X, Wallet, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SearchBar } from '@/components/dashboard/search-bar'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', label: 'Dashboard' },
  { href: '/#tokens', label: 'Tokens' },
  { href: '/#defi', label: 'DeFi' },
  { href: '/#analytics', label: 'Analytics' },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed left-0 right-0 top-0 z-50 border-b border-border/30 glass"
    >
      <div className="mx-auto max-w-7xl px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-lg gold-gradient">
              <span className="text-xl font-bold text-background">CT</span>
            </div>
            <span className="hidden text-xl font-bold gold-gradient-text sm:block">
              CryptoTerminal
            </span>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          
          {/* Search - Desktop */}
          <div className="hidden flex-1 justify-center md:flex">
            <SearchBar />
          </div>
          
          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="hidden border-primary/30 bg-transparent text-primary hover:bg-primary/10 sm:flex"
            >
              <Wallet className="mr-2 h-4 w-4" />
              Connect
            </Button>
            
            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
        
        {/* Mobile Search */}
        <div className="mt-4 md:hidden">
          <SearchBar />
        </div>
      </div>
      
      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{
          height: isMenuOpen ? 'auto' : 0,
          opacity: isMenuOpen ? 1 : 0,
        }}
        className="overflow-hidden border-t border-border/30 lg:hidden"
      >
        <nav className="flex flex-col gap-2 p-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="rounded-lg p-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
          <Button className="mt-2 w-full border-primary/30 bg-primary text-primary-foreground">
            <Wallet className="mr-2 h-4 w-4" />
            Connect Wallet
          </Button>
        </nav>
      </motion.div>
    </motion.header>
  )
}

export default Header
