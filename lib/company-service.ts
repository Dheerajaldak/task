import { Company, SortOrder } from './types'
import { mockCompanies } from './data'

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

let companies = [...mockCompanies]

export async function fetchCompanies(): Promise<Company[]> {
  await delay(800)
  return [...companies]
}

export async function addCompany(company: Omit<Company, 'id'>): Promise<Company> {
  await delay(500)
  const newCompany: Company = {
    ...company,
    id: Date.now().toString(),
  }
  companies.push(newCompany)
  return newCompany
}

export async function updateCompany(id: string, data: Partial<Company>): Promise<Company> {
  await delay(500)
  const index = companies.findIndex(c => c.id === id)
  if (index === -1) throw new Error('Company not found')
  companies[index] = { ...companies[index], ...data }
  return companies[index]
}

export async function deleteCompany(id: string): Promise<void> {
  await delay(500)
  companies = companies.filter(c => c.id !== id)
}

export function filterCompanies(
  data: Company[],
  search: string,
  location: string,
  industry: string
): Company[] {
  return data.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(search.toLowerCase())
    const matchesLocation = !location || location === 'all' || company.location === location
    const matchesIndustry = !industry || industry === 'all' || company.industry === industry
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
  perPage: number
): { companies: Company[]; totalPages: number } {
  const start = (page - 1) * perPage
  const end = start + perPage
  return {
    companies: data.slice(start, end),
    totalPages: Math.ceil(data.length / perPage),
  }
}
