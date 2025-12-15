"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { UserAvatar } from "@/components/shared/UserAvatar";
import { EmptyState } from "@/components/shared/EmptyState";
import { calculateProgressPercentage } from "@/lib/utils/progress";
import type { Student } from "@/hooks/useStudents";
import type { Parent } from "@/hooks/useParents";
import { useStudents } from "@/hooks/useStudents";
import { useParents } from "@/hooks/useParents";
import { useMessages, type CreateMessageInput } from "@/hooks/useMessages";
import { useOdsustva } from "@/hooks/useOdsustva";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Eye, MessageSquare, Trash2, UserX, CalendarOff, MoreHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { AddStudentsToClassDialog } from "./AddStudentsToClassDialog";
import { format, isSunday, nextSunday, addWeeks } from "date-fns";
import { bs, de } from "date-fns/locale";
import { useLanguage } from "@/lib/contexts/LanguageContext";

interface ClassStudentsTabProps {
  students: Student[];
  razredId: string;
  organizationId: string;
  mualimId: string;
  orgSlug: string;
  onStudentRemoved: () => void;
}


export function ClassStudentsTab({
  students,
  razredId,
  organizationId,
  mualimId,
  orgSlug,
  onStudentRemoved,
}: ClassStudentsTabProps) {
  const { t, locale } = useLanguage();
  const dateLocale = locale === "de" ? de : bs;
  const { updateStudent } = useStudents({ organizationId, autoFetch: false });
  const { getParentById } = useParents({ organizationId, autoFetch: false });
  const { sendMessage } = useMessages({ organizationId, autoFetch: false });

  // Dohvati odsustva za naredne 4 nedjelje
  const today = new Date();
  const nextSundayDate = isSunday(today) ? today : nextSunday(today);
  const maxDate = addWeeks(nextSundayDate, 4);

  const { odsustva } = useOdsustva({
    organizationId,
    datumOd: nextSundayDate.toISOString(),
    datumDo: maxDate.toISOString(),
    autoFetch: !!organizationId,
  });

  // Mapiraj odsustva po studentId za brz lookup
  const odsustvaByStudent = useMemo(() => {
    const map: Record<string, { datum: Date; razlog?: string | null }[]> = {};
    for (const o of odsustva) {
      if (!map[o.studentId]) {
        map[o.studentId] = [];
      }
      map[o.studentId].push({ datum: new Date(o.datum), razlog: o.razlog });
    }
    return map;
  }, [odsustva]);

  const [removeDialogOpen, setRemoveDialogOpen] = useState(false);
  const [studentToRemove, setStudentToRemove] = useState<{
    id: string;
    name: string;
  } | null>(null);
  const [parentCache, setParentCache] = useState<Record<string, Parent>>({});

  // State za slanje poruke
  const [sendMessageDialogOpen, setSendMessageDialogOpen] = useState(false);
  const [selectedStudentForMessage, setSelectedStudentForMessage] = useState<Student | null>(null);
  const [messageSubject, setMessageSubject] = useState("");
  const [messageContent, setMessageContent] = useState("");
  const [messageError, setMessageError] = useState("");
  const [isSubmittingMessage, setIsSubmittingMessage] = useState(false);

  const handleRemoveStudent = (studentId: string, studentName: string) => {
    setStudentToRemove({ id: studentId, name: studentName });
    setRemoveDialogOpen(true);
  };

  const confirmRemoveStudent = async () => {
    if (!studentToRemove) return;

    try {
      // Uklanjanje učenika iz razreda - postavi mualimId na null
      await updateStudent(studentToRemove.id, {
        mualimId: null,
      });

      toast.success(String(t("classStudents.removeSuccess")).replace("{name}", studentToRemove.name), {
        description: t("classStudents.removeSuccessDesc")
      });
      onStudentRemoved(); // Notify parent to refresh
    } catch (error) {
      toast.error(t("classStudents.removeError"), {
        description: error instanceof Error ? error.message : t("toast.tryAgain")
      });
    }

    setRemoveDialogOpen(false);
    setStudentToRemove(null);
  };

  const handleSendMessage = async (student: Student) => {
    setSelectedStudentForMessage(student);
    setSendMessageDialogOpen(true);
    setMessageSubject("");
    setMessageContent("");
    setMessageError("");

    // Dohvati parent podatke ako ih nema u cache-u
    if (student.parentId && !parentCache[student.parentId]) {
      try {
        const parent = await getParentById(student.parentId);
        setParentCache(prev => ({ ...prev, [parent.id]: parent }));
      } catch (error) {
        console.error("Failed to fetch parent:", error);
      }
    }
  };

  const confirmSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!messageSubject.trim()) {
      setMessageError(String(t("classStudents.messageValidation.subjectRequired")));
      return;
    }

    if (messageSubject.trim().length < 3) {
      setMessageError(String(t("classStudents.messageValidation.subjectMinLength")));
      return;
    }

    if (!messageContent.trim()) {
      setMessageError(String(t("classStudents.messageValidation.contentRequired")));
      return;
    }

    if (messageContent.trim().length < 10) {
      setMessageError(String(t("classStudents.messageValidation.contentMinLength")));
      return;
    }

    if (!selectedStudentForMessage || !selectedStudentForMessage.parentId) {
      setMessageError(String(t("classStudents.messageValidation.noParent")));
      return;
    }

    setMessageError("");
    setIsSubmittingMessage(true);

    try {
      // Dohvati podatke o roditelju ako već nisu u cache-u
      let parent = parentCache[selectedStudentForMessage.parentId];
      if (!parent) {
        parent = await getParentById(selectedStudentForMessage.parentId);
        setParentCache(prev => ({ ...prev, [parent.id]: parent }));
      }

      // Pošalji poruku
      const messageData: CreateMessageInput = {
        organizationId,
        fromUserId: mualimId,
        toUserId: parent.userId,
        title: messageSubject.trim(),
        content: messageContent.trim(),
      };

      await sendMessage(messageData);

      toast.success(t("classStudents.messageSuccess"), {
        description: String(t("classStudents.messageSuccessDesc")).replace("{parentName}", `${parent.firstName} ${parent.lastName}`),
      });

      setSendMessageDialogOpen(false);
      setSelectedStudentForMessage(null);
      setMessageSubject("");
      setMessageContent("");
    } catch (error) {
      toast.error(t("classStudents.messageError"), {
        description: error instanceof Error ? error.message : t("toast.tryAgain")
      });
    } finally {
      setIsSubmittingMessage(false);
    }
  };

  // Filter students to get only valid ones (though they should all be valid now)
  const validStudents = students;

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>{t("classStudents.title")}</CardTitle>
              <CardDescription>
                {t("classStudents.subtitle")}
              </CardDescription>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary">{validStudents.length} {t("classStudents.studentsCount")}</Badge>
              <AddStudentsToClassDialog
                classId={razredId}
                organizationId={organizationId}
                mualimId={mualimId}
                onStudentAdded={onStudentRemoved}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {validStudents.length === 0 ? (
            <EmptyState
              icon={UserX}
              title={String(t("classStudents.emptyTitle"))}
              description={String(t("classStudents.emptyDescription"))}
              action={
                <AddStudentsToClassDialog
                  classId={razredId}
                  organizationId={organizationId}
                  mualimId={mualimId}
                  onStudentAdded={onStudentRemoved}
                />
              }
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[60px]">{t("classStudents.tableHeaders.number")}</TableHead>
                  <TableHead>{t("classStudents.tableHeaders.fullName")}</TableHead>
                  <TableHead>{t("classStudents.tableHeaders.parentName")}</TableHead>
                  <TableHead className="text-right">{t("classStudents.tableHeaders.progress")}</TableHead>
                  <TableHead className="w-[200px]"></TableHead>
                  <TableHead className="w-[60px] text-center"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {validStudents.map((student, index) => {
                  const studentAvgProgress = calculateProgressPercentage(student.stepen as 1|2|3|4|5, student.progress as Record<string, boolean>);

                  return (
                    <TableRow key={student.id}>
                      <TableCell className="font-medium text-muted-foreground">
                        {index + 1}
                      </TableCell>
                      <TableCell className="font-semibold">
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/org/${orgSlug}/mualim/ucenik/${student.id}`}
                            className="hover:text-blue-600 hover:underline"
                          >
                            {student.firstName} {student.lastName}
                          </Link>
                          {odsustvaByStudent[student.id] && odsustvaByStudent[student.id].length > 0 && (
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Badge
                                    variant="outline"
                                    className="bg-orange-50 text-orange-700 border-orange-200 flex items-center gap-1"
                                  >
                                    <CalendarOff className="h-3 w-3" />
                                    {t("classStudents.absence")}
                                  </Badge>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <div className="text-sm">
                                    <p className="font-semibold mb-1">{t("classStudents.absenceAnnounced")}</p>
                                    {odsustvaByStudent[student.id].map((o, idx) => (
                                      <p key={idx} className="text-xs">
                                        {format(o.datum, "EEEE, d. MMM", { locale: dateLocale })}
                                        {o.razlog && ` - ${o.razlog}`}
                                      </p>
                                    ))}
                                  </div>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {student.parentName}
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge
                          variant={studentAvgProgress === 100 ? "default" : "secondary"}
                          className={studentAvgProgress === 100 ? "bg-green-600" : ""}
                        >
                          {studentAvgProgress}%
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Progress value={studentAvgProgress} className="h-2" />
                      </TableCell>
                      <TableCell className="text-center">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">{t("classStudents.openMenu")}</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                              <Link href={`/org/${orgSlug}/mualim/ucenik/${student.id}`}>
                                <Eye className="w-4 h-4 mr-2" />
                                {t("classStudents.viewProfile")}
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleSendMessage(student)}>
                              <MessageSquare className="w-4 h-4 mr-2" />
                              {t("classStudents.sendMessageToParent")}
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-red-600 focus:text-red-600"
                              onClick={() =>
                                handleRemoveStudent(
                                  student.id,
                                  `${student.firstName} ${student.lastName}`
                                )
                              }
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              {t("classStudents.removeFromClass")}
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Confirmation Dialog za uklanjanje učenika */}
      <ConfirmDialog
        open={removeDialogOpen}
        onOpenChange={setRemoveDialogOpen}
        title={String(t("classStudents.removeDialog.title"))}
        description={String(t("classStudents.removeDialog.description"))}
        confirmText={String(t("classStudents.removeDialog.confirmText"))}
        variant="destructive"
        onConfirm={confirmRemoveStudent}
      >
        {studentToRemove && (
          <div className="p-4 bg-slate-50 rounded-lg border">
            <p className="text-sm text-muted-foreground mb-2">{t("classStudents.removeDialog.studentLabel")}</p>
            <p className="text-lg font-semibold">{studentToRemove.name}</p>
            <p className="text-sm text-muted-foreground mt-4">
              {t("classStudents.removeDialog.willBeMoved")}
            </p>
          </div>
        )}
      </ConfirmDialog>

      {/* Dialog za slanje poruke */}
      <Dialog open={sendMessageDialogOpen} onOpenChange={setSendMessageDialogOpen}>
        <DialogContent className="max-w-2xl">
          {selectedStudentForMessage && (
            <>
              <DialogHeader>
                <DialogTitle>{t("classStudents.sendMessageDialog.title")}</DialogTitle>
                <DialogDescription>
                  {String(t("classStudents.sendMessageDialog.description")).replace("{studentName}", `${selectedStudentForMessage.firstName} ${selectedStudentForMessage.lastName}`)}
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={confirmSendMessage} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="message-subject">{t("classStudents.sendMessageDialog.subjectLabel")}</Label>
                  <Input
                    id="message-subject"
                    placeholder={String(t("classStudents.sendMessageDialog.subjectPlaceholder"))}
                    value={messageSubject}
                    onChange={(e) => {
                      setMessageSubject(e.target.value);
                      if (messageError) setMessageError("");
                    }}
                    maxLength={100}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message-content">{t("classStudents.sendMessageDialog.contentLabel")}</Label>
                  <Textarea
                    id="message-content"
                    placeholder={String(t("classStudents.sendMessageDialog.contentPlaceholder"))}
                    value={messageContent}
                    onChange={(e) => {
                      setMessageContent(e.target.value);
                      if (messageError) setMessageError("");
                    }}
                    rows={8}
                    maxLength={1000}
                    required
                  />
                  {messageError && (
                    <p className="text-sm text-red-600">{messageError}</p>
                  )}
                  <p className="text-xs text-slate-500">
                    {messageContent.length}/1000 {t("classStudents.sendMessageDialog.characters")}
                  </p>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  {selectedStudentForMessage.parentId && parentCache[selectedStudentForMessage.parentId] ? (
                    <>
                      <p className="text-sm text-blue-900">
                        <strong>{t("classStudents.sendMessageDialog.recipient")}</strong> {parentCache[selectedStudentForMessage.parentId].firstName} {parentCache[selectedStudentForMessage.parentId].lastName}
                      </p>
                      <p className="text-sm text-blue-900 mt-1">
                        <strong>{t("classStudents.sendMessageDialog.child")}</strong> {selectedStudentForMessage.firstName} {selectedStudentForMessage.lastName}
                      </p>
                    </>
                  ) : (
                    <p className="text-sm text-blue-900">
                      <strong>{t("classStudents.sendMessageDialog.child")}</strong> {selectedStudentForMessage.firstName} {selectedStudentForMessage.lastName}
                    </p>
                  )}
                </div>

                <DialogFooter>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSendMessageDialogOpen(false)}
                  >
                    {t("classStudents.sendMessageDialog.cancel")}
                  </Button>
                  <Button
                    type="submit"
                    disabled={!messageSubject.trim() || !messageContent.trim() || isSubmittingMessage}
                  >
                    {isSubmittingMessage ? t("classStudents.sendMessageDialog.sending") : t("classStudents.sendMessageDialog.send")}
                  </Button>
                </DialogFooter>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
