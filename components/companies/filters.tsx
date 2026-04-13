'use client'

import { Search, ArrowUpDown, LayoutGrid, List } from 'lucide-react'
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
import { locations, industries } from '@/lib/data'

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
    <div className="flex flex-col gap-4 p-4 bg-card border border-border rounded-lg shadow-sm">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search companies..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 bg-input border-border"
          />
        </div>

        {/* Location Filter */}
        <Select value={location} onValueChange={onLocationChange}>
          <SelectTrigger className="w-full lg:w-[180px] bg-input border-border">
            <SelectValue placeholder="All Locations" />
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
          <SelectTrigger className="w-full lg:w-[180px] bg-input border-border">
            <SelectValue placeholder="All Industries" />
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

        {/* Sort */}
        <Button
          variant="outline"
          size="icon"
          onClick={() => onSortChange(sortOrder === 'asc' ? 'desc' : 'asc')}
          className="shrink-0"
          title={sortOrder === 'asc' ? 'Sort Z-A' : 'Sort A-Z'}
        >
          <ArrowUpDown className="h-4 w-4" />
        </Button>

        {/* View Toggle */}
        <div className="flex border border-border rounded-md">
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
  )
}
