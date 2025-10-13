"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface EnrollStudentFormProps {
  onSubmit: (data: StudentFormData) => void
  onCancel: () => void
}

export interface StudentFormData {
  // Podaci o djetetu
  firstName: string
  lastName: string
  parentName: string // Ime roditelja umjesto ime oca
  dateOfBirth: string // format: dd.mm.yyyy
  city: string // Grad

  // Podaci o roditelju
  parentFirstName: string
  parentLastName: string
  parentEmail: string
  parentPhone: string

  // Opcionalno
  address?: string
  notes?: string
}

export function EnrollStudentForm({ onSubmit, onCancel }: EnrollStudentFormProps) {
  const [formData, setFormData] = React.useState<StudentFormData>({
    firstName: "",
    lastName: "",
    parentName: "",
    dateOfBirth: "",
    city: "",
    parentFirstName: "",
    parentLastName: "",
    parentEmail: "",
    parentPhone: "",
    address: "",
    notes: "",
  })

  const [errors, setErrors] = React.useState<Partial<Record<keyof StudentFormData, string>>>({})

  const handleChange = (field: keyof StudentFormData, value: string) => {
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

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validatePhone = (phone: string): boolean => {
    // DozvoliFormat: +387 XX XXX XXX ili sličan
    const phoneRegex = /^\+?[0-9\s-]{9,}$/
    return phoneRegex.test(phone)
  }

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof StudentFormData, string>> = {}

    // Obavezna polja
    if (!formData.firstName.trim()) {
      newErrors.firstName = "Ime djeteta je obavezno"
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Prezime djeteta je obavezno"
    }
    if (!formData.parentName.trim()) {
      newErrors.parentName = "Ime roditelja je obavezno"
    }
    if (!formData.dateOfBirth.trim()) {
      newErrors.dateOfBirth = "Datum rođenja je obavezan"
    } else if (!validateDateFormat(formData.dateOfBirth)) {
      newErrors.dateOfBirth = "Format mora biti: npr. 15.03.2010"
    }
    if (!formData.city.trim()) {
      newErrors.city = "Grad je obavezan"
    }

    if (!formData.parentFirstName.trim()) {
      newErrors.parentFirstName = "Ime roditelja je obavezno"
    }
    if (!formData.parentLastName.trim()) {
      newErrors.parentLastName = "Prezime roditelja je obavezno"
    }
    if (!formData.parentEmail.trim()) {
      newErrors.parentEmail = "Email je obavezan"
    } else if (!validateEmail(formData.parentEmail)) {
      newErrors.parentEmail = "Email nije validan"
    }
    if (!formData.parentPhone.trim()) {
      newErrors.parentPhone = "Telefon je obavezan"
    } else if (!validatePhone(formData.parentPhone)) {
      newErrors.parentPhone = "Telefon nije validan"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (validateForm()) {
      onSubmit(formData)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* SEKCIJA: Podaci o djetetu */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">Podaci o djetetu</h3>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="firstName">
              Ime djeteta <span className="text-red-500">*</span>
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
              Prezime djeteta <span className="text-red-500">*</span>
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
      </div>

      {/* SEKCIJA: Podaci o roditelju */}
      <div className="space-y-4 pt-4 border-t border-slate-200">
        <h3 className="text-lg font-semibold text-slate-900">Kontakt podaci roditelja</h3>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="parentFirstName">
              Ime roditelja <span className="text-red-500">*</span>
            </Label>
            <Input
              id="parentFirstName"
              value={formData.parentFirstName}
              onChange={(e) => handleChange("parentFirstName", e.target.value)}
              placeholder="npr. Mustafa"
            />
            {errors.parentFirstName && (
              <p className="text-sm text-red-600">{errors.parentFirstName}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="parentLastName">
              Prezime roditelja <span className="text-red-500">*</span>
            </Label>
            <Input
              id="parentLastName"
              value={formData.parentLastName}
              onChange={(e) => handleChange("parentLastName", e.target.value)}
              placeholder="npr. Mahmutović"
            />
            {errors.parentLastName && (
              <p className="text-sm text-red-600">{errors.parentLastName}</p>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="parentEmail">
              Email <span className="text-red-500">*</span>
            </Label>
            <Input
              id="parentEmail"
              type="email"
              value={formData.parentEmail}
              onChange={(e) => handleChange("parentEmail", e.target.value)}
              placeholder="npr. mustafa@email.ba"
            />
            {errors.parentEmail && (
              <p className="text-sm text-red-600">{errors.parentEmail}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="parentPhone">
              Telefon <span className="text-red-500">*</span>
            </Label>
            <Input
              id="parentPhone"
              value={formData.parentPhone}
              onChange={(e) => handleChange("parentPhone", e.target.value)}
              placeholder="npr. +387 61 123 456"
            />
            {errors.parentPhone && (
              <p className="text-sm text-red-600">{errors.parentPhone}</p>
            )}
          </div>
        </div>
      </div>

      {/* SEKCIJA: Opcionalni podaci */}
      <div className="space-y-4 pt-4 border-t border-slate-200">
        <h3 className="text-lg font-semibold text-slate-900">Dodatne informacije (opcionalno)</h3>

        <div className="space-y-2">
          <Label htmlFor="address">Adresa</Label>
          <Input
            id="address"
            value={formData.address}
            onChange={(e) => handleChange("address", e.target.value)}
            placeholder="npr. Zmaja od Bosne 12"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="city">
            Grad <span className="text-red-500">*</span>
          </Label>
          <Input
            id="city"
            value={formData.city}
            onChange={(e) => handleChange("city", e.target.value)}
            placeholder="npr. Sarajevo"
          />
          {errors.city && (
            <p className="text-sm text-red-600">{errors.city}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="notes">Napomena</Label>
          <Textarea
            id="notes"
            value={formData.notes}
            onChange={(e) => handleChange("notes", e.target.value)}
            placeholder="Dodatne informacije ili posebne napomene..."
            rows={3}
          />
        </div>
      </div>

      {/* Dugmad */}
      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Otkaži
        </Button>
        <Button type="submit">
          Upiši dijete
        </Button>
      </div>
    </form>
  )
}
