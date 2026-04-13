import { Company } from './types'

export const mockCompanies: Company[] = [
  { id: '1', name: 'TechCorp Solutions', location: 'San Francisco', industry: 'Technology' },
  { id: '2', name: 'Global Finance Inc', location: 'New York', industry: 'Finance' },
  { id: '3', name: 'HealthPlus Medical', location: 'Boston', industry: 'Healthcare' },
  { id: '4', name: 'EcoGreen Energy', location: 'Austin', industry: 'Energy' },
  { id: '5', name: 'RetailMax', location: 'Chicago', industry: 'Retail' },
  { id: '6', name: 'CloudNet Systems', location: 'Seattle', industry: 'Technology' },
  { id: '7', name: 'FinanceFirst', location: 'New York', industry: 'Finance' },
  { id: '8', name: 'MediCare Plus', location: 'Los Angeles', industry: 'Healthcare' },
  { id: '9', name: 'SolarWind Power', location: 'Phoenix', industry: 'Energy' },
  { id: '10', name: 'ShopSmart Retail', location: 'Miami', industry: 'Retail' },
  { id: '11', name: 'DataFlow Analytics', location: 'San Francisco', industry: 'Technology' },
  { id: '12', name: 'Capital Ventures', location: 'Boston', industry: 'Finance' },
  { id: '13', name: 'WellCare Health', location: 'Denver', industry: 'Healthcare' },
  { id: '14', name: 'GreenLeaf Solar', location: 'Austin', industry: 'Energy' },
  { id: '15', name: 'Urban Outfitters', location: 'Philadelphia', industry: 'Retail' },
  { id: '16', name: 'CyberSecure Inc', location: 'San Francisco', industry: 'Technology' },
  { id: '17', name: 'Investment Pro', location: 'New York', industry: 'Finance' },
  { id: '18', name: 'BioHealth Labs', location: 'San Diego', industry: 'Healthcare' },
]

export const locations = [...new Set(mockCompanies.map(c => c.location))].sort()
export const industries = [...new Set(mockCompanies.map(c => c.industry))].sort()
