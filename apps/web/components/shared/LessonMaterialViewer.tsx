"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  FileText,
  Link2,
  FileImage,
  File,
  ExternalLink,
  Download,
  Eye,
  Plus,
  Pencil,
  Trash2,
  MoreVertical,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { apiClient } from "@/lib/api/client";
import { AddMaterialDialog } from "@/components/dialogs/AddMaterialDialog";
import { EditMaterialDialog } from "@/components/dialogs/EditMaterialDialog";

interface Material {
  id: string;
  type: "IMAGE" | "PDF" | "TEXT" | "LINK";
  title: string;
  description?: string;
  content?: string;
  fileUrl?: string;
  thumbnailUrl?: string;
  createdAt: string;
}

interface LessonMaterialsResponse {
  lessonId: string;
  lessonTitle: string;
  materials: Material[];
}

interface LessonMaterialViewerProps {
  lessonId: string;
  lessonTitle: string;
  isOpen: boolean;
  onClose: () => void;
  organizationId: string;
  canAddMaterial?: boolean;
  uploadedBy?: string; // mualimId za kreiranje materijala
}

export function LessonMaterialViewer({
  lessonId,
  lessonTitle,
  isOpen,
  onClose,
  organizationId,
  canAddMaterial = false,
  uploadedBy,
}: LessonMaterialViewerProps) {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [materialToEdit, setMaterialToEdit] = useState<Material | null>(null);
  const [materialToDelete, setMaterialToDelete] = useState<Material | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchMaterials = useCallback(async () => {
    if (!lessonId || !organizationId) {
      setError("Nedostaju podaci za ucitavanje materijala");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await apiClient.get<LessonMaterialsResponse>(
        `/lessons/${lessonId}/materials?organizationId=${organizationId}`
      );
      setMaterials(data.materials);
    } catch (err) {
      console.error("Error fetching materials:", err);
      setError("Greska pri ucitavanju materijala");
    } finally {
      setLoading(false);
    }
  }, [lessonId, organizationId]);

  useEffect(() => {
    if (isOpen && lessonId && organizationId) {
      fetchMaterials();
    }
  }, [isOpen, lessonId, organizationId, fetchMaterials]);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "TEXT":
        return <FileText className="w-5 h-5" />;
      case "LINK":
        return <Link2 className="w-5 h-5" />;
      case "IMAGE":
        return <FileImage className="w-5 h-5" />;
      case "PDF":
        return <File className="w-5 h-5" />;
      default:
        return <FileText className="w-5 h-5" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "TEXT":
        return "Tekst";
      case "LINK":
        return "Link";
      case "IMAGE":
        return "Slika";
      case "PDF":
        return "PDF";
      default:
        return "Dokument";
    }
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case "TEXT":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "LINK":
        return "bg-purple-100 text-purple-700 border-purple-200";
      case "IMAGE":
        return "bg-green-100 text-green-700 border-green-200";
      case "PDF":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  const handleViewMaterial = (material: Material) => {
    if (material.type === "LINK" && material.content) {
      window.open(material.content, "_blank");
    } else if (material.type === "IMAGE" || material.type === "PDF" || material.type === "TEXT") {
      setSelectedMaterial(material);
    }
  };

  const handleDeleteMaterial = async () => {
    if (!materialToDelete) return;

    setIsDeleting(true);
    try {
      await apiClient.delete(`/materials/${materialToDelete.id}`);
      setMaterialToDelete(null);
      fetchMaterials();
    } catch (err) {
      console.error("Error deleting material:", err);
    } finally {
      setIsDeleting(false);
    }
  };

  const renderMaterialContent = (material: Material) => {
    switch (material.type) {
      case "TEXT":
        return (
          <div className="p-4 bg-slate-50 rounded-lg max-h-96 overflow-y-auto">
            <p className="text-slate-700 whitespace-pre-wrap">{material.content}</p>
          </div>
        );
      case "IMAGE":
        return (
          <div className="flex justify-center">
            {material.fileUrl ? (
              <img
                src={material.fileUrl}
                alt={material.title}
                className="max-w-full max-h-96 rounded-lg object-contain"
              />
            ) : (
              <div className="p-8 bg-slate-100 rounded-lg text-center">
                <FileImage className="w-16 h-16 mx-auto text-slate-400 mb-2" />
                <p className="text-slate-500">Slika nije dostupna</p>
              </div>
            )}
          </div>
        );
      case "PDF":
        return (
          <div className="text-center p-8">
            <File className="w-16 h-16 mx-auto text-red-500 mb-4" />
            <p className="text-slate-600 mb-4">PDF dokument: {material.title}</p>
            {material.fileUrl && (
              <Button asChild>
                <a href={material.fileUrl} target="_blank" rel="noopener noreferrer">
                  <Download className="w-4 h-4 mr-2" />
                  Preuzmi PDF
                </a>
              </Button>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      {/* Main Materials List Dialog */}
      <Dialog open={isOpen && !selectedMaterial && !showAddDialog} onOpenChange={(open) => !open && onClose()}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <div>
                <DialogTitle>Materijali za lekciju</DialogTitle>
                <DialogDescription>{lessonTitle}</DialogDescription>
              </div>
              {canAddMaterial && uploadedBy && (
                <Button onClick={() => setShowAddDialog(true)} size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Dodaj materijal
                </Button>
              )}
            </div>
          </DialogHeader>

          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : error ? (
            <div className="text-center py-8">
              <p className="text-red-600">{error}</p>
              <Button onClick={fetchMaterials} variant="outline" className="mt-4">
                Pokusaj ponovo
              </Button>
            </div>
          ) : materials.length === 0 ? (
            <div className="text-center py-8">
              <FileText className="w-12 h-12 mx-auto text-slate-300 mb-4" />
              <p className="text-slate-500">Nema materijala za ovu lekciju</p>
            </div>
          ) : (
            <div className="space-y-3">
              {materials.map((material) => (
                <Card
                  key={material.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div
                        className="flex items-center gap-3 flex-1 cursor-pointer"
                        onClick={() => handleViewMaterial(material)}
                      >
                        <div className="text-slate-600">{getTypeIcon(material.type)}</div>
                        <div>
                          <p className="font-medium text-slate-900">{material.title}</p>
                          {material.description && (
                            <p className="text-sm text-slate-500 line-clamp-1">
                              {material.description}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className={getTypeBadgeColor(material.type)}>
                          {getTypeLabel(material.type)}
                        </Badge>
                        {material.type === "LINK" ? (
                          <ExternalLink
                            className="w-4 h-4 text-slate-400 cursor-pointer"
                            onClick={() => handleViewMaterial(material)}
                          />
                        ) : (
                          <Eye
                            className="w-4 h-4 text-slate-400 cursor-pointer"
                            onClick={() => handleViewMaterial(material)}
                          />
                        )}
                        {canAddMaterial && (
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => setMaterialToEdit(material)}>
                                <Pencil className="w-4 h-4 mr-2" />
                                Uredi
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => setMaterialToDelete(material)}
                                className="text-red-600 focus:text-red-600"
                              >
                                <Trash2 className="w-4 h-4 mr-2" />
                                Obrisi
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Material Detail Dialog */}
      <Dialog open={!!selectedMaterial} onOpenChange={(open) => !open && setSelectedMaterial(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <div>
                <DialogTitle>{selectedMaterial?.title}</DialogTitle>
                {selectedMaterial?.description && (
                  <DialogDescription>{selectedMaterial.description}</DialogDescription>
                )}
              </div>
              <Badge
                variant="outline"
                className={selectedMaterial ? getTypeBadgeColor(selectedMaterial.type) : ""}
              >
                {selectedMaterial ? getTypeLabel(selectedMaterial.type) : ""}
              </Badge>
            </div>
          </DialogHeader>

          {selectedMaterial && renderMaterialContent(selectedMaterial)}

          <div className="flex justify-end mt-4">
            <Button variant="outline" onClick={() => setSelectedMaterial(null)}>
              Zatvori
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Material Dialog */}
      {canAddMaterial && uploadedBy && (
        <AddMaterialDialog
          open={showAddDialog}
          onOpenChange={setShowAddDialog}
          lessonId={lessonId}
          lessonTitle={lessonTitle}
          organizationId={organizationId}
          uploadedBy={uploadedBy}
          onSuccess={() => {
            fetchMaterials();
          }}
        />
      )}

      {/* Edit Material Dialog */}
      <EditMaterialDialog
        open={!!materialToEdit}
        onOpenChange={(open) => !open && setMaterialToEdit(null)}
        material={materialToEdit}
        onSuccess={() => {
          fetchMaterials();
        }}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!materialToDelete} onOpenChange={(open) => !open && setMaterialToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Obrisi materijal</AlertDialogTitle>
            <AlertDialogDescription>
              Da li ste sigurni da zelite obrisati materijal &quot;{materialToDelete?.title}&quot;?
              Ova akcija se ne moze ponistiti.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Otkazi</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteMaterial}
              disabled={isDeleting}
              className="bg-red-600 hover:bg-red-700"
            >
              {isDeleting ? "Brisanje..." : "Obrisi"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
