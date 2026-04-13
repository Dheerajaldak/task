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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="flex w-full max-w-xs animate-zoom-in flex-col items-center gap-3 rounded-xl border border-border bg-card p-6 shadow-2xl sm:max-w-sm sm:gap-4 sm:p-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 sm:h-16 sm:w-16">
          <CheckCircle2 className="h-7 w-7 text-primary sm:h-10 sm:w-10" />
        </div>
        <p className="text-center text-base font-semibold text-foreground sm:text-lg">{message}</p>
      </div>
    </div>
  )
}
