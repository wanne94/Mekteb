"use client";

import React from "react";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Header } from "@/components/layout/Header";
import { useAuth } from "@/hooks/useAuth";
import { useStudents } from "@/hooks/useStudents";
import { useMualims } from "@/hooks/useMualims";
import { useMessages } from "@/hooks/useMessages";

// Tipovi
interface Student {
  id: string;
  firstName: string;
  lastName: string;
  mualimId?: string;
}

interface Mualim {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export default function NovaPoruka({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const router = useRouter();
  const { user, isAuthenticated, isLoading: authLoading, getOrganizationIdBySlug, getRoleInOrganization } = useAuth();
  const organizationId = getOrganizationIdBySlug(orgSlug);
  const role = getRoleInOrganization(orgSlug);

  // Hooks za podatke
  const { students } = useStudents({ organizationId: organizationId || undefined });
  const { mualims } = useMualims({ organizationId: organizationId || undefined });
  const { messages, sendMessage } = useMessages({
    organizationId: organizationId || '',
    userId: user?.id,
    autoFetch: !!organizationId && !!user?.id
  });

  // Filtrirana djeca ovog roditelja
  const myChildren = useMemo(() => {
    if (!user?.id) return [];
    // TODO: Povezati preko parent.userId umjesto parentId
    return students.filter(s => s.parentId === user.id);
  }, [students, user?.id]);

  const [selectedChildId, setSelectedChildId] = useState<string>("");
  const [subject, setSubject] = useState("");
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState<{
    childId?: string;
    subject?: string;
    content?: string;
  }>({});

  // Redirect ako nije parent
  useEffect(() => {
    if (!authLoading && (!isAuthenticated || role !== "parent")) {
      router.push("/login");
    }
  }, [authLoading, isAuthenticated, role, router]);

  // Pronađi mualima izabranog djeteta
  const selectedChild = myChildren.find((c) => c.id === selectedChildId);
  const mualim = selectedChild ? mualims.find(m => m.id === selectedChild.mualimId) : null;

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};

    if (!selectedChildId) {
      newErrors.childId = "Morate izabrati dijete";
    }
    if (!subject.trim()) {
      newErrors.subject = "Naslov poruke je obavezan";
    } else if (subject.trim().length < 3) {
      newErrors.subject = "Naslov mora imati najmanje 3 karaktera";
    }
    if (!content.trim()) {
      newErrors.content = "Sadržaj poruke je obavezan";
    } else if (content.trim().length < 10) {
      newErrors.content = "Poruka mora imati najmanje 10 karaktera";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      return;
    }

    if (!validateForm()) {
      return;
    }

    if (!selectedChild || !mualim || !organizationId) {
      setErrors({ childId: "Dijete ili mualim nisu pronađeni" });
      return;
    }

    setIsSubmitting(true);

    try {
      await sendMessage({
        organizationId,
        fromUserId: user.id,
        toUserId: mualim.id,
        title: subject.trim(),
        content: content.trim(),
      });

      setIsSubmitting(false);
      setShowSuccess(true);

      // Redirect nakon 2 sekunde
      setTimeout(() => {
        router.push(`/org/${orgSlug}/roditelj/poruke`);
      }, 2000);
    } catch (error) {
      console.error("Greška pri slanju poruke:", error);
      setIsSubmitting(false);
    }
  };

  if (authLoading) {
    return null;
  }

  const unreadCount = messages.filter(m => m.toUserId === user?.id && !m.read).length;

  if (showSuccess) {
    return (
      <>
        <Header
          role="parent"
          userName={user?.name || undefined}
          userEmail={user?.email || undefined}
          unreadMessagesCount={unreadCount}
          orgSlug={orgSlug}
        />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <Card className="max-w-md w-full">
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-6xl mb-4">✅</div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">
                  Poruka uspješno poslana!
                </h2>
                <p className="text-slate-600">
                  Vaša poruka je poslana mualimom{" "}
                  <span className="font-semibold">
                    {mualim?.firstName} {mualim?.lastName}
                  </span>
                  .
                </p>
                <p className="text-sm text-slate-500 mt-4">
                  Preusmeravanje na stranicu sa porukama...
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </>
    );
  }

