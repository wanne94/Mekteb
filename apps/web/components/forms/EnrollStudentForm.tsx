"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useOrganizations } from "@/hooks/useOrganizations"

interface EnrollStudentFormProps {
  onSubmit: (data: StudentFormData) => void
  onCancel: () => void
}

export interface StudentFormData {
  organizationId: string
  userType: "parent" | "student"

  // Podaci o djetetu (kada se upisuje kao roditelj)
  firstName: string
  lastName: string
  parentName: string
  dateOfBirth: string
  city: string

  // Podaci o roditelju
  parentFirstName: string
  parentLastName: string
  parentEmail: string
  parentPhone: string

  // Opcionalno
  address?: string
  notes?: string
}

type FormStep = 1 | 2 | 3

export function EnrollStudentForm({ onSubmit, onCancel }: EnrollStudentFormProps) {
  const [currentStep, setCurrentStep] = React.useState<FormStep>(1)
  const [formData, setFormData] = React.useState<Partial<StudentFormData>>({
    organizationId: "",
    userType: "parent",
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
  const { organizations } = useOrganizations()

  const handleChange = (field: keyof StudentFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  const validateDateFormat = (date: string): boolean => {
    const dateRegex = /^(\d{2})\.(\d{2})\.(\d{4})$/
    if (!dateRegex.test(date)) return false

    const [, day, month, year] = date.match(dateRegex) || []
    const dayNum = parseInt(day, 10)
    const monthNum = parseInt(month, 10)
    const yearNum = parseInt(year, 10)

    if (monthNum < 1 || monthNum > 12) return false
    if (dayNum < 1 || dayNum > 31) return false
    if (yearNum < 1900 || yearNum > new Date().getFullYear()) return false

    const daysInMonth = new Date(yearNum, monthNum, 0).getDate()
    if (dayNum > daysInMonth) return false

    return true
  }

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^\+?[0-9\s-]{9,}$/
    return phoneRegex.test(phone)
  }

  const validateStep1 = (): boolean => {
    if (!formData.organizationId) {
      setErrors({ organizationId: "Morate izabrati mekteb" })
      return false
    }
    return true
  }

  const validateStep2 = (): boolean => {
    if (!formData.userType) {
      // User type error
      return false
    }
    return true
  }

  const validateStep3 = (): boolean => {
    const newErrors: Partial<Record<keyof StudentFormData, string>> = {}

    if (formData.userType === "parent") {
      // Podaci o djetetu
      if (!formData.firstName?.trim()) {
        newErrors.firstName = "Ime djeteta je obavezno"
      }
      if (!formData.lastName?.trim()) {
        newErrors.lastName = "Prezime djeteta je obavezno"
      }
      if (!formData.parentName?.trim()) {
        newErrors.parentName = "Ime roditelja je obavezno"
      }
      if (!formData.dateOfBirth?.trim()) {
        newErrors.dateOfBirth = "Datum rođenja je obavezan"
      } else if (!validateDateFormat(formData.dateOfBirth)) {
        newErrors.dateOfBirth = "Format mora biti: npr. 15.03.2010"
      }
      if (!formData.city?.trim()) {
        newErrors.city = "Grad je obavezan"
      }

      // Podaci o roditelju
      if (!formData.parentFirstName?.trim()) {
        newErrors.parentFirstName = "Ime roditelja je obavezno"
      }
      if (!formData.parentLastName?.trim()) {
        newErrors.parentLastName = "Prezime roditelja je obavezno"
      }
      if (!formData.parentEmail?.trim()) {
        newErrors.parentEmail = "Email je obavezan"
      } else if (!validateEmail(formData.parentEmail)) {
        newErrors.parentEmail = "Email nije validan"
      }
      if (!formData.parentPhone?.trim()) {
        newErrors.parentPhone = "Telefon je obavezan"
      } else if (!validatePhone(formData.parentPhone)) {
        newErrors.parentPhone = "Telefon nije validan"
      }
    } else {
      // Student se upisuje sam
      if (!formData.firstName?.trim()) {
        newErrors.firstName = "Vaše ime je obavezno"
      }
      if (!formData.lastName?.trim()) {
        newErrors.lastName = "Vaše prezime je obavezno"
      }
      if (!formData.dateOfBirth?.trim()) {
        newErrors.dateOfBirth = "Datum rođenja je obavezan"
      } else if (!validateDateFormat(formData.dateOfBirth)) {
        newErrors.dateOfBirth = "Format mora biti: npr. 15.03.2010"
      }
      if (!formData.parentEmail?.trim()) {
        newErrors.parentEmail = "Email je obavezan"
      } else if (!validateEmail(formData.parentEmail)) {
        newErrors.parentEmail = "Email nije validan"
      }
      if (!formData.parentPhone?.trim()) {
        newErrors.parentPhone = "Telefon je obavezan"
      } else if (!validatePhone(formData.parentPhone)) {
        newErrors.parentPhone = "Telefon nije validan"
      }
      if (!formData.city?.trim()) {
        newErrors.city = "Grad je obavezan"
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    let isValid = false

    if (currentStep === 1) {
      isValid = validateStep1()
    } else if (currentStep === 2) {
      isValid = validateStep2()
    }

    if (isValid) {
      setCurrentStep((prev) => Math.min(prev + 1, 3) as FormStep)
    }
  }

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1) as FormStep)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (validateStep3()) {
      onSubmit(formData as StudentFormData)
    }
  }

  const progressPercentage = (currentStep / 3) * 100

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-slate-600">
          <span>Korak {currentStep} od 3</span>
          <span>{Math.round(progressPercentage)}%</span>
        </div>
        <Progress value={progressPercentage} className="h-2" />
      </div>

      {/* Step 1: Izbor Mekteba */}
      {currentStep === 1 && (
        <Card className="border-2 border-blue-100">
          <CardHeader className="text-center">
            <div className="text-6xl mb-4">🕌</div>
            <CardTitle className="text-2xl">Izbor Mekteba</CardTitle>
            <CardDescription>U koji mekteb želite da se upišete?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="organization">
                Mekteb <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.organizationId}
                onValueChange={(value) => handleChange("organizationId", value)}
              >
                <SelectTrigger id="organization">
                  <SelectValue placeholder="Izaberite mekteb..." />
                </SelectTrigger>
                <SelectContent>
                  {organizations.map((org) => (
                    <SelectItem key={org.id} value={org.id}>
                      {org.name} - {org.city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.organizationId && (
                <p className="text-sm text-red-600">{errors.organizationId}</p>
              )}
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button type="button" variant="outline" onClick={onCancel}>
                Otkaži
              </Button>
              <Button type="button" onClick={handleNext}>
                Dalje →
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Izbor Tipa Korisnika */}
      {currentStep === 2 && (
        <Card className="border-2 border-blue-100">
          <CardHeader className="text-center">
            <div className="text-6xl mb-4">👤</div>
            <CardTitle className="text-2xl">Kako se upisujete?</CardTitle>
            <CardDescription>Izaberite da li upisujete dijete ili se sami upisujete</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Roditelj Card */}
              <Card
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  formData.userType === "parent"
                    ? "border-2 border-blue-500 bg-blue-50"
                    : "border-2 border-slate-200"
                }`}
                onClick={() => handleChange("userType", "parent")}
              >
                <CardHeader className="text-center">
                  <div className="text-5xl mb-2">👨‍👩‍👧</div>
                  <CardTitle className="text-lg">Roditelj</CardTitle>
                  <CardDescription className="text-sm">
                    Upisujem svoje dijete u mekteb
                  </CardDescription>
                </CardHeader>
              </Card>

              {/* Učenik Card */}
              <Card
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  formData.userType === "student"
                    ? "border-2 border-blue-500 bg-blue-50"
                    : "border-2 border-slate-200"
                }`}
                onClick={() => handleChange("userType", "student")}
              >
                <CardHeader className="text-center">
                  <div className="text-5xl mb-2">👨‍🎓</div>
                  <CardTitle className="text-lg">Učenik</CardTitle>
                  <CardDescription className="text-sm">
                    Upisujem sebe u mekteb
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>

            <div className="flex justify-between gap-3 pt-4">
              <Button type="button" variant="outline" onClick={handleBack}>
                ← Nazad
              </Button>
              <Button type="button" onClick={handleNext}>
                Dalje →
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Forma */}
      {currentStep === 3 && (
        <form onSubmit={handleSubmit} className="space-y-6">
          <Card className="border-2 border-blue-100">
            <CardHeader className="text-center">
              <div className="text-6xl mb-4">📝</div>
              <CardTitle className="text-2xl">
                {formData.userType === "parent" ? "Podaci za Upis Djeteta" : "Vaši Podaci"}
              </CardTitle>
              <CardDescription>
                {formData.userType === "parent"
                  ? "Unesite podatke o djetetu i roditelju"
                  : "Unesite vaše podatke za upis"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* FORMA ZA RODITELJA */}
              {formData.userType === "parent" && (
                <>
                  {/* Podaci o djetetu */}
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

                  {/* Podaci o roditelju */}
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
                </>
              )}

              {/* FORMA ZA UČENIKA */}
              {formData.userType === "student" && (
                <>
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-slate-900">Vaši podaci</h3>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">
                          Vaše ime <span className="text-red-500">*</span>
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
                          Vaše prezime <span className="text-red-500">*</span>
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
                          placeholder="npr. ahmed@email.ba"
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

                  {/* Podaci o staratelju (opcionalno) */}
                  <div className="space-y-4 pt-4 border-t border-slate-200">
                    <h3 className="text-lg font-semibold text-slate-900">
                      Podaci o staratelju <span className="text-sm text-slate-500">(opcionalno)</span>
                    </h3>

                    <div className="space-y-2">
                      <Label htmlFor="parentName">Ime i prezime staratelja</Label>
                      <Input
                        id="parentName"
                        value={formData.parentName}
                        onChange={(e) => handleChange("parentName", e.target.value)}
                        placeholder="npr. Mustafa Mahmutović"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Opcionalni podaci */}
              <div className="space-y-4 pt-4 border-t border-slate-200">
                <h3 className="text-lg font-semibold text-slate-900">
                  Dodatne informacije <span className="text-sm text-slate-500">(opcionalno)</span>
                </h3>

                <div className="space-y-2">
                  <Label htmlFor="address">Adresa</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => handleChange("address", e.target.value)}
                    placeholder="npr. Zmaja od Bosne 12"
                  />
                </div>

                {formData.userType === "parent" && (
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
                )}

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
              <div className="flex justify-between gap-3 pt-4">
                <Button type="button" variant="outline" onClick={handleBack}>
                  ← Nazad
                </Button>
                <Button type="submit">
                  {formData.userType === "parent" ? "Upiši dijete" : "Upiši se"} ✨
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      )}
    </div>
  )
}
