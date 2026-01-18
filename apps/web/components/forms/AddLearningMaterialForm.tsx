"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useMaterials, MaterialType } from "@/hooks/useMaterials";
import { FileImage, FileText, Link2, Upload } from "lucide-react";

type LearningMaterialType = "text" | "link" | "image" | "pdf";

interface AddLearningMaterialFormProps {
  subjectId: string;
  razredId?: string;
  orgSlug: string;
  isOpen: boolean;
  onSuccess: () => void;
  onCancel: () => void;
}

// Map local type to API type
const typeToApiType: Record<LearningMaterialType, MaterialType> = {
  text: "TEXT",
  link: "LINK",
  image: "IMAGE",
  pdf: "PDF",
};

export function AddLearningMaterialForm({
  subjectId,
  razredId,
  orgSlug,
  isOpen,
  onSuccess,
  onCancel,
}: AddLearningMaterialFormProps) {
  const [type, setType] = useState<LearningMaterialType>("text");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [fileUrl, setFileUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const { createMaterial } = useMaterials({ organizationId: orgSlug, autoFetch: false });

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setFileUrl(""); // Reset while uploading

      // Upload file to server
      try {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("type", type);

        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.error || "Upload failed");
        }

        const result = await response.json();
        setFileUrl(result.url);
      } catch (error) {
        console.error("Upload error:", error);
        alert("Greška pri uploadu fajla. Molimo pokušajte ponovo.");
        setSelectedFile(null);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validacija
    if (!title.trim()) {
      alert("Naslov je obavezan!");
      setIsSubmitting(false);
      return;
    }

    if (type === "link" && !content.trim()) {
      alert("URL je obavezan za link tip!");
      setIsSubmitting(false);
      return;
    }

    if ((type === "image" || type === "pdf") && !fileUrl) {
      alert("Morate odabrati fajl!");
      setIsSubmitting(false);
      return;
    }

    if (type === "text" && !content.trim()) {
      alert("Tekstualni sadržaj je obavezan!");
      setIsSubmitting(false);
      return;
    }

    // Dodaj materijal
    try {
      const newMaterial = await createMaterial({
        organizationId: orgSlug,
        razredId: razredId,
        subjectId,
        type: typeToApiType[type],
        title: title.trim(),
        description: description.trim() || undefined,
        content: content.trim() || undefined,
        fileUrl: fileUrl || undefined,
        thumbnailUrl: type === "image" ? fileUrl : undefined,
        uploadedBy: "", // Will be set by API based on session
      });

      console.log("Material added:", newMaterial);

      // Reset forme
      setTitle("");
      setDescription("");
      setContent("");
      setFileUrl("");
      setSelectedFile(null);
      setType("text");
      setIsSubmitting(false);

      // Zatvori dialog i obavijesti parent
      onSuccess();
    } catch (error) {
      console.error("Error adding material:", error);
      alert("Greška pri dodavanju materijala!");
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    // Reset forme
    setTitle("");
    setDescription("");
    setContent("");
    setFileUrl("");
    setSelectedFile(null);
    setType("text");
    onCancel();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleCancel()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Dodaj novi materijal za učenje</DialogTitle>
          <DialogDescription>
            Uploadujte materijal koji će biti dostupan učenicima za učenje.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Tip materijala */}
          <div className="space-y-2">
            <Label htmlFor="type">Tip materijala *</Label>
            <Select
              value={type}
              onValueChange={(value) => {
                setType(value as LearningMaterialType);
                setContent("");
                setFileUrl("");
                setSelectedFile(null);
              }}
            >
              <SelectTrigger id="type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="text">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    <span>📝 Tekstualni sadržaj</span>
                  </div>
                </SelectItem>
                <SelectItem value="link">
                  <div className="flex items-center gap-2">
                    <Link2 className="w-4 h-4" />
                    <span>🔗 Link (YouTube, članak, itd.)</span>
                  </div>
                </SelectItem>
                <SelectItem value="image">
                  <div className="flex items-center gap-2">
                    <FileImage className="w-4 h-4" />
                    <span>🖼️ Slika</span>
                  </div>
                </SelectItem>
                <SelectItem value="pdf">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    <span>📄 PDF dokument</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Naslov */}
          <div className="space-y-2">
            <Label htmlFor="title">Naslov *</Label>
            <Input
              id="title"
              placeholder="Npr. 'Uvod u Teuhid'"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          {/* Opis */}
          <div className="space-y-2">
            <Label htmlFor="description">Opis (opcionalno)</Label>
            <Textarea
              id="description"
              placeholder="Kratki opis materijala..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
            />
          </div>

          {/* Dinamički content prema tipu */}
          {type === "text" && (
            <div className="space-y-2">
              <Label htmlFor="content">Tekstualni sadržaj *</Label>
              <Textarea
                id="content"
                placeholder="Unesite tekstualni sadržaj lekcije..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={8}
                required
              />
            </div>
          )}

          {type === "link" && (
            <div className="space-y-2">
              <Label htmlFor="url">URL adresa *</Label>
              <Input
                id="url"
                type="url"
                placeholder="https://www.youtube.com/watch?v=..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              />
              <p className="text-xs text-muted-foreground">
                Unesite link ka YouTube videu, članku ili drugom web sadržaju
              </p>
            </div>
          )}

          {(type === "image" || type === "pdf") && (
            <div className="space-y-2">
              <Label htmlFor="file">
                {type === "image" ? "Odaberite sliku *" : "Odaberite PDF *"}
              </Label>
              <div className="flex items-center gap-3">
                <Input
                  id="file"
                  type="file"
                  accept={type === "image" ? "image/*" : ".pdf"}
                  onChange={handleFileChange}
                  className="flex-1"
                  required
                />
                <Upload className="w-5 h-5 text-muted-foreground" />
              </div>
              {selectedFile && (
                <div className={`p-3 border rounded-md ${fileUrl ? 'bg-green-50 border-green-200' : 'bg-yellow-50 border-yellow-200'}`}>
                  <p className={`text-sm ${fileUrl ? 'text-green-700' : 'text-yellow-700'}`}>
                    {fileUrl ? '✓' : '⏳'} Odabran fajl: <strong>{selectedFile.name}</strong>
                  </p>
                  <p className={`text-xs mt-1 ${fileUrl ? 'text-green-600' : 'text-yellow-600'}`}>
                    {fileUrl ? `Uploadovan: ${fileUrl}` : 'Upload u toku...'}
                  </p>
                </div>
              )}
            </div>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              disabled={isSubmitting}
            >
              Otkaži
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Dodajem..." : "Dodaj materijal"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
