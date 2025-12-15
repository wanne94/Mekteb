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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, FileText, Link2, FileImage, File } from "lucide-react";
import { apiClient } from "@/lib/api/client";
import { useLanguage } from "@/lib/contexts/LanguageContext";

type MaterialType = "TEXT" | "LINK" | "IMAGE" | "PDF";

interface AddMaterialDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
  lessonId: string;
  lessonTitle: string;
  organizationId: string;
  uploadedBy: string; // mualimId ili odgovorni korisnik
}

export function AddMaterialDialog({
  open,
  onOpenChange,
  onSuccess,
  lessonId,
  lessonTitle,
  organizationId,
  uploadedBy,
}: AddMaterialDialogProps) {
  const { t } = useLanguage();
  const [type, setType] = React.useState<MaterialType>("TEXT");

  const materialTypeOptions: { value: MaterialType; label: string; icon: React.ReactNode; description: string }[] = [
    {
      value: "TEXT",
      label: t('dialogs.addMaterial.typeText') as string,
      icon: <FileText className="w-4 h-4" />,
      description: t('dialogs.addMaterial.typeTextDesc') as string,
    },
    {
      value: "LINK",
      label: t('dialogs.addMaterial.typeLink') as string,
      icon: <Link2 className="w-4 h-4" />,
      description: t('dialogs.addMaterial.typeLinkDesc') as string,
    },
    {
      value: "IMAGE",
      label: t('dialogs.addMaterial.typeImage') as string,
      icon: <FileImage className="w-4 h-4" />,
      description: t('dialogs.addMaterial.typeImageDesc') as string,
    },
    {
      value: "PDF",
      label: t('dialogs.addMaterial.typePdf') as string,
      icon: <File className="w-4 h-4" />,
      description: t('dialogs.addMaterial.typePdfDesc') as string,
    },
  ];
  const [title, setTitle] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [content, setContent] = React.useState(""); // Za TEXT i LINK
  const [fileUrl, setFileUrl] = React.useState(""); // Za IMAGE i PDF
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  // Reset forme kada se otvori dialog
  React.useEffect(() => {
    if (open) {
      setType("TEXT");
      setTitle("");
      setDescription("");
      setContent("");
      setFileUrl("");
      setError(null);
    }
  }, [open]);

  const validateForm = (): string | null => {
    if (!title.trim()) {
      return t('dialogs.addMaterial.titleRequired') as string;
    }

    if (type === "TEXT" && !content.trim()) {
      return t('dialogs.addMaterial.textRequired') as string;
    }

    if (type === "LINK" && !content.trim()) {
      return t('dialogs.addMaterial.linkRequired') as string;
    }

    if (type === "LINK" && content.trim()) {
      try {
        new URL(content.trim());
      } catch {
        return t('dialogs.addMaterial.urlInvalid') as string;
      }
    }

    if (type === "IMAGE" && !fileUrl.trim()) {
      return t('dialogs.addMaterial.imageUrlRequired') as string;
    }

    if (type === "PDF" && !fileUrl.trim()) {
      return t('dialogs.addMaterial.pdfUrlRequired') as string;
    }

    if ((type === "IMAGE" || type === "PDF") && fileUrl.trim()) {
      try {
        new URL(fileUrl.trim());
      } catch {
        return t('dialogs.addMaterial.urlInvalid') as string;
      }
    }

    return null;
  };

  const handleSubmit = async () => {
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const payload = {
        organizationId,
        lessonId,
        type,
        title: title.trim(),
        description: description.trim() || undefined,
        content: type === "TEXT" || type === "LINK" ? content.trim() : undefined,
        fileUrl: type === "IMAGE" || type === "PDF" ? fileUrl.trim() : undefined,
        uploadedBy,
      };

      await apiClient.post(`/lessons/${lessonId}/materials`, payload);

      onOpenChange(false);
      onSuccess?.();
    } catch (err) {
      console.error("Error creating material:", err);
      setError(t('dialogs.addMaterial.errorCreating') as string);
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedTypeInfo = materialTypeOptions.find((opt) => opt.value === type);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[550px]">
        <DialogHeader>
          <DialogTitle>{t('dialogs.addMaterial.title')}</DialogTitle>
          <DialogDescription>
            {t('dialogs.addMaterial.description')}: <strong>{lessonTitle}</strong>
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          {/* Tip materijala */}
          <div className="grid gap-2">
            <Label htmlFor="type">{t('dialogs.addMaterial.materialType')}</Label>
            <Select value={type} onValueChange={(value) => setType(value as MaterialType)}>
              <SelectTrigger id="type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {materialTypeOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    <div className="flex items-center gap-2">
                      {option.icon}
                      <span>{option.label}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectedTypeInfo && (
              <p className="text-xs text-slate-500">{selectedTypeInfo.description}</p>
            )}
          </div>

          {/* Naslov */}
          <div className="grid gap-2">
            <Label htmlFor="title">{t('dialogs.addMaterial.titleLabel')}</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t('dialogs.addMaterial.titlePlaceholder') as string}
            />
          </div>

          {/* Opis (opcionalno) */}
          <div className="grid gap-2">
            <Label htmlFor="description">{t('dialogs.addMaterial.descriptionLabel')}</Label>
            <Input
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('dialogs.addMaterial.descriptionPlaceholder') as string}
            />
          </div>

          {/* Sadrzaj - zavisi od tipa */}
          {type === "TEXT" && (
            <div className="grid gap-2">
              <Label htmlFor="content">{t('dialogs.addMaterial.textContentLabel')}</Label>
              <Textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={t('dialogs.addMaterial.textContentPlaceholder') as string}
                rows={5}
              />
            </div>
          )}

          {type === "LINK" && (
            <div className="grid gap-2">
              <Label htmlFor="content">{t('dialogs.addMaterial.linkLabel')}</Label>
              <Input
                id="content"
                type="url"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={t('dialogs.addMaterial.linkPlaceholder') as string}
              />
              <p className="text-xs text-slate-500">
                {t('dialogs.addMaterial.linkHelp')}
              </p>
            </div>
          )}

          {type === "IMAGE" && (
            <div className="grid gap-2">
              <Label htmlFor="fileUrl">{t('dialogs.addMaterial.imageUrlLabel')}</Label>
              <Input
                id="fileUrl"
                type="url"
                value={fileUrl}
                onChange={(e) => setFileUrl(e.target.value)}
                placeholder={t('dialogs.addMaterial.imageUrlPlaceholder') as string}
              />
              <p className="text-xs text-slate-500">
                {t('dialogs.addMaterial.imageUrlHelp')}
              </p>
            </div>
          )}

          {type === "PDF" && (
            <div className="grid gap-2">
              <Label htmlFor="fileUrl">{t('dialogs.addMaterial.pdfUrlLabel')}</Label>
              <Input
                id="fileUrl"
                type="url"
                value={fileUrl}
                onChange={(e) => setFileUrl(e.target.value)}
                placeholder={t('dialogs.addMaterial.pdfUrlPlaceholder') as string}
              />
              <p className="text-xs text-slate-500">
                {t('dialogs.addMaterial.pdfUrlHelp')}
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
            {t('common.cancel')}
          </Button>
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                {t('dialogs.addMaterial.submitting')}
              </>
            ) : (
              t('dialogs.addMaterial.submit')
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
