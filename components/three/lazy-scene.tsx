'use client'

import dynamic from 'next/dynamic'
import { Suspense } from 'react'

const Scene3D = dynamic(() => import('./scene'), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 -z-10 bg-background">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-transparent" />
    </div>
  ),
})

export function LazyScene3D() {
  return (
    <Suspense
      fallback={
        <div className="fixed inset-0 -z-10 bg-background">
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-transparent" />
        </div>
      }
    >
      <Scene3D />
    </Suspense>
  )
}

export default LazyScene3D
