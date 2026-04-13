import { ArrowDownAZ, ArrowUpAZ, LayoutGrid, List, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { SortOrder, ViewMode } from '@/lib/types'

const locations = ['San Francisco', 'Austin', 'Boston', 'New York', 'Seattle', 'Chicago', 'Denver', 'San Diego']
const industries = ['Technology', 'Energy', 'Healthcare', 'Finance', 'Education', 'Retail']

interface FiltersProps {
  search: string
  onSearchChange: (value: string) => void
  location: string
  onLocationChange: (value: string) => void
  industry: string
  onIndustryChange: (value: string) => void
  sortOrder: SortOrder
  onSortChange: (value: SortOrder) => void
  viewMode: ViewMode
  onViewModeChange: (value: ViewMode) => void
}

export function Filters({
  search,
  onSearchChange,
  location,
  onLocationChange,
  industry,
  onIndustryChange,
  sortOrder,
  onSortChange,
  viewMode,
  onViewModeChange,
}: FiltersProps) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-3 shadow-sm sm:gap-4 sm:p-4">
      <div className="flex flex-col gap-3 sm:gap-4 lg:flex-row lg:items-center">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search companies..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Filters Row */}
        <div className="grid grid-cols-2 gap-2 sm:flex sm:gap-3 lg:gap-4">
          {/* Location Filter */}
          <Select value={location} onValueChange={onLocationChange}>
            <SelectTrigger className="w-full min-w-0 lg:w-[160px]">
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Locations</SelectItem>
              {locations.map((loc) => (
                <SelectItem key={loc} value={loc}>
                  {loc}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Industry Filter */}
          <Select value={industry} onValueChange={onIndustryChange}>
            <SelectTrigger className="w-full min-w-0 lg:w-[160px]">
              <SelectValue placeholder="Industry" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Industries</SelectItem>
              {industries.map((ind) => (
                <SelectItem key={ind} value={ind}>
                  {ind}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Sort & View Controls */}
        <div className="flex justify-end gap-2 sm:justify-start">
          <Button
            variant="outline"
            size="icon"
            onClick={() => onSortChange(sortOrder === 'asc' ? 'desc' : 'asc')}
            title={sortOrder === 'asc' ? 'Sort A-Z' : 'Sort Z-A'}
          >
            {sortOrder === 'asc' ? (
              <ArrowDownAZ className="h-4 w-4" />
            ) : (
              <ArrowUpAZ className="h-4 w-4" />
            )}
          </Button>
          <div className="flex rounded-lg border border-input">
            <Button
              variant={viewMode === 'cards' ? 'secondary' : 'ghost'}
              size="icon"
              onClick={() => onViewModeChange('cards')}
              className="rounded-r-none"
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'table' ? 'secondary' : 'ghost'}
              size="icon"
              onClick={() => onViewModeChange('table')}
              className="rounded-l-none"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
