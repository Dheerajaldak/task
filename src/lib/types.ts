export interface Company {
  id: string
  name: string
  location: string
  industry: string
  description: string
}

export type SortOrder = 'asc' | 'desc'
export type ViewMode = 'cards' | 'table'
