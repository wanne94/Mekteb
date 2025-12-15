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
import { useLanguage } from "@/lib/contexts/LanguageContext"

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
  const { t } = useLanguage()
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
  const { organizations = [], loading: orgsLoading } = useOrganizations()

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
      setErrors({ organizationId: t('forms.mektebRequired') as string })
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
        newErrors.firstName = t('forms.childFirstNameRequired') as string
      }
      if (!formData.lastName?.trim()) {
        newErrors.lastName = t('forms.childLastNameRequired') as string
      }
      if (!formData.parentName?.trim()) {
        newErrors.parentName = t('forms.parentNameRequired') as string
      }
      if (!formData.dateOfBirth?.trim()) {
        newErrors.dateOfBirth = t('forms.dateOfBirthRequired') as string
      } else if (!validateDateFormat(formData.dateOfBirth)) {
        newErrors.dateOfBirth = t('forms.dateFormatError') as string
      }
      if (!formData.city?.trim()) {
        newErrors.city = t('forms.cityRequired') as string
      }

      // Podaci o roditelju
      if (!formData.parentFirstName?.trim()) {
        newErrors.parentFirstName = t('forms.parentFirstNameRequired') as string
      }
      if (!formData.parentLastName?.trim()) {
        newErrors.parentLastName = t('forms.parentLastNameRequired') as string
      }
      if (!formData.parentEmail?.trim()) {
        newErrors.parentEmail = t('forms.emailRequired') as string
      } else if (!validateEmail(formData.parentEmail)) {
        newErrors.parentEmail = t('forms.emailInvalid') as string
      }
      if (!formData.parentPhone?.trim()) {
        newErrors.parentPhone = t('forms.phoneRequired') as string
      } else if (!validatePhone(formData.parentPhone)) {
        newErrors.parentPhone = t('forms.phoneInvalid') as string
      }
    } else {
      // Student se upisuje sam
      if (!formData.firstName?.trim()) {
        newErrors.firstName = t('forms.yourFirstNameRequired') as string
      }
      if (!formData.lastName?.trim()) {
        newErrors.lastName = t('forms.yourLastNameRequired') as string
      }
      if (!formData.dateOfBirth?.trim()) {
        newErrors.dateOfBirth = t('forms.dateOfBirthRequired') as string
      } else if (!validateDateFormat(formData.dateOfBirth)) {
        newErrors.dateOfBirth = t('forms.dateFormatError') as string
      }
      if (!formData.parentEmail?.trim()) {
        newErrors.parentEmail = t('forms.emailRequired') as string
      } else if (!validateEmail(formData.parentEmail)) {
        newErrors.parentEmail = t('forms.emailInvalid') as string
      }
      if (!formData.parentPhone?.trim()) {
        newErrors.parentPhone = t('forms.phoneRequired') as string
      } else if (!validatePhone(formData.parentPhone)) {
        newErrors.parentPhone = t('forms.phoneInvalid') as string
      }
      if (!formData.city?.trim()) {
        newErrors.city = t('forms.cityRequired') as string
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
            <CardTitle className="text-2xl">{t('forms.chooseMekteb')}</CardTitle>
            <CardDescription>{t('forms.chooseMektebDesc')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="organization">
                {t('forms.mekteb')} <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.organizationId}
                onValueChange={(value) => handleChange("organizationId", value)}
              >
                <SelectTrigger id="organization">
                  <SelectValue placeholder={t('forms.selectMekteb') as string} />
                </SelectTrigger>
                <SelectContent>
                  {orgsLoading ? (
                    <SelectItem value="loading" disabled>{t('common.loading')}</SelectItem>
                  ) : (organizations || []).length === 0 ? (
                    <SelectItem value="empty" disabled>{t('forms.noMektebs')}</SelectItem>
                  ) : (
                    (organizations || []).map((org) => (
                      <SelectItem key={org.id} value={org.id}>
                        {org.name} - {org.city}
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
              {errors.organizationId && (
                <p className="text-sm text-red-600">{errors.organizationId}</p>
              )}
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button type="button" variant="outline" onClick={onCancel}>
                {t('common.cancel')}
              </Button>
              <Button type="button" onClick={handleNext}>
                {t('common.next')} →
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
            <CardTitle className="text-2xl">{t('forms.howEnroll')}</CardTitle>
            <CardDescription>{t('forms.howEnrollDesc')}</CardDescription>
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
                  <CardTitle className="text-lg">{t('forms.parent')}</CardTitle>
                  <CardDescription className="text-sm">
                    {t('forms.parentEnrollDesc')}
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
                  <CardTitle className="text-lg">{t('forms.student')}</CardTitle>
                  <CardDescription className="text-sm">
                    {t('forms.studentEnrollDesc')}
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>

            <div className="flex justify-between gap-3 pt-4">
              <Button type="button" variant="outline" onClick={handleBack}>
                ← {t('common.back')}
              </Button>
              <Button type="button" onClick={handleNext}>
                {t('common.next')} →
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
                {formData.userType === "parent" ? t('forms.childEnrollData') : t('forms.yourData')}
              </CardTitle>
              <CardDescription>
                {formData.userType === "parent"
                  ? t('forms.childEnrollDataDesc')
                  : t('forms.yourDataDesc')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* FORMA ZA RODITELJA */}
              {formData.userType === "parent" && (
                <>
                  {/* Podaci o djetetu */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-slate-900">{t('forms.childData')}</h3>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">
                          {t('forms.childFirstName')} <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) => handleChange("firstName", e.target.value)}
                          placeholder={t('forms.firstNamePlaceholder') as string}
                        />
                        {errors.firstName && (
                          <p className="text-sm text-red-600">{errors.firstName}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="lastName">
                          {t('forms.childLastName')} <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) => handleChange("lastName", e.target.value)}
                          placeholder={t('forms.lastNamePlaceholder') as string}
                        />
                        {errors.lastName && (
                          <p className="text-sm text-red-600">{errors.lastName}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="parentName">
                          {t('forms.parentNameLabel')} <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="parentName"
                          value={formData.parentName}
                          onChange={(e) => handleChange("parentName", e.target.value)}
                          placeholder={t('forms.parentNamePlaceholder') as string}
                        />
                        {errors.parentName && (
                          <p className="text-sm text-red-600">{errors.parentName}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="dateOfBirth">
                          {t('forms.dateOfBirth')} <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="dateOfBirth"
                          value={formData.dateOfBirth}
                          onChange={(e) => handleChange("dateOfBirth", e.target.value)}
                          placeholder={t('forms.dateOfBirthPlaceholder') as string}
                        />
                        {errors.dateOfBirth && (
                          <p className="text-sm text-red-600">{errors.dateOfBirth}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Podaci o roditelju */}
                  <div className="space-y-4 pt-4 border-t border-slate-200">
                    <h3 className="text-lg font-semibold text-slate-900">{t('forms.parentContactData')}</h3>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="parentFirstName">
                          {t('forms.parentFirstName')} <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="parentFirstName"
                          value={formData.parentFirstName}
                          onChange={(e) => handleChange("parentFirstName", e.target.value)}
                          placeholder={t('forms.parentNamePlaceholder') as string}
                        />
                        {errors.parentFirstName && (
                          <p className="text-sm text-red-600">{errors.parentFirstName}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="parentLastName">
                          {t('forms.parentLastName')} <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="parentLastName"
                          value={formData.parentLastName}
                          onChange={(e) => handleChange("parentLastName", e.target.value)}
                          placeholder={t('forms.lastNamePlaceholder') as string}
                        />
                        {errors.parentLastName && (
                          <p className="text-sm text-red-600">{errors.parentLastName}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="parentEmail">
                          {t('forms.email')} <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="parentEmail"
                          type="email"
                          value={formData.parentEmail}
                          onChange={(e) => handleChange("parentEmail", e.target.value)}
                          placeholder={t('forms.emailPlaceholder') as string}
                        />
                        {errors.parentEmail && (
                          <p className="text-sm text-red-600">{errors.parentEmail}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="parentPhone">
                          {t('forms.phone')} <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="parentPhone"
                          value={formData.parentPhone}
                          onChange={(e) => handleChange("parentPhone", e.target.value)}
                          placeholder={t('forms.phonePlaceholder') as string}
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
                    <h3 className="text-lg font-semibold text-slate-900">{t('forms.yourDataSection')}</h3>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">
                          {t('forms.yourFirstName')} <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) => handleChange("firstName", e.target.value)}
                          placeholder={t('forms.firstNamePlaceholder') as string}
                        />
                        {errors.firstName && (
                          <p className="text-sm text-red-600">{errors.firstName}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="lastName">
                          {t('forms.yourLastName')} <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) => handleChange("lastName", e.target.value)}
                          placeholder={t('forms.lastNamePlaceholder') as string}
                        />
                        {errors.lastName && (
                          <p className="text-sm text-red-600">{errors.lastName}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="dateOfBirth">
                          {t('forms.dateOfBirth')} <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="dateOfBirth"
                          value={formData.dateOfBirth}
                          onChange={(e) => handleChange("dateOfBirth", e.target.value)}
                          placeholder={t('forms.dateOfBirthPlaceholder') as string}
                        />
                        {errors.dateOfBirth && (
                          <p className="text-sm text-red-600">{errors.dateOfBirth}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="city">
                          {t('forms.city')} <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="city"
                          value={formData.city}
                          onChange={(e) => handleChange("city", e.target.value)}
                          placeholder={t('forms.cityPlaceholder') as string}
                        />
                        {errors.city && (
                          <p className="text-sm text-red-600">{errors.city}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="parentEmail">
                          {t('forms.email')} <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="parentEmail"
                          type="email"
                          value={formData.parentEmail}
                          onChange={(e) => handleChange("parentEmail", e.target.value)}
                          placeholder={t('forms.emailPlaceholder') as string}
                        />
                        {errors.parentEmail && (
                          <p className="text-sm text-red-600">{errors.parentEmail}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="parentPhone">
                          {t('forms.phone')} <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="parentPhone"
                          value={formData.parentPhone}
                          onChange={(e) => handleChange("parentPhone", e.target.value)}
                          placeholder={t('forms.phonePlaceholder') as string}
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
                      {t('forms.guardianData')} <span className="text-sm text-slate-500">({t('common.optional')})</span>
                    </h3>

                    <div className="space-y-2">
                      <Label htmlFor="parentName">{t('forms.guardianFullName')}</Label>
                      <Input
                        id="parentName"
                        value={formData.parentName}
                        onChange={(e) => handleChange("parentName", e.target.value)}
                        placeholder={t('forms.guardianNamePlaceholder') as string}
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Opcionalni podaci */}
              <div className="space-y-4 pt-4 border-t border-slate-200">
                <h3 className="text-lg font-semibold text-slate-900">
                  {t('forms.additionalInfo')} <span className="text-sm text-slate-500">({t('common.optional')})</span>
                </h3>

                <div className="space-y-2">
                  <Label htmlFor="address">{t('forms.address')}</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => handleChange("address", e.target.value)}
                    placeholder={t('forms.addressPlaceholder') as string}
                  />
                </div>

                {formData.userType === "parent" && (
                  <div className="space-y-2">
                    <Label htmlFor="city">
                      {t('forms.city')} <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => handleChange("city", e.target.value)}
                      placeholder={t('forms.cityPlaceholder') as string}
                    />
                    {errors.city && (
                      <p className="text-sm text-red-600">{errors.city}</p>
                    )}
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="notes">{t('forms.notes')}</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => handleChange("notes", e.target.value)}
                    placeholder={t('forms.notesPlaceholder') as string}
                    rows={3}
                  />
                </div>
              </div>

              {/* Dugmad */}
              <div className="flex justify-between gap-3 pt-4">
                <Button type="button" variant="outline" onClick={handleBack}>
                  ← {t('common.back')}
                </Button>
                <Button type="submit">
                  {formData.userType === "parent" ? t('forms.enrollChild') : t('forms.enrollSelf')}
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      )}
    </div>
  )
}
