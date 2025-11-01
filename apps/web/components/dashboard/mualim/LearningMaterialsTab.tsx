"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  LearningMaterial,
  getMaterialsForSubject,
  deleteMaterial,
} from "@mekteb/shared";
import { AddLearningMaterialForm } from "@/components/forms/AddLearningMaterialForm";
import {
  FileText,
  Link2,
  FileImage,
  File,
  Plus,
  Trash2,
  ExternalLink,
  Eye,
  Download,
} from "lucide-react";

interface LearningMaterialsTabProps {
  classId: number;
  oblastNaziv: string;
  subjectId: number;
  mualimId: number;
  orgSlug: string;
}

export function LearningMaterialsTab({
  classId,
  oblastNaziv,
  subjectId,
  mualimId,
  orgSlug,
}: LearningMaterialsTabProps) {
  const [materials, setMaterials] = useState<LearningMaterial[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [materialToDelete, setMaterialToDelete] = useState<number | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  // Učitaj materijale
  useEffect(() => {
    const loadedMaterials = getMaterialsForSubject(classId, oblastNaziv, subjectId);
    setMaterials(loadedMaterials);
  }, [classId, oblastNaziv, subjectId, refreshKey]);

  const handleAddSuccess = () => {
    setIsAddDialogOpen(false);
    setRefreshKey((prev) => prev + 1);
  };

  const handleDeleteClick = (materialId: number) => {
    setMaterialToDelete(materialId);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (materialToDelete !== null) {
      const success = deleteMaterial(materialToDelete);
      if (success) {
        setRefreshKey((prev) => prev + 1);
        setDeleteDialogOpen(false);
        setMaterialToDelete(null);
      } else {
        alert("Greška pri brisanju materijala!");
      }
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "text":
        return <FileText className="w-8 h-8" />;
      case "link":
        return <Link2 className="w-8 h-8" />;
      case "image":
        return <FileImage className="w-8 h-8" />;
      case "pdf":
        return <File className="w-8 h-8" />;
      default:
        return <FileText className="w-8 h-8" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "text":
        return "📝 Tekst";
      case "link":
        return "🔗 Link";
      case "image":
        return "🖼️ Slika";
      case "pdf":
        return "📄 PDF";
      default:
        return "📄 Dokument";
    }
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case "text":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "link":
        return "bg-purple-100 text-purple-700 border-purple-200";
      case "image":
        return "bg-green-100 text-green-700 border-green-200";
      case "pdf":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("bs-BA", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const handleViewMaterial = (material: LearningMaterial) => {
    if (material.type === "link" && material.content) {
      window.open(material.content, "_blank");
    } else if (material.type === "image" && material.fileUrl) {
      // U pravoj aplikaciji bi ovo otvorilo sliku u lightbox-u
      alert(`Otvaranje slike: ${material.fileUrl}\n\n(U pravoj aplikaciji bi se otvorila slika)`);
    } else if (material.type === "pdf" && material.fileUrl) {
      // U pravoj aplikaciji bi ovo otvorilo PDF u novom tabu
      alert(`Otvaranje PDF-a: ${material.fileUrl}\n\n(U pravoj aplikaciji bi se otvorio PDF)`);
    } else if (material.type === "text" && material.content) {
      alert(`Sadržaj:\n\n${material.content}`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold">Materijali za učenje</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Uploadujte slike, PDF-ove, tekstove ili linkove kao materijal za učenike
          </p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Dodaj materijal
        </Button>
      </div>

      {/* Materijali grid */}
      {materials.length === 0 ? (
        <Card>
          <CardContent className="py-12">
            <div className="text-center">
              <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">Nema materijala za učenje</h3>
              <p className="text-muted-foreground mb-4">
                Dodajte prvi materijal kako bi učenici imali pristup resursima za učenje
              </p>
              <Button onClick={() => setIsAddDialogOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Dodaj prvi materijal
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {materials.map((material) => (
            <Card
              key={material.id}
              className="hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="text-slate-600">{getTypeIcon(material.type)}</div>
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-base truncate">
                        {material.title}
                      </CardTitle>
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className={getTypeBadgeColor(material.type)}
                  >
                    {getTypeLabel(material.type)}
                  </Badge>
                </div>
                {material.description && (
                  <CardDescription className="mt-2 line-clamp-2">
                    {material.description}
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Datum */}
                <div className="text-xs text-muted-foreground">
                  📅 Dodato: {formatDate(material.uploadedAt)}
                </div>

                {/* Preview sadržaja */}
                {material.type === "text" && material.content && (
                  <div className="p-3 bg-slate-50 rounded-md border">
                    <p className="text-xs text-slate-600 line-clamp-3">
                      {material.content}
                    </p>
                  </div>
                )}

                {material.type === "link" && material.content && (
                  <div className="p-3 bg-purple-50 rounded-md border border-purple-200">
                    <p className="text-xs text-purple-700 truncate flex items-center gap-2">
                      <ExternalLink className="w-3 h-3" />
                      {material.content}
                    </p>
                  </div>
                )}

                {material.type === "image" && material.thumbnailUrl && (
                  <div className="aspect-video bg-slate-100 rounded-md border flex items-center justify-center">
                    <FileImage className="w-12 h-12 text-slate-400" />
                    <p className="text-xs text-slate-500 ml-2">Preview slike</p>
                  </div>
                )}

                {material.type === "pdf" && (
                  <div className="p-3 bg-red-50 rounded-md border border-red-200 flex items-center gap-2">
                    <File className="w-5 h-5 text-red-600" />
                    <p className="text-xs text-red-700 flex-1 truncate">
                      {material.fileUrl?.split("/").pop() || "dokument.pdf"}
                    </p>
                  </div>
                )}

                {/* Akcije */}
                <div className="flex gap-2 pt-2 border-t">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleViewMaterial(material)}
                  >
                    {material.type === "link" ? (
                      <>
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Otvori
                      </>
                    ) : material.type === "pdf" ? (
                      <>
                        <Download className="w-4 h-4 mr-1" />
                        Preuzmi
                      </>
                    ) : (
                      <>
                        <Eye className="w-4 h-4 mr-1" />
                        Pogledaj
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDeleteClick(material.id)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Info box */}
      <Card className="border-blue-200 bg-blue-50">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <span className="text-2xl">ℹ️</span>
            <div>
              <p className="text-sm text-slate-700 font-medium mb-1">
                Tipovi materijala koje možete dodati:
              </p>
              <ul className="text-xs text-slate-600 space-y-1">
                <li>• 📝 <strong>Tekstualni sadržaj</strong> - direktan unos teksta lekcije</li>
                <li>• 🔗 <strong>Link</strong> - YouTube video, članak ili drugi web sadržaj</li>
                <li>• 🖼️ <strong>Slika</strong> - ilustracije, dijagrami, slike</li>
                <li>• 📄 <strong>PDF</strong> - knjige, skripte, dodatni materijali</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Add Material Dialog */}
      <AddLearningMaterialForm
        classId={classId}
        oblastNaziv={oblastNaziv}
        subjectId={subjectId}
        mualimId={mualimId}
        orgId={orgSlug}
        isOpen={isAddDialogOpen}
        onSuccess={handleAddSuccess}
        onCancel={() => setIsAddDialogOpen(false)}
      />

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Obriši materijal?</DialogTitle>
            <DialogDescription>
              Da li ste sigurni da želite obrisati ovaj materijal? Ova akcija se ne može
              poništiti.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteDialogOpen(false)}
            >
              Otkaži
            </Button>
            <Button
              onClick={handleDeleteConfirm}
              className="bg-red-600 hover:bg-red-700"
            >
              Obriši
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
