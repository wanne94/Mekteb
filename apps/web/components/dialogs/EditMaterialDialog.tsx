"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Loader2, FileText, Link2, FileImage, File } from "lucide-react";
import { apiClient } from "@/lib/api/client";

type MaterialType = "TEXT" | "LINK" | "IMAGE" | "PDF";

interface Material {
  id: string;
  type: MaterialType;
  title: string;
  description?: string;
  content?: string;
  fileUrl?: string;
}

interface EditMaterialDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
  material: Material | null;
}

const typeLabels: Record<MaterialType, { label: string; icon: React.ReactNode }> = {
  TEXT: { label: "Tekst", icon: <FileText className="w-4 h-4" /> },
  LINK: { label: "Link", icon: <Link2 className="w-4 h-4" /> },
  IMAGE: { label: "Slika", icon: <FileImage className="w-4 h-4" /> },
  PDF: { label: "PDF", icon: <File className="w-4 h-4" /> },
};

export function EditMaterialDialog({
  open,
  onOpenChange,
  onSuccess,
  material,
}: EditMaterialDialogProps) {
  const [title, setTitle] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [content, setContent] = React.useState("");
  const [fileUrl, setFileUrl] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  // Popuni formu kada se materijal promijeni
  React.useEffect(() => {
    if (material && open) {
      setTitle(material.title || "");
      setDescription(material.description || "");
      setContent(material.content || "");
      setFileUrl(material.fileUrl || "");
      setError(null);
    }
  }, [material, open]);

  const validateForm = (): string | null => {
    if (!material) return "Materijal nije odabran";

    if (!title.trim()) {
      return "Naslov je obavezan";
    }

    if (material.type === "TEXT" && !content.trim()) {
      return "Tekstualni sadrzaj je obavezan";
    }

    if (material.type === "LINK" && !content.trim()) {
      return "Link je obavezan";
    }

    if (material.type === "LINK" && content.trim()) {
      try {
        new URL(content.trim());
      } catch {
        return "Unesite ispravan URL (npr. https://example.com)";
      }
    }

    if (material.type === "IMAGE" && !fileUrl.trim()) {
      return "URL slike je obavezan";
    }

    if (material.type === "PDF" && !fileUrl.trim()) {
      return "URL PDF dokumenta je obavezan";
    }

    if ((material.type === "IMAGE" || material.type === "PDF") && fileUrl.trim()) {
      try {
        new URL(fileUrl.trim());
      } catch {
        return "Unesite ispravan URL";
      }
    }

    return null;
  };

  const handleSubmit = async () => {
    if (!material) return;

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const payload = {
        title: title.trim(),
        description: description.trim() || undefined,
        content: material.type === "TEXT" || material.type === "LINK" ? content.trim() : undefined,
        fileUrl: material.type === "IMAGE" || material.type === "PDF" ? fileUrl.trim() : undefined,
      };

      await apiClient.put(`/materials/${material.id}`, payload);

      onOpenChange(false);
      onSuccess?.();
    } catch (err) {
      console.error("Error updating material:", err);
      setError("Greska prilikom azuriranja materijala");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!material) return null;

  const typeInfo = typeLabels[material.type];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[550px]">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <DialogTitle>Uredi materijal</DialogTitle>
            <Badge variant="outline" className="flex items-center gap-1">
              {typeInfo.icon}
              {typeInfo.label}
            </Badge>
          </div>
          <DialogDescription>
            Izmjenite detalje materijala
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          {/* Naslov */}
          <div className="grid gap-2">
            <Label htmlFor="edit-title">Naslov *</Label>
            <Input
              id="edit-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Naslov materijala"
            />
          </div>

          {/* Opis (opcionalno) */}
          <div className="grid gap-2">
            <Label htmlFor="edit-description">Opis (opcionalno)</Label>
            <Input
              id="edit-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Kratki opis materijala"
            />
          </div>

          {/* Sadrzaj - zavisi od tipa */}
          {material.type === "TEXT" && (
            <div className="grid gap-2">
              <Label htmlFor="edit-content">Tekstualni sadrzaj *</Label>
              <Textarea
                id="edit-content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Unesite tekstualni sadrzaj..."
                rows={5}
              />
            </div>
          )}

          {material.type === "LINK" && (
            <div className="grid gap-2">
              <Label htmlFor="edit-content">Link *</Label>
              <Input
                id="edit-content"
                type="url"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
              />
              <p className="text-xs text-slate-500">
                Unesite puni URL (YouTube video, web stranica, itd.)
              </p>
            </div>
          )}

          {material.type === "IMAGE" && (
            <div className="grid gap-2">
              <Label htmlFor="edit-fileUrl">URL slike *</Label>
              <Input
                id="edit-fileUrl"
                type="url"
                value={fileUrl}
                onChange={(e) => setFileUrl(e.target.value)}
                placeholder="https://example.com/slika.jpg"
              />
              <p className="text-xs text-slate-500">
                Unesite direktni link do slike
              </p>
            </div>
          )}

          {material.type === "PDF" && (
            <div className="grid gap-2">
              <Label htmlFor="edit-fileUrl">URL PDF dokumenta *</Label>
              <Input
                id="edit-fileUrl"
                type="url"
                value={fileUrl}
                onChange={(e) => setFileUrl(e.target.value)}
                placeholder="https://example.com/dokument.pdf"
              />
              <p className="text-xs text-slate-500">
                Unesite direktni link do PDF dokumenta
              </p>
            </div>
          )}

          {/* Error poruka */}
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting}>
            Otkazi
          </Button>
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Spremam...
              </>
            ) : (
              "Sacuvaj izmjene"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
