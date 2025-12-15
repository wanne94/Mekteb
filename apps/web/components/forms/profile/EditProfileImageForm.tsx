"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from "next/image"

interface EditProfileImageFormProps {
  currentImageUrl?: string | null
  onSubmit: (imageUrl: string) => void
  onCancel: () => void
}

export function EditProfileImageForm({ currentImageUrl, onSubmit, onCancel }: EditProfileImageFormProps) {
  const [imageUrl, setImageUrl] = React.useState<string>(currentImageUrl || "")
  const [previewUrl, setPreviewUrl] = React.useState<string>(currentImageUrl || "")
  const [error, setError] = React.useState<string>("")
  const [imageError, setImageError] = React.useState<boolean>(false)

  const validateImageUrl = (url: string): boolean => {
    if (!url.trim()) {
      setError("URL slike je obavezan")
      return false
    }

    // Osnovna validacija URL-a
    try {
      new URL(url)
    } catch {
      setError("URL nije validan")
      return false
    }

    // Provjeri da li URL završava sa slikovnim ekstenzijama
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg']
    const hasImageExtension = imageExtensions.some(ext =>
      url.toLowerCase().includes(ext)
    )

    if (!hasImageExtension) {
      setError("URL mora biti slika (.jpg, .png, .gif, .webp, .svg)")
      return false
    }

    return true
  }

  const handlePreview = () => {
    setError("")
    setImageError(false)

    if (validateImageUrl(imageUrl)) {
      setPreviewUrl(imageUrl)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (validateImageUrl(imageUrl)) {
      onSubmit(imageUrl)
    }
  }

  const handleImageLoadError = () => {
    setImageError(true)
    setError("Slika se ne može učitati. Provjerite URL.")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">Izmjena profilne slike</h3>

        {/* Trenutna slika ili preview */}
        {previewUrl && !imageError && (
          <div className="space-y-2">
            <Label>
              {previewUrl === currentImageUrl ? "Trenutna slika" : "Preview nove slike"}
            </Label>
            <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-slate-200 bg-slate-100">
              <Image
                src={previewUrl}
                alt="Profilna slika"
                fill
                className="object-cover"
                onError={handleImageLoadError}
              />
            </div>
          </div>
        )}

        {/* Placeholder ako nema slike */}
        {!previewUrl && (
          <div className="space-y-2">
            <Label>Trenutna slika</Label>
            <div className="w-32 h-32 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 text-4xl">
              👤
            </div>
          </div>
        )}

        {/* Input za URL slike */}
        <div className="space-y-2">
          <Label htmlFor="imageUrl">
            URL profilne slike <span className="text-red-500">*</span>
          </Label>
          <Input
            id="imageUrl"
            type="url"
            value={imageUrl}
            onChange={(e) => {
              setImageUrl(e.target.value)
              setError("")
              setImageError(false)
            }}
            placeholder="https://primjer.com/slika.jpg"
          />
          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}
          <p className="text-xs text-slate-500">
            Podržani formati: JPG, PNG, GIF, WebP, SVG
          </p>
        </div>

        {/* Dugme za preview */}
        <Button
          type="button"
          variant="outline"
          onClick={handlePreview}
          className="w-full"
        >
          👁️ Pregledaj sliku
        </Button>
      </div>

      {/* Dugmad */}
      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Otkaži
        </Button>
        <Button type="submit">
          Sačuvaj sliku
        </Button>
      </div>
    </form>
  )
}
