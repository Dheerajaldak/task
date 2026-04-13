import { Building2, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface HeaderProps {
  companyCount: number
  onAddCompany: () => void
}

export function Header({ companyCount, onAddCompany }: HeaderProps) {
  return (
    <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 sm:h-12 sm:w-12">
          <Building2 className="h-5 w-5 text-primary sm:h-6 sm:w-6" />
        </div>
        <div className="min-w-0">
          <h1 className="truncate text-xl font-bold text-foreground sm:text-2xl">Companies Directory</h1>
          <p className="text-xs text-muted-foreground sm:text-sm">
            {companyCount} {companyCount === 1 ? 'company' : 'companies'} registered
          </p>
        </div>
      </div>
      <Button onClick={onAddCompany} className="w-full gap-2 sm:w-auto">
        <Plus className="h-4 w-4" />
        Add Company
      </Button>
    </header>
  )
}
