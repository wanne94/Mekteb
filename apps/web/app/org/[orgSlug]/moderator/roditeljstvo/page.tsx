"use client"

import * as React from "react"
import { Header } from "@/components/layout/Header"
import { useAuth } from "@/hooks/useAuth"
import { useParents } from "@/hooks/useParents"
import { useStudents } from "@/hooks/useStudents"
import { formatDateShort } from "@/lib/utils/dateUtils"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AssignChildToParentDialog } from "@/components/dialogs/AssignChildToParentDialog"
import { useLanguage } from "@/lib/contexts/LanguageContext"

export default function RoditeljstvoPage({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const { t } = useLanguage();
  const { user, getOrganizationIdBySlug } = useAuth();
  const organizationId = getOrganizationIdBySlug(orgSlug);

  const { parents, loading: parentsLoading } = useParents({ organizationId: organizationId || undefined });
  const { students, loading: studentsLoading } = useStudents({ organizationId: organizationId || undefined });

  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [dialogParentId, setDialogParentId] = React.useState<string | undefined>(undefined)
  const [dialogChildId, setDialogChildId] = React.useState<string | undefined>(undefined)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [refresh, setRefresh] = React.useState(false)

  // State za tab navigaciju
  const [activeTab, setActiveTab] = React.useState("parents")

  // Podaci za prikaz - izračunati iz hook podataka
  const parentsWithChildren = React.useMemo(() => {
    return parents.map(parent => ({
      parent,
      children: students.filter(s => s.parentId === parent.id)
    }));
  }, [parents, students]);

  const studentsWithoutParent = React.useMemo(() => {
    return students.filter(s => !s.parentId);
  }, [students]);

  const parentsWithoutChildren = React.useMemo(() => {
    return parents.filter(p => !students.some(s => s.parentId === p.id));
  }, [parents, students]);

  // Funkcija za refresh podataka nakon promjena
  const refreshData = () => {
    setRefresh(prev => !prev)
  }

  // Funkcija za otvaranje dialoga
  const openAssignDialog = (parentId?: string, childId?: string) => {
    setDialogParentId(parentId)
    setDialogChildId(childId)
    setDialogOpen(true)
  }

  // Funkcija za uklanjanje djeteta od roditelja
  const handleRemoveChildFromParent = async (childId: string) => {
    try {
      const response = await fetch(
        `/api/students/${childId}/parent?organizationId=${organizationId}`,
        {
          method: 'DELETE',
        }
      );

      if (!response.ok) {
        throw new Error(String(t("roditeljstvoPage.removeError")));
      }

      // Osvježi podatke - reload stranice za sada
      window.location.reload();
    } catch (error) {
      console.error("Greška pri uklanjanju roditelja:", error);
      alert(t("roditeljstvoPage.removeError"));
    }
  };

  // Učitavanje
  if (parentsLoading || studentsLoading) {
    return (
      <>
        <Header
          role="moderator"
          userName={user?.name || undefined}
          userEmail={user?.email || undefined}
          orgSlug={orgSlug}
        />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">{t("roditeljstvoPage.loading")}</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header
        role="moderator"
        userName={user?.name || undefined}
        userEmail={user?.email || undefined}
        orgSlug={orgSlug}
      />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              {t("roditeljstvoPage.title")}
            </h1>
            <p className="text-slate-600">
              {t("roditeljstvoPage.subtitle")}
            </p>
          </div>

          {/* Statistika */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle>{t("roditeljstvoPage.stats.totalParents")}</CardTitle>
                <CardDescription>{t("roditeljstvoPage.stats.withChildren")}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-slate-900">
                  {parentsWithChildren.length}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>{t("roditeljstvoPage.stats.totalChildren")}</CardTitle>
                <CardDescription>{t("roditeljstvoPage.stats.inSystem")}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-slate-900">{students.length}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>{t("roditeljstvoPage.stats.childrenWithoutParent")}</CardTitle>
                <CardDescription>{t("roditeljstvoPage.stats.awaitingAssignment")}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-orange-600">
                  {studentsWithoutParent.length}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>{t("roditeljstvoPage.stats.parentsWithoutChildren")}</CardTitle>
                <CardDescription>{t("roditeljstvoPage.stats.awaitingAssignment")}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-orange-600">
                  {parentsWithoutChildren.length}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Tabs sa podacima */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full md:w-auto grid-cols-2 md:grid-cols-4 mb-6">
              <TabsTrigger value="parents">{t("roditeljstvoPage.tabs.parents")}</TabsTrigger>
              <TabsTrigger value="students">{t("roditeljstvoPage.tabs.children")}</TabsTrigger>
              <TabsTrigger value="unassigned">
                {t("roditeljstvoPage.tabs.withoutParent")}
                {studentsWithoutParent.length > 0 && (
                  <Badge variant="destructive" className="ml-2">
                    {studentsWithoutParent.length}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="parents-without-children">
                {t("roditeljstvoPage.tabs.parentsWithoutChildren")}
                {parentsWithoutChildren.length > 0 && (
                  <Badge variant="destructive" className="ml-2">
                    {parentsWithoutChildren.length}
                  </Badge>
                )}
              </TabsTrigger>
            </TabsList>

            {/* Tab 1: Roditelji i njihova djeca */}
            <TabsContent value="parents">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {parentsWithChildren.map(({ parent, children }) => (
                  <Card key={parent.id}>
                    <CardHeader>
                      <CardTitle>
                        {parent.firstName} {parent.lastName}
                      </CardTitle>
                      <CardDescription>
                        {parent.email} • {parent.phone}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-sm font-medium text-slate-700 mb-2">
                          {String(t("roditeljstvoPage.childrenCount")).replace("{count}", String(children.length))}
                        </p>
                        {children.length > 0 ? (
                          <div className="space-y-2">
                            {children.map((child) => (
                              <div
                                key={child.id}
                                className="flex items-center justify-between p-2 bg-slate-50 rounded-md"
                              >
                                <span className="text-sm">
                                  {child.firstName} {child.lastName}
                                </span>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => {
                                    if (confirm(String(t("roditeljstvoPage.confirmRemoveChild")).replace("{child}", `${child.firstName} ${child.lastName}`).replace("{parent}", `${parent.firstName} ${parent.lastName}`))) {
                                      handleRemoveChildFromParent(child.id)
                                    }
                                  }}
                                >
                                  {t("roditeljstvoPage.removeChild")}
                                </Button>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm text-slate-500 italic">
                            {t("roditeljstvoPage.noAssignedChildren")}
                          </p>
                        )}
                      </div>
                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={() => openAssignDialog(parent.id)}
                      >
                        {t("roditeljstvoPage.addChild")}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Tab 2: Djeca i njihovi roditelji */}
            <TabsContent value="students">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {students
                  .filter((s) => s.parentId && s.parentId !== '')
                  .map((student) => {
                    const parent = parentsWithChildren.find(
                      (p) => p.parent.id === student.parentId
                    )?.parent
                    return (
                      <Card key={student.id}>
                        <CardHeader>
                          <CardTitle>
                            {student.firstName} {student.lastName}
                          </CardTitle>
                          <CardDescription>
                            {t("nesvrstraniPage.level")} {student.stepen} {student.dateOfBirth && `• ${formatDateShort(student.dateOfBirth)}`}
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          {parent ? (
                            <div>
                              <p className="text-sm font-medium text-slate-700 mb-2">
                                {t("roditeljstvoPage.parent")}
                              </p>
                              <div className="p-3 bg-slate-50 rounded-md">
                                <p className="font-medium">
                                  {parent.firstName} {parent.lastName}
                                </p>
                                <p className="text-sm text-slate-600">{parent.email}</p>
                                <p className="text-sm text-slate-600">{parent.phone}</p>
                              </div>
                            </div>
                          ) : (
                            <p className="text-sm text-slate-500 italic">
                              {t("roditeljstvoPage.noAssignedParent")}
                            </p>
                          )}
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="flex-1"
                              onClick={() => openAssignDialog(undefined, student.id)}
                            >
                              {t("roditeljstvoPage.changeParent")}
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              className="flex-1"
                              onClick={() => {
                                if (confirm(String(t("roditeljstvoPage.confirmRemoveParent")).replace("{child}", `${student.firstName} ${student.lastName}`))) {
                                  handleRemoveChildFromParent(student.id)
                                }
                              }}
                            >
                              {t("roditeljstvoPage.removeParent")}
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
              </div>
            </TabsContent>

            {/* Tab 3: Djeca bez roditelja */}
            <TabsContent value="unassigned">
              {studentsWithoutParent.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <p className="text-slate-500">
                      {t("roditeljstvoPage.allChildrenHaveParents")}
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {studentsWithoutParent.map((student) => (
                    <Card key={student.id} className="border-orange-200">
                      <CardHeader>
                        <CardTitle>
                          {student.firstName} {student.lastName}
                        </CardTitle>
                        <CardDescription>
                          {t("nesvrstraniPage.level")} {student.stepen} {student.dateOfBirth && `• ${formatDateShort(student.dateOfBirth)}`}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="p-3 bg-orange-50 rounded-md border border-orange-200">
                          <p className="text-sm text-orange-800 font-medium">
                            {t("roditeljstvoPage.noAssignedParentWarning")}
                          </p>
                          <p className="text-xs text-orange-600 mt-1">
                            {t("roditeljstvoPage.needToAssignParent")}
                          </p>
                        </div>
                        {student.notes && (
                          <div className="text-sm text-slate-600">
                            <p className="font-medium">{t("roditeljstvoPage.note")}</p>
                            <p>{student.notes}</p>
                          </div>
                        )}
                        <Button
                          variant="default"
                          className="w-full"
                          onClick={() => openAssignDialog(undefined, student.id)}
                        >
                          {t("roditeljstvoPage.assignParent")}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* Tab 4: Roditelji bez djece */}
            <TabsContent value="parents-without-children">
              {parentsWithoutChildren.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <p className="text-slate-500">
                      {t("roditeljstvoPage.allParentsHaveChildren")}
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {parentsWithoutChildren.map((parent) => (
                    <Card key={parent.id} className="border-orange-200">
                      <CardHeader>
                        <CardTitle>
                          {parent.firstName} {parent.lastName}
                        </CardTitle>
                        <CardDescription>
                          {parent.email} • {parent.phone}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="p-3 bg-orange-50 rounded-md border border-orange-200">
                          <p className="text-sm text-orange-800 font-medium">
                            {t("roditeljstvoPage.noAssignedChildrenWarning")}
                          </p>
                          <p className="text-xs text-orange-600 mt-1">
                            {t("roditeljstvoPage.needToAssignChild")}
                          </p>
                        </div>
                        <Button
                          variant="default"
                          className="w-full"
                          onClick={() => openAssignDialog(parent.id)}
                        >
                          {t("roditeljstvoPage.assignChild")}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Dialog za dodjelu djeteta roditelju */}
      <AssignChildToParentDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSuccess={refreshData}
        parentId={dialogParentId}
        childId={dialogChildId}
        organizationId={organizationId || undefined}
      />
    </>
  )
}
