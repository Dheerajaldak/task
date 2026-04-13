'use client'

import { Building2, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface HeaderProps {
  companyCount: number
  onAddCompany: () => void
}

export function Header({ companyCount, onAddCompany }: HeaderProps) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Building2 className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Companies Directory</h1>
          <p className="text-sm text-muted-foreground">
            {companyCount} {companyCount === 1 ? 'company' : 'companies'} total
          </p>
        </div>
      </div>
      <Button onClick={onAddCompany} className="gap-2">
        <Plus className="h-4 w-4" />
        Add Company
      </Button>
    </header>
  )
}