  return (
    <>
      <Header
        role="parent"
        userName={user?.name || undefined}
        userEmail={user?.email || undefined}
        unreadMessagesCount={unreadCount}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Pošalji poruku mualimu
            </h1>
            <p className="text-slate-600">Kontaktirajte mualima vašeg djeteta</p>
          </div>
          <Button asChild variant="outline">
            <Link href={`/org/${orgSlug}/roditelj`}>← Nazad</Link>
          </Button>
        </div>

        {/* Forma */}
        <Card>
          <CardHeader>
            <CardTitle>Nova poruka</CardTitle>
            <CardDescription>
              Popunite formu ispod da biste poslali poruku mualimu
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Izbor djeteta */}
              <div className="space-y-2">
                <Label htmlFor="child">Izaberite dijete *</Label>
                <Select value={selectedChildId} onValueChange={(value) => {
                  setSelectedChildId(value);
                  if (errors.childId) {
                    setErrors(prev => ({ ...prev, childId: undefined }));
                  }
                }}>
                  <SelectTrigger id="child">
                    <SelectValue placeholder="Izaberite dijete..." />
                  </SelectTrigger>
                  <SelectContent>
                    {myChildren.map((child) => (
                      <SelectItem key={child.id} value={child.id.toString()}>
                        {child.firstName} {child.lastName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {myChildren.length === 0 && (
                  <p className="text-sm text-red-600">
                    Nemate registrovanu djecu u sistemu
                  </p>
                )}
                {errors.childId && (
                  <p className="text-sm text-red-600">{errors.childId}</p>
                )}
              </div>

              {/* Prikaz mualima */}
              {mualim && (
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-slate-600 mb-1">Poruka će biti poslana:</p>
                  <p className="font-semibold text-slate-900">
                    Mualim {mualim.firstName} {mualim.lastName}
                  </p>
                  <p className="text-sm text-slate-500">{mualim.email}</p>
                </div>
              )}

              {/* Naslov poruke */}
              <div className="space-y-2">
                <Label htmlFor="subject">Naslov poruke *</Label>
                <Input
                  id="subject"
                  type="text"
                  placeholder="Npr: Pitanje o napretku u Akidi"
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (errors.subject) {
                      setErrors(prev => ({ ...prev, subject: undefined }));
                    }
                  }}
                  maxLength={100}
                  disabled={!selectedChildId}
                />
                {errors.subject && (
                  <p className="text-sm text-red-600">{errors.subject}</p>
                )}
                <p className="text-xs text-slate-500">
                  {subject.length}/100 karaktera
                </p>
              </div>

              {/* Sadržaj poruke */}
              <div className="space-y-2">
                <Label htmlFor="content">Sadržaj poruke *</Label>
                <Textarea
                  id="content"
                  placeholder="Selam alejkum, mualime..."
                  value={content}
                  onChange={(e) => {
                    setContent(e.target.value);
                    if (errors.content) {
                      setErrors(prev => ({ ...prev, content: undefined }));
                    }
                  }}
                  rows={8}
                  maxLength={1000}
                  disabled={!selectedChildId}
                />
                {errors.content && (
                  <p className="text-sm text-red-600">{errors.content}</p>
                )}
                <p className="text-xs text-slate-500">
                  {content.length}/1000 karaktera
                </p>
              </div>

              {/* Dugmad */}
              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  className="flex-1"
                  disabled={!selectedChildId || !subject.trim() || !content.trim() || isSubmitting}
                >
                  {isSubmitting ? "Šaljem..." : "Pošalji poruku"}
                </Button>
                <Button type="button" variant="outline" asChild>
                  <Link href={`/org/${orgSlug}/roditelj`}>Odustani</Link>
                </Button>
              </div>

              {/* Napomena */}
              <div className="pt-4 border-t">
                <p className="text-xs text-slate-500">
                  * Obavezna polja. Poruka će biti vidljiva samo vama i izabranom mualimu.
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
    </>
  );
}
