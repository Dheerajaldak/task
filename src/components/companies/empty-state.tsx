import { Building2, Plus, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface EmptyStateProps {
  hasFilters: boolean
  onAddCompany: () => void
}

export function EmptyState({ hasFilters, onAddCompany }: EmptyStateProps) {
  return (
    <div className="flex min-h-[200px] items-center justify-center rounded-lg border border-dashed border-border bg-card/50 p-4 sm:min-h-[300px] sm:p-8">
      <div className="flex flex-col items-center gap-3 text-center sm:gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted sm:h-16 sm:w-16">
          {hasFilters ? (
            <Search className="h-6 w-6 text-muted-foreground sm:h-8 sm:w-8" />
          ) : (
            <Building2 className="h-6 w-6 text-muted-foreground sm:h-8 sm:w-8" />
          )}
        </div>
        <div className="px-2">
          <h3 className="text-base font-semibold text-foreground sm:text-lg">
            {hasFilters ? 'No results found' : 'No companies yet'}
          </h3>
          <p className="mt-1 max-w-sm text-xs text-muted-foreground sm:text-sm">
            {hasFilters
              ? 'Try adjusting your search or filter criteria to find what you are looking for.'
              : 'Get started by adding your first company to the directory.'}
          </p>
        </div>
        {!hasFilters && (
          <Button onClick={onAddCompany} className="w-full gap-2 sm:w-auto">
            <Plus className="h-4 w-4" />
            Add Company
          </Button>
        )}
      </div>
    </div>
  )
}
