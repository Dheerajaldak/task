import { useState, useEffect } from 'react'
import { Loader2 } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Company } from '@/lib/types'

const locations = ['San Francisco', 'Austin', 'Boston', 'New York', 'Seattle', 'Chicago', 'Denver', 'San Diego']
const industries = ['Technology', 'Energy', 'Healthcare', 'Finance', 'Education', 'Retail']

interface CompanyFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  company: Company | null
  onSubmit: (data: Omit<Company, 'id'>) => Promise<void>
  isLoading: boolean
}

export function CompanyFormDialog({
  open,
  onOpenChange,
  company,
  onSubmit,
  isLoading,
}: CompanyFormDialogProps) {
  const [name, setName] = useState('')
  const [location, setLocation] = useState('')
  const [industry, setIndustry] = useState('')
  const [description, setDescription] = useState('')

  const isEdit = !!company

  useEffect(() => {
    if (company) {
      setName(company.name)
      setLocation(company.location)
      setIndustry(company.industry)
      setDescription(company.description)
    } else {
      setName('')
      setLocation('')
      setIndustry('')
      setDescription('')
    }
  }, [company, open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !location || !industry || !description) return
    await onSubmit({ name, location, industry, description })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Edit Company' : 'Add New Company'}</DialogTitle>
          <DialogDescription>
            {isEdit
              ? 'Update the company information below.'
              : 'Fill in the details to add a new company.'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Company Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter company name"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="location">Location</Label>
              <Select value={location} onValueChange={setLocation} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((loc) => (
                    <SelectItem key={loc} value={loc}>
                      {loc}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="industry">Industry</Label>
              <Select value={industry} onValueChange={setIndustry} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select industry" />
                </SelectTrigger>
                <SelectContent>
                  {industries.map((ind) => (
                    <SelectItem key={ind} value={ind}>
                      {ind}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter company description"
                rows={3}
                required
              />
            </div>
          </div>
          <DialogFooter className="gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="w-full sm:w-auto">
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isEdit ? 'Save Changes' : 'Add Company'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
