import { MapPin, Pencil, Trash2 } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Company } from '@/lib/types'

interface CompanyCardProps {
  company: Company
  onEdit: (company: Company) => void
  onDelete: (company: Company) => void
}

export function CompanyCard({ company, onEdit, onDelete }: CompanyCardProps) {
  return (
    <Card className="group border-border bg-card shadow-sm transition-all duration-200 hover:border-primary/40 hover:shadow-md">
      <CardHeader className="p-3 pb-2 sm:p-4 sm:pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-base font-semibold text-foreground sm:text-lg">{company.name}</h3>
            <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground sm:text-sm">
              <MapPin className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
              <span className="truncate">{company.location}</span>
            </div>
          </div>
          <div className="flex shrink-0 gap-1 opacity-100 sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 sm:h-8 sm:w-8"
              onClick={() => onEdit(company)}
            >
              <Pencil className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="sr-only">Edit</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-destructive hover:bg-destructive/10 hover:text-destructive sm:h-8 sm:w-8"
              onClick={() => onDelete(company)}
            >
              <Trash2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="sr-only">Delete</span>
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-3 pt-0 sm:p-4 sm:pt-0">
        <p className="mb-3 line-clamp-2 text-xs text-muted-foreground sm:mb-4 sm:text-sm">{company.description}</p>
        <Badge variant="secondary" className="border-0 bg-primary/10 text-xs text-primary sm:text-sm">
          {company.industry}
        </Badge>
      </CardContent>
    </Card>
  )
}
