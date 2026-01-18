"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Header } from "@/components/layout/Header";
import { apiClient } from "@/lib/api/client";
import {
  BookOpen,
  ArrowLeft,
  FileText,
  Image as ImageIcon,
  Link2,
  FileType,
  ExternalLink
} from "lucide-react";

interface LearningMaterial {
  id: string;
  type: "IMAGE" | "PDF" | "TEXT" | "LINK";
  title: string;
  description?: string;
  content?: string;
  fileUrl?: string;
  thumbnailUrl?: string;
  organizationId: string;
}

interface Lesson {
  id: string;
  title: string;
  description?: string;
  stepen: number;
  orderIndex: number;
  learningMaterials: LearningMaterial[];
}

export default function LessonDetailPage({
  params
}: {
  params: Promise<{ orgSlug: string; lessonId: string }>
}) {
  const { orgSlug, lessonId } = React.use(params);
  const { user, isLoading, getOrganizationIdBySlug } = useAuth();

  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [dataLoading, setDataLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const organizationId = getOrganizationIdBySlug(orgSlug);

  useEffect(() => {
    async function fetchLesson() {
      if (!organizationId) return;

      try {
        setDataLoading(true);
        setError(null);

        const lessonData = await apiClient.get<Lesson>(
          `/lessons/${lessonId}?organizationId=${organizationId}`
        );
        setLesson(lessonData);
      } catch (err) {
        console.error('Error fetching lesson:', err);
        setError('Greška pri učitavanju lekcije');
      } finally {
        setDataLoading(false);
      }
    }

    if (!isLoading && organizationId) {
      fetchLesson();
    }
  }, [isLoading, organizationId, lessonId]);

  const getMaterialIcon = (type: LearningMaterial["type"]) => {
    switch (type) {
      case "IMAGE":
        return <ImageIcon className="h-5 w-5" />;
      case "PDF":
        return <FileType className="h-5 w-5" />;
      case "TEXT":
        return <FileText className="h-5 w-5" />;
      case "LINK":
        return <Link2 className="h-5 w-5" />;
    }
  };

  const getMaterialBadgeColor = (type: LearningMaterial["type"]) => {
    switch (type) {
      case "IMAGE":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "PDF":
        return "bg-red-100 text-red-800 border-red-200";
      case "TEXT":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "LINK":
        return "bg-green-100 text-green-800 border-green-200";
    }
  };

  const renderMaterialContent = (material: LearningMaterial) => {
    if (material.type === "LINK" && material.content) {
      return (
        <Button asChild className="w-full" variant="outline">
          <a
            href={material.content}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2"
          >
            Otvori link
            <ExternalLink className="h-4 w-4" />
          </a>
        </Button>
      );
    }

    if (material.fileUrl) {
      return (
        <Button asChild className="w-full" variant="outline">
          <a
            href={material.fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2"
          >
            Preuzmi materijal
            <ExternalLink className="h-4 w-4" />
          </a>
        </Button>
      );
    }

    if (material.type === "TEXT" && material.content) {
      return (
        <div className="p-4 bg-slate-50 rounded-lg">
          <p className="text-sm text-slate-700 whitespace-pre-wrap">
            {material.content}
          </p>
        </div>
      );
    }

    return null;
  };

  if (isLoading || dataLoading) {
    return (
      <>
        <Header role="dijete" orgSlug={orgSlug} />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">Učitavanje lekcije...</p>
          </div>
        </div>
      </>
    );
  }

  if (error || !lesson) {
    return (
      <>
        <Header role="dijete" orgSlug={orgSlug} />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="pt-6 text-center">
                <p className="text-red-600 mb-4">{error || "Lekcija nije pronađena"}</p>
                <Button asChild variant="outline">
                  <Link href={`/org/${orgSlug}/dijete/lekcije`}>
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Nazad na listu lekcija
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header
        role="dijete"
        userName={user?.name || undefined}
        userEmail={user?.email || undefined}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <div className="mb-6">
            <Button asChild variant="ghost" size="sm">
              <Link href={`/org/${orgSlug}/dijete/lekcije`}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Nazad na lekcije
              </Link>
            </Button>
          </div>

          {/* Lesson Info Card */}
          <Card className="mb-6">
            <CardHeader>
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-3">
                  <BookOpen className="h-8 w-8 text-blue-600" />
                  <div>
                    <CardTitle className="text-2xl">{lesson.title}</CardTitle>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="secondary">
                        {lesson.stepen}. stepen
                      </Badge>
                      <Badge variant="outline">
                        Lekcija #{lesson.orderIndex}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
              {lesson.description && (
                <CardDescription className="text-base mt-4">
                  {lesson.description}
                </CardDescription>
              )}
            </CardHeader>
          </Card>

          {/* Materials Section */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">
              Materijali za učenje
              {lesson.learningMaterials.length > 0 && (
                <span className="ml-2 text-sm font-normal text-slate-600">
                  ({lesson.learningMaterials.length})
                </span>
              )}
            </h2>

            {lesson.learningMaterials.length === 0 ? (
              <Card>
                <CardContent className="py-12">
                  <div className="text-center">
                    <FileText className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                    <p className="text-slate-500">
                      Trenutno nema dostupnih materijala za ovu lekciju
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {lesson.learningMaterials.map((material) => (
                  <Card key={material.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-start gap-3">
                        <div className="mt-1">
                          {getMaterialIcon(material.type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <CardTitle className="text-lg">
                              {material.title}
                            </CardTitle>
                            <Badge
                              variant="outline"
                              className={getMaterialBadgeColor(material.type)}
                            >
                              {material.type}
                            </Badge>
                          </div>
                          {material.description && (
                            <CardDescription className="text-sm">
                              {material.description}
                            </CardDescription>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {renderMaterialContent(material)}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
