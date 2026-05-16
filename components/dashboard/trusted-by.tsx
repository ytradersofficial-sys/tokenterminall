'use client'

import { motion } from 'framer-motion'
import { GlassCard } from '@/components/ui/glass-card'

interface Company {
  name: string
  logo: React.ReactNode
}

// SVG logos for companies
const companies: Company[] = [
  {
    name: 'Binance',
    logo: (
      <svg viewBox="0 0 126.61 126.61" className="h-8 w-8 md:h-10 md:w-10">
        <path
          fill="currentColor"
          d="M38.73 53.2L63.3 28.63l24.6 24.6 14.3-14.3-38.9-38.9-38.9 38.9zm-38.7 10.1l14.3-14.3 14.3 14.3-14.3 14.3zm38.7 53.2l-24.6-24.6 14.3-14.3 24.6 24.6 24.6-24.6 14.3 14.3-38.9 38.9zm38.9-53.2l14.3-14.3 14.3 14.3-14.3 14.3zM77.83 63.3L63.3 77.83 48.77 63.3l14.53-14.53z"
        />
      </svg>
    ),
  },
  {
    name: 'Coinbase',
    logo: (
      <svg viewBox="0 0 1024 1024" className="h-8 w-8 md:h-10 md:w-10">
        <circle cx="512" cy="512" r="512" fill="currentColor" fillOpacity="0.2" />
        <path
          fill="currentColor"
          d="M512 256c-141.4 0-256 114.6-256 256s114.6 256 256 256 256-114.6 256-256-114.6-256-256-256zm-80 336c0 8.8-7.2 16-16 16h-48c-8.8 0-16-7.2-16-16V432c0-8.8 7.2-16 16-16h48c8.8 0 16 7.2 16 16v160zm176 0c0 8.8-7.2 16-16 16h-48c-8.8 0-16-7.2-16-16V432c0-8.8 7.2-16 16-16h48c8.8 0 16 7.2 16 16v160z"
        />
      </svg>
    ),
  },
  {
    name: 'Google',
    logo: (
      <svg viewBox="0 0 24 24" className="h-8 w-8 md:h-10 md:w-10">
        <path
          fill="currentColor"
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        />
        <path
          fill="currentColor"
          fillOpacity="0.7"
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        />
        <path
          fill="currentColor"
          fillOpacity="0.5"
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        />
        <path
          fill="currentColor"
          fillOpacity="0.3"
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        />
      </svg>
    ),
  },
  {
    name: 'Ethereum Foundation',
    logo: (
      <svg viewBox="0 0 256 417" className="h-8 w-8 md:h-10 md:w-10">
        <path fill="currentColor" fillOpacity="0.6" d="M127.9 0l-2.8 9.6v275l2.8 2.7 127.9-75.6z" />
        <path fill="currentColor" fillOpacity="0.4" d="M127.9 0L0 211.7l127.9 75.6V154.2z" />
        <path fill="currentColor" fillOpacity="0.8" d="M127.9 312.2l-1.6 1.9v98l1.6 4.6L256 236.6z" />
        <path fill="currentColor" fillOpacity="0.6" d="M127.9 416.7V312.2L0 236.6z" />
        <path fill="currentColor" d="M127.9 287.3l127.9-75.6-127.9-58.1z" />
        <path fill="currentColor" fillOpacity="0.6" d="M0 211.7l127.9 75.6V154.2z" />
      </svg>
    ),
  },
  {
    name: 'Chainlink',
    logo: (
      <svg viewBox="0 0 37 42" className="h-8 w-8 md:h-10 md:w-10">
        <path
          fill="currentColor"
          d="M18.5 0l-4.3 2.5L4.3 8.3 0 10.8v20.4l4.3 2.5 9.9 5.8 4.3 2.5 4.3-2.5 9.9-5.8 4.3-2.5V10.8l-4.3-2.5-9.9-5.8zm0 8.3l8.6 5v10l-8.6 5-8.6-5v-10z"
        />
      </svg>
    ),
  },
  {
    name: 'Circle',
    logo: (
      <svg viewBox="0 0 24 24" className="h-8 w-8 md:h-10 md:w-10">
        <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="5" fill="currentColor" />
      </svg>
    ),
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
}

export function TrustedBy() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      variants={containerVariants}
      className="py-16"
    >
      <motion.div variants={itemVariants} className="mb-10 text-center">
        <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
          Trusted by industry leaders
        </h2>
        <p className="mt-2 text-lg text-muted-foreground/70">
          Join thousands of traders using our platform
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16"
      >
        {companies.map((company, index) => (
          <motion.div
            key={company.name}
            variants={itemVariants}
            className="group"
          >
            <div
              className="flex items-center justify-center text-muted-foreground/40 transition-all duration-300 group-hover:scale-110 group-hover:text-primary"
              title={company.name}
            >
              {company.logo}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.p
        variants={itemVariants}
        className="mt-8 text-center text-xs text-muted-foreground/50"
      >
        * Logos are for demonstration purposes only
      </motion.p>
    </motion.section>
  )
}

export default TrustedBy
