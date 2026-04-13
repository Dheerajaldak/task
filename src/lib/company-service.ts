import { Company, SortOrder } from './types'
import { initialCompanies } from './data'

let companies: Company[] = [...initialCompanies]

export async function fetchCompanies(): Promise<Company[]> {
  await new Promise((resolve) => setTimeout(resolve, 500))
  return [...companies]
}

export async function addCompany(data: Omit<Company, 'id'>): Promise<Company> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  const newCompany: Company = {
    ...data,
    id: Date.now().toString(),
  }
  companies = [...companies, newCompany]
  return newCompany
}

export async function updateCompany(id: string, data: Omit<Company, 'id'>): Promise<Company> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  const index = companies.findIndex((c) => c.id === id)
  if (index === -1) throw new Error('Company not found')
  const updatedCompany: Company = { ...data, id }
  companies = [...companies.slice(0, index), updatedCompany, ...companies.slice(index + 1)]
  return updatedCompany
}

export async function deleteCompany(id: string): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  companies = companies.filter((c) => c.id !== id)
}

export function filterCompanies(
  data: Company[],
  search: string,
  location: string,
  industry: string
): Company[] {
  return data.filter((company) => {
    const matchesSearch =
      search === '' || company.name.toLowerCase().includes(search.toLowerCase())
    const matchesLocation = location === 'all' || company.location === location
    const matchesIndustry = industry === 'all' || company.industry === industry
    return matchesSearch && matchesLocation && matchesIndustry
  })
}

export function sortCompanies(data: Company[], order: SortOrder): Company[] {
  return [...data].sort((a, b) => {
    const comparison = a.name.localeCompare(b.name)
    return order === 'asc' ? comparison : -comparison
  })
}

export function paginateCompanies(
  data: Company[],
  page: number,
  itemsPerPage: number
): { companies: Company[]; totalPages: number } {
  const totalPages = Math.ceil(data.length / itemsPerPage)
  const start = (page - 1) * itemsPerPage
  const companies = data.slice(start, start + itemsPerPage)
  return { companies, totalPages }
}

export function getUniqueLocations(data: Company[]): string[] {
  return [...new Set(data.map((c) => c.location))].sort()
}

export function getUniqueIndustries(data: Company[]): string[] {
  return [...new Set(data.map((c) => c.industry))].sort()
}
