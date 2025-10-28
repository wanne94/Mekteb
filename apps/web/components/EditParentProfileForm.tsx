"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface EditParentProfileFormProps {
  initialData: {
    firstName: string
    lastName: string
    email: string
    phone: string
  }
  onSubmit: (data: ParentProfileData) => void
  onCancel: () => void
}

export interface ParentProfileData {
  firstName: string
  lastName: string
  email: string
  phone: string
}

export function EditParentProfileForm({ initialData, onSubmit, onCancel }: EditParentProfileFormProps) {
  const [formData, setFormData] = React.useState<ParentProfileData>(initialData)
  const [errors, setErrors] = React.useState<Partial<Record<keyof ParentProfileData, string>>>({})

  const handleChange = (field: keyof ParentProfileData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Očisti grešku za ovo polje kada korisnik počne da piše
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validatePhone = (phone: string): boolean => {
    // Dozvoli format: +387 XX XXX XXX ili sličan
    const phoneRegex = /^\+?[0-9\s-]{9,}$/
    return phoneRegex.test(phone)
  }

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof ParentProfileData, string>> = {}

    // Obavezna polja
    if (!formData.firstName.trim()) {
      newErrors.firstName = "Ime je obavezno"
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Prezime je obavezno"
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email je obavezan"
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Email nije validan"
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
      onSubmit(formData)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">Izmjena profila</h3>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="firstName">
              Ime <span className="text-red-500">*</span>
            </Label>
            <Input
              id="firstName"
              value={formData.firstName}
              onChange={(e) => handleChange("firstName", e.target.value)}
              placeholder="npr. Mustafa"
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
            <Label htmlFor="email">
              Email <span className="text-red-500">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="npr. mustafa@email.ba"
            />
            {errors.email && (
              <p className="text-sm text-red-600">{errors.email}</p>
            )}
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
