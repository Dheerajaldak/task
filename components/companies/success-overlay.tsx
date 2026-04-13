'use client'

import { useEffect } from 'react'
import { CheckCircle2 } from 'lucide-react'

interface SuccessOverlayProps {
  show: boolean
  message: string
  onClose: () => void
}

export function SuccessOverlay({ show, message, onClose }: SuccessOverlayProps) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onClose()
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [show, onClose])

  if (!show) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="flex flex-col items-center gap-4 p-8 bg-card border border-border rounded-xl shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/15">
          <CheckCircle2 className="h-10 w-10 text-primary" />
        </div>
        <p className="text-lg font-medium text-foreground">{message}</p>
      </div>
    </div>
  )
}
