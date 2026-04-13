'use client'

import { Spinner } from '@/components/ui/spinner'

export function Loader() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <Spinner className="h-8 w-8 text-primary" />
      <p className="text-muted-foreground text-sm">Loading companies...</p>
    </div>
  )
}
