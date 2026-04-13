import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface PaginationControlsProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function PaginationControls({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationControlsProps) {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  // Show limited pages on mobile
  const getVisiblePages = () => {
    if (totalPages <= 5) return pages
    
    const start = Math.max(1, currentPage - 1)
    const end = Math.min(totalPages, currentPage + 1)
    
    const visible: (number | string)[] = []
    if (start > 1) {
      visible.push(1)
      if (start > 2) visible.push('...')
    }
    for (let i = start; i <= end; i++) {
      visible.push(i)
    }
    if (end < totalPages) {
      if (end < totalPages - 1) visible.push('...')
      visible.push(totalPages)
    }
    return visible
  }

  const visiblePages = getVisiblePages()

  return (
    <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2">
      <Button
        variant="outline"
        size="icon"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="h-8 w-8 sm:h-10 sm:w-10"
      >
        <ChevronLeft className="h-4 w-4" />
        <span className="sr-only">Previous page</span>
      </Button>

      <div className="flex gap-1">
        {visiblePages.map((page, idx) => (
          typeof page === 'number' ? (
            <Button
              key={page}
              variant={page === currentPage ? 'default' : 'outline'}
              size="icon"
              onClick={() => onPageChange(page)}
              className="h-8 w-8 text-xs sm:h-10 sm:w-10 sm:text-sm"
            >
              {page}
            </Button>
          ) : (
            <span key={`ellipsis-${idx}`} className="flex h-8 w-6 items-center justify-center text-muted-foreground sm:h-10 sm:w-8">
              {page}
            </span>
          )
        ))}
      </div>

      <Button
        variant="outline"
        size="icon"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="h-8 w-8 sm:h-10 sm:w-10"
      >
        <ChevronRight className="h-4 w-4" />
        <span className="sr-only">Next page</span>
      </Button>
    </div>
  )
}
