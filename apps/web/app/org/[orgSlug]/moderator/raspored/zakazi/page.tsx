"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Header } from "@/components/layout/Header";
import { useAuth } from "@/hooks/useAuth";
import { CreateSessionForm, SessionFormData } from "@/components/raspored/CreateSessionForm";
import { createSession } from "@mekteb/shared";

export default function ZakaziCasPage({
  params,
}: {
  params: Promise<{ orgSlug: string }>;
}) {
  const { orgSlug } = React.use(params);
  const router = useRouter();
  const { session, isLoading } = useAuth();

  if (isLoading) {
    return (
      <>
        <Header role="moderator" orgSlug={orgSlug} />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">Učitavanje...</p>
          </div>
        </div>
      </>
    );
  }

  if (!session) {
    return null;
  }

  const handleCreateSession = (data: SessionFormData) => {
    try {
      const newSession = createSession({
        razredId: data.razredId,
        sessionDate: data.sessionDate,
        organizationId: session.organizationId,
      });

      console.log("Novi čas uspješno zakazan:", newSession);

      alert(
        `Čas je uspješno zakazan!\n\nDatum: ${new Date(
          data.sessionDate
        ).toLocaleDateString("bs-BA")}\nID: ${newSession.id}`
      );

      // Vrati se na raspored stranicu
      router.push(`/org/${orgSlug}/moderator/raspored`);
    } catch (error) {
      console.error("Greška prilikom zakazivanja časa:", error);
      alert("Došlo je do greške prilikom zakazivanja časa. Molimo pokušajte ponovo.");
    }
  };

  const handleCancel = () => {
    router.push(`/org/${orgSlug}/moderator/raspored`);
  };

  return (
    <>
      <Header
        role="moderator"
        userName={`${session.firstName} ${session.lastName}`}
        orgSlug={orgSlug}
      />

      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">Zakaži novi čas</h1>
            <p className="text-slate-600 mt-2">
              Zakazite čas za određeni razred
            </p>
          </div>

          {/* Form Card */}
          <Card>
            <CardHeader>
              <CardTitle>Zakazivanje časa</CardTitle>
              <CardDescription>
                Popunite informacije o času koji želite da zakažete
              </CardDescription>
            </CardHeader>
            <CardContent>
              <CreateSessionForm
                onSubmit={handleCreateSession}
                onCancel={handleCancel}
                organizationId={session.organizationId}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
