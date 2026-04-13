'use client'

import { Building2, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Empty } from '@/components/ui/empty'

interface EmptyStateProps {
  hasFilters: boolean
  onAddCompany: () => void
}

export function EmptyState({ hasFilters, onAddCompany }: EmptyStateProps) {
  return (
    <Empty
      icon={Building2}
      title={hasFilters ? 'No results found' : 'No companies yet'}
      description={
        hasFilters
          ? 'Try adjusting your search or filter criteria'
          : 'Get started by adding your first company'
      }
    >
      {!hasFilters && (
        <Button onClick={onAddCompany} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Company
        </Button>
      )}
    </Empty>
  )
}
