"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useMualims } from "@/hooks/useMualims"
import { stepenNames } from "@/lib/constants"
import { useLanguage } from "@/lib/contexts/LanguageContext"

interface CreateClassFormProps {
  onSubmit: (data: ClassFormData) => void
  onCancel: () => void
  organizationId?: string
}

export interface ClassFormData {
  naziv: string
  stepen: 1 | 2 | 3 | 4 | 5
  mualimId: number
}

export function CreateClassForm({ onSubmit, onCancel, organizationId }: CreateClassFormProps) {
  const { mualims } = useMualims({ organizationId: organizationId || undefined })
  const { t } = useLanguage()

  const [formData, setFormData] = React.useState<ClassFormData>({
    naziv: "",
    stepen: 1,
    mualimId: 0,
  })

  const [errors, setErrors] = React.useState<Partial<Record<keyof ClassFormData, string>>>({})

  const handleChange = (field: keyof ClassFormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Očisti grešku za ovo polje kada korisnik počne da mijenja
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof ClassFormData, string>> = {}

    // Obavezna polja
    if (!formData.naziv.trim()) {
      newErrors.naziv = t('forms.classNameRequired') as string
    }
    if (!formData.stepen || formData.stepen < 1 || formData.stepen > 5) {
      newErrors.stepen = t('forms.stepenRange') as string
    }
    // Mualim nije obavezan - može biti 0 (bez mualima)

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
      {/* SEKCIJA: Podaci o razredu */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">{t('forms.classData')}</h3>

        <div className="space-y-2">
          <Label htmlFor="naziv">
            {t('forms.className')} <span className="text-red-500">*</span>
          </Label>
          <Input
            id="naziv"
            value={formData.naziv}
            onChange={(e) => handleChange("naziv", e.target.value)}
            placeholder={t('forms.classNamePlaceholder') as string}
          />
          {errors.naziv && (
            <p className="text-sm text-red-600">{errors.naziv}</p>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="stepen">
              {t('forms.stepen')} <span className="text-red-500">*</span>
            </Label>
            <Select
              value={formData.stepen.toString()}
              onValueChange={(value) => handleChange("stepen", parseInt(value) as 1 | 2 | 3 | 4 | 5)}
            >
              <SelectTrigger id="stepen">
                <SelectValue placeholder={t('forms.selectStepen') as string} />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 4, 5].map((stepen) => (
                  <SelectItem key={stepen} value={stepen.toString()}>
                    {stepenNames[stepen as keyof typeof stepenNames]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.stepen && (
              <p className="text-sm text-red-600">{errors.stepen}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="mualim">
              {t('forms.mualim')} <span className="text-slate-500">({t('common.optional')})</span>
            </Label>
            <Select
              value={formData.mualimId.toString()}
              onValueChange={(value) => handleChange("mualimId", parseInt(value))}
            >
              <SelectTrigger id="mualim">
                <SelectValue placeholder={t('forms.selectMualim') as string} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0">{t('forms.noMualim')}</SelectItem>
                {mualims.map((mualim) => (
                  <SelectItem key={mualim.id} value={mualim.id}>
                    {mualim.firstName} {mualim.lastName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.mualimId && (
              <p className="text-sm text-red-600">{errors.mualimId}</p>
            )}
          </div>
        </div>
      </div>

      {/* Dugmad */}
      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          {t('common.cancel')}
        </Button>
        <Button type="submit">
          {t('forms.createClass')}
        </Button>
      </div>
    </form>
  )
}
