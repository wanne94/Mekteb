"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface EditChildProfileFormProps {
  initialData: {
    firstName: string
    lastName: string
    parentName: string
    dateOfBirth: string // format: yyyy-mm-dd from database
    city?: string
    phone: string
  }
  onSubmit: (data: ChildProfileData) => void
  onCancel: () => void
}

export interface ChildProfileData {
  firstName: string
  lastName: string
  parentName: string
  dateOfBirth: string // will be converted to dd.mm.yyyy
  city?: string
  phone: string
}

export function EditChildProfileForm({ initialData, onSubmit, onCancel }: EditChildProfileFormProps) {
  // Convert yyyy-mm-dd to dd.mm.yyyy for display
  const convertToDisplayFormat = (isoDate: string): string => {
    if (!isoDate) return ""
    const [year, month, day] = isoDate.split("-")
    return `${day}.${month}.${year}`
  }

  // Convert dd.mm.yyyy to yyyy-mm-dd for storage
  const convertToISOFormat = (displayDate: string): string => {
    if (!displayDate) return ""
    const [day, month, year] = displayDate.split(".")
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`
  }

  const [formData, setFormData] = React.useState<ChildProfileData>({
    ...initialData,
    dateOfBirth: convertToDisplayFormat(initialData.dateOfBirth)
  })

  const [errors, setErrors] = React.useState<Partial<Record<keyof ChildProfileData, string>>>({})

  const handleChange = (field: keyof ChildProfileData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Očisti grešku za ovo polje kada korisnik počne da piše
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  const validateDateFormat = (date: string): boolean => {
    // Validacija formata dd.mm.yyyy
    const dateRegex = /^(\d{2})\.(\d{2})\.(\d{4})$/
    if (!dateRegex.test(date)) return false

    const [, day, month, year] = date.match(dateRegex) || []
    const dayNum = parseInt(day, 10)
    const monthNum = parseInt(month, 10)
    const yearNum = parseInt(year, 10)

    // Provjeri validnost datuma
    if (monthNum < 1 || monthNum > 12) return false
    if (dayNum < 1 || dayNum > 31) return false
    if (yearNum < 1900 || yearNum > new Date().getFullYear()) return false

    // Dodatna provjera za dane u mjesecu
    const daysInMonth = new Date(yearNum, monthNum, 0).getDate()
    if (dayNum > daysInMonth) return false

    return true
  }

  const validatePhone = (phone: string): boolean => {
    // Dozvoli format: +387 XX XXX XXX ili sličan
    const phoneRegex = /^\+?[0-9\s-]{9,}$/
    return phoneRegex.test(phone)
  }

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof ChildProfileData, string>> = {}

    // Obavezna polja
    if (!formData.firstName.trim()) {
      newErrors.firstName = "Ime je obavezno"
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Prezime je obavezno"
    }
    if (!formData.parentName.trim()) {
      newErrors.parentName = "Ime roditelja je obavezno"
    }
    if (!formData.dateOfBirth.trim()) {
      newErrors.dateOfBirth = "Datum rođenja je obavezan"
    } else if (!validateDateFormat(formData.dateOfBirth)) {
      newErrors.dateOfBirth = "Format mora biti: npr. 15.03.2010"
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Telefon je obavezan"
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = "Telefon nije validan"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (validateForm()) {
      // Convert date back to ISO format before submitting
      const dataToSubmit = {
        ...formData,
        dateOfBirth: convertToISOFormat(formData.dateOfBirth)
      }
      onSubmit(dataToSubmit)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">Izmjena profila djeteta</h3>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="firstName">
              Ime <span className="text-red-500">*</span>
            </Label>
            <Input
              id="firstName"
              value={formData.firstName}
              onChange={(e) => handleChange("firstName", e.target.value)}
              placeholder="npr. Ahmed"
            />
            {errors.firstName && (
              <p className="text-sm text-red-600">{errors.firstName}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="lastName">
              Prezime <span className="text-red-500">*</span>
            </Label>
            <Input
              id="lastName"
              value={formData.lastName}
              onChange={(e) => handleChange("lastName", e.target.value)}
              placeholder="npr. Mahmutović"
            />
            {errors.lastName && (
              <p className="text-sm text-red-600">{errors.lastName}</p>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="parentName">
              Ime roditelja <span className="text-red-500">*</span>
            </Label>
            <Input
              id="parentName"
              value={formData.parentName}
              onChange={(e) => handleChange("parentName", e.target.value)}
              placeholder="npr. Mustafa"
            />
            {errors.parentName && (
              <p className="text-sm text-red-600">{errors.parentName}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="dateOfBirth">
              Datum rođenja <span className="text-red-500">*</span>
            </Label>
            <Input
              id="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={(e) => handleChange("dateOfBirth", e.target.value)}
              placeholder="npr. 15.03.2010"
            />
            {errors.dateOfBirth && (
              <p className="text-sm text-red-600">{errors.dateOfBirth}</p>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="city">Grad</Label>
            <Input
              id="city"
              value={formData.city || ""}
              onChange={(e) => handleChange("city", e.target.value)}
              placeholder="npr. Sarajevo"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">
              Telefon <span className="text-red-500">*</span>
            </Label>
            <Input
              id="phone"
              value={formData.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              placeholder="npr. +387 61 123 456"
            />
            {errors.phone && (
              <p className="text-sm text-red-600">{errors.phone}</p>
            )}
          </div>
        </div>
      </div>

      {/* Dugmad */}
      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Otkaži
        </Button>
        <Button type="submit">
          Sačuvaj izmjene
        </Button>
      </div>
    </form>
  )
}
