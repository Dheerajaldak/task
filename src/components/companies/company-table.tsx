import { Pencil, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Company } from '@/lib/types'

interface CompanyTableProps {
  companies: Company[]
  onEdit: (company: Company) => void
  onDelete: (company: Company) => void
}

export function CompanyTable({ companies, onEdit, onDelete }: CompanyTableProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card shadow-sm">
      <div className="-mx-px overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="whitespace-nowrap px-3 py-2.5 text-left text-xs font-medium text-muted-foreground sm:px-4 sm:py-3 sm:text-sm">
                Company
              </th>
              <th className="whitespace-nowrap px-3 py-2.5 text-left text-xs font-medium text-muted-foreground sm:px-4 sm:py-3 sm:text-sm">
                Location
              </th>
              <th className="whitespace-nowrap px-3 py-2.5 text-left text-xs font-medium text-muted-foreground sm:px-4 sm:py-3 sm:text-sm">
                Industry
              </th>
              <th className="hidden whitespace-nowrap px-3 py-2.5 text-left text-xs font-medium text-muted-foreground sm:table-cell sm:px-4 sm:py-3 sm:text-sm">
                Description
              </th>
              <th className="whitespace-nowrap px-3 py-2.5 text-right text-xs font-medium text-muted-foreground sm:px-4 sm:py-3 sm:text-sm">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {companies.map((company) => (
              <tr
                key={company.id}
                className="border-b border-border transition-colors last:border-0 hover:bg-muted/30"
              >
                <td className="whitespace-nowrap px-3 py-2.5 text-sm font-medium text-foreground sm:px-4 sm:py-3">{company.name}</td>
                <td className="whitespace-nowrap px-3 py-2.5 text-xs text-muted-foreground sm:px-4 sm:py-3 sm:text-sm">{company.location}</td>
                <td className="whitespace-nowrap px-3 py-2.5 sm:px-4 sm:py-3">
                  <Badge variant="secondary" className="border-0 bg-primary/10 text-xs text-primary">
                    {company.industry}
                  </Badge>
                </td>
                <td className="hidden max-w-xs truncate px-3 py-2.5 text-xs text-muted-foreground sm:table-cell sm:px-4 sm:py-3 sm:text-sm">
                  {company.description}
                </td>
                <td className="whitespace-nowrap px-3 py-2.5 sm:px-4 sm:py-3">
                  <div className="flex justify-end gap-1">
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
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
