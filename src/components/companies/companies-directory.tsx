import { useState, useCallback, useMemo } from 'react'
import useSWR, { mutate } from 'swr'
import { Company, SortOrder, ViewMode } from '@/lib/types'
import {
  fetchCompanies,
  addCompany,
  updateCompany,
  deleteCompany,
  filterCompanies,
  sortCompanies,
  paginateCompanies,
} from '@/lib/company-service'

import { Header } from './header'
import { Filters } from './filters'
import { CompanyCard } from './company-card'
import { CompanyTable } from './company-table'
import { EmptyState } from './empty-state'
import { PaginationControls } from './pagination-controls'
import { Loader } from './loader'
import { ErrorMessage } from './error-message'
import { CompanyFormDialog } from './company-form-dialog'
import { DeleteConfirmDialog } from './delete-confirm-dialog'
import { SuccessOverlay } from './success-overlay'

const ITEMS_PER_PAGE = 6

export function CompaniesDirectory() {
  // Data fetching
  const { data: companies, error, isLoading } = useSWR('companies', fetchCompanies)

  // Filter states
  const [search, setSearch] = useState('')
  const [locationFilter, setLocationFilter] = useState('all')
  const [industryFilter, setIndustryFilter] = useState('all')
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc')
  const [viewMode, setViewMode] = useState<ViewMode>('cards')
  const [currentPage, setCurrentPage] = useState(1)

  // Dialog states
  const [formOpen, setFormOpen] = useState(false)
  const [editingCompany, setEditingCompany] = useState<Company | null>(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [deletingCompany, setDeletingCompany] = useState<Company | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Success overlay
  const [successMessage, setSuccessMessage] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)

  // Process data
  const processedData = useMemo(() => {
    if (!companies) return { companies: [], totalPages: 0 }

    const filtered = filterCompanies(companies, search, locationFilter, industryFilter)
    const sorted = sortCompanies(filtered, sortOrder)
    return paginateCompanies(sorted, currentPage, ITEMS_PER_PAGE)
  }, [companies, search, locationFilter, industryFilter, sortOrder, currentPage])

  // Reset to first page on filter change
  const handleSearchChange = useCallback((value: string) => {
    setSearch(value)
    setCurrentPage(1)
  }, [])

  const handleLocationChange = useCallback((value: string) => {
    setLocationFilter(value)
    setCurrentPage(1)
  }, [])

  const handleIndustryChange = useCallback((value: string) => {
    setIndustryFilter(value)
    setCurrentPage(1)
  }, [])

  // Add company
  const handleAddCompany = useCallback(() => {
    setEditingCompany(null)
    setFormOpen(true)
  }, [])

  // Edit company
  const handleEditCompany = useCallback((company: Company) => {
    setEditingCompany(company)
    setFormOpen(true)
  }, [])

  // Delete company
  const handleDeleteClick = useCallback((company: Company) => {
    setDeletingCompany(company)
    setDeleteDialogOpen(true)
  }, [])

  // Form submit
  const handleFormSubmit = async (data: Omit<Company, 'id'>) => {
    setIsSubmitting(true)
    try {
      if (editingCompany) {
        await updateCompany(editingCompany.id, data)
        setSuccessMessage('Company updated successfully!')
      } else {
        await addCompany(data)
        setSuccessMessage('Company added successfully!')
      }
      await mutate('companies')
      setFormOpen(false)
      setShowSuccess(true)
    } catch {
      // Handle error
    } finally {
      setIsSubmitting(false)
    }
  }

  // Confirm delete
  const handleConfirmDelete = async () => {
    if (!deletingCompany) return
    setIsSubmitting(true)
    try {
      await deleteCompany(deletingCompany.id)
      await mutate('companies')
      setDeleteDialogOpen(false)
      setSuccessMessage('Company deleted successfully!')
      setShowSuccess(true)
    } catch {
      // Handle error
    } finally {
      setIsSubmitting(false)
      setDeletingCompany(null)
    }
  }

  const hasFilters = search !== '' || locationFilter !== 'all' || industryFilter !== 'all'

  if (isLoading) {
    return (
      <div className="min-h-screen p-3 sm:p-4 md:p-6 lg:p-8">
        <Loader />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen p-3 sm:p-4 md:p-6 lg:p-8">
        <ErrorMessage message="Failed to load companies" onRetry={() => mutate('companies')} />
      </div>
    )
  }

  return (
    <div className="min-h-screen p-3 sm:p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6">
          <Header companyCount={companies?.length ?? 0} onAddCompany={handleAddCompany} />

          <Filters
            search={search}
            onSearchChange={handleSearchChange}
            location={locationFilter}
            onLocationChange={handleLocationChange}
            industry={industryFilter}
            onIndustryChange={handleIndustryChange}
            sortOrder={sortOrder}
            onSortChange={setSortOrder}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
          />

          {processedData.companies.length === 0 ? (
            <EmptyState hasFilters={hasFilters} onAddCompany={handleAddCompany} />
          ) : viewMode === 'cards' ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {processedData.companies.map((company) => (
                <CompanyCard
                  key={company.id}
                  company={company}
                  onEdit={handleEditCompany}
                  onDelete={handleDeleteClick}
                />
              ))}
            </div>
          ) : (
            <CompanyTable
              companies={processedData.companies}
              onEdit={handleEditCompany}
              onDelete={handleDeleteClick}
            />
          )}

          <PaginationControls
            currentPage={currentPage}
            totalPages={processedData.totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>

      <CompanyFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        company={editingCompany}
        onSubmit={handleFormSubmit}
        isLoading={isSubmitting}
      />

      <DeleteConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        company={deletingCompany}
        onConfirm={handleConfirmDelete}
        isLoading={isSubmitting}
      />

      <SuccessOverlay
        show={showSuccess}
        message={successMessage}
        onClose={() => setShowSuccess(false)}
      />
    </div>
  )
}
