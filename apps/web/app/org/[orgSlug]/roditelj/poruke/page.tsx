"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Header } from "@/components/layout/Header";
import { useAuth } from "@/hooks/useAuth";
import { useMessages } from "@/hooks/useMessages";
import { useMualims } from "@/hooks/useMualims";
import { useStudents } from "@/hooks/useStudents";
import { formatDistanceToNow } from "date-fns";
import { bs, de } from "date-fns/locale";
import { useLanguage } from "@/lib/contexts/LanguageContext";

// Tip za poruku
interface Message {
  id: string;
  fromUserId: string;
  toUserId: string;
  subject?: string;
  title?: string;
  content: string;
  read: boolean;
  createdAt: Date;
  studentId?: string;
}

export default function RoditeljPorukeInbox({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const router = useRouter();
  const { t, locale } = useLanguage();
  const dateLocale = locale === "de" ? de : bs;
  const { user, isAuthenticated, isLoading: authLoading, getOrganizationIdBySlug, getRoleInOrganization } = useAuth();
  const organizationId = getOrganizationIdBySlug(orgSlug);
  const role = getRoleInOrganization(orgSlug);

  // Hooks za podatke
  const { messages, loading: messagesLoading, markAsRead, sendMessage } = useMessages({
    organizationId: organizationId || '',
    userId: user?.id,
    autoFetch: !!organizationId && !!user?.id
  });
  const { mualims } = useMualims({ organizationId: organizationId || undefined });
  const { students } = useStudents({ organizationId: organizationId || undefined });

  // Sync helper functions for lookups
  const findMualimByUserId = (userId: string) => mualims.find(m => m.userId === userId);
  const findStudentById = (studentId: string) => students.find(s => s.id === studentId);

  const [filterReceived, setFilterReceived] = useState<"all" | "unread" | "read">("all");
  const [filterSent, setFilterSent] = useState<"all" | "unread" | "read">("all");
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [showDetailDialog, setShowDetailDialog] = useState(false);
  const [showReplyDialog, setShowReplyDialog] = useState(false);
  const [replyContent, setReplyContent] = useState("");
  const [replyError, setReplyError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect ako nije parent
  React.useEffect(() => {
    if (!authLoading && (!isAuthenticated || (role && role !== "PARENT"))) {
      router.push("/login");
    }
  }, [authLoading, isAuthenticated, role, router]);

  // Podijeli poruke na primljene i poslane
  const receivedMessages = useMemo(() => {
    return (messages || []).filter(m => m.toUserId === user?.id).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [messages, user?.id]);

  const sentMessages = useMemo(() => {
    return (messages || []).filter(m => m.fromUserId === user?.id).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [messages, user?.id]);

  // Filtrirane poruke
  const filteredReceived = useMemo(() => {
    if (filterReceived === "all") return receivedMessages;
    if (filterReceived === "unread") return receivedMessages.filter((m) => !m.read);
    return receivedMessages.filter((m) => m.read);
  }, [filterReceived, receivedMessages]);

  const filteredSent = useMemo(() => {
    if (filterSent === "all") return sentMessages;
    if (filterSent === "unread") return sentMessages.filter((m) => !m.read);
    return sentMessages.filter((m) => m.read);
  }, [filterSent, sentMessages]);

  const handleMessageClick = async (message: Message) => {
    setSelectedMessage(message);
    setShowDetailDialog(true);

    // Označi kao pročitano ako je primljena poruka i nije pročitana
    if (message.toUserId === user?.id && !message.read) {
      try {
        await markAsRead(message.id);
      } catch (error) {
        console.error('Failed to mark message as read:', error);
      }
    }
  };

  const handleReply = () => {
    setShowDetailDialog(false);
    setShowReplyDialog(true);
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!replyContent.trim()) {
      setReplyError(String(t("roditeljPoruke.replyRequired")));
      return;
    }

    if (replyContent.trim().length < 10) {
      setReplyError(String(t("roditeljPoruke.replyMinLength")));
      return;
    }

    if (!selectedMessage || !user) {
      return;
    }

    setReplyError("");
    setIsSubmitting(true);

    try {
      await sendMessage({
        organizationId: organizationId || '',
        fromUserId: user?.id || '',
        toUserId: selectedMessage.fromUserId,
        title: `Re: ${selectedMessage.subject || selectedMessage.title || ''}`,
        content: replyContent.trim(),
      });

      toast.success(String(t("roditeljPoruke.replySuccess")), {
        description: String(t("roditeljPoruke.replySuccessDesc")),
      });

      setReplyContent("");
      setShowReplyDialog(false);
      setSelectedMessage(null);
    } catch (error) {
      toast.error(String(t("roditeljPoruke.sendError")));
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderMessageCard = (message: Message, type: "received" | "sent") => {
    const sender = type === "received" ? findMualimByUserId(message.fromUserId) : null;
    const receiver = type === "sent" ? findMualimByUserId(message.toUserId) : null;
    const student = message.studentId ? findStudentById(message.studentId) : null;

    const displayName =
      type === "received"
        ? sender ? `${t("roditeljPoruke.mualim")} ${sender.firstName} ${sender.lastName}` : String(t("roditeljPoruke.unknownMualim"))
        : receiver ? `${t("roditeljPoruke.mualim")} ${receiver.firstName} ${receiver.lastName}` : String(t("roditeljPoruke.unknownMualim"));

    const timeAgo = formatDistanceToNow(new Date(message.createdAt), {
      addSuffix: true,
      locale: dateLocale,
    });

    return (
      <Card
        key={message.id}
        className={"cursor-pointer transition-all hover:shadow-md " + (
          !message.read && type === "received" ? "border-blue-500 border-2 bg-blue-50" : ""
        )}
        onClick={() => handleMessageClick(message)}
      >
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <p className="font-semibold text-slate-900">
                  {type === "received" ? t("roditeljPoruke.from") : t("roditeljPoruke.to")} {displayName}
                </p>
                {!message.read && type === "received" && (
                  <Badge variant="default" className="text-xs">
                    {t("roditeljPoruke.new")}
                  </Badge>
                )}
              </div>
              {student && (
                <p className="text-sm text-slate-600">
                  {t("roditeljPoruke.child")}: {student.firstName} {student.lastName}
                </p>
              )}
            </div>
            <p className="text-xs text-slate-500">{timeAgo}</p>
          </div>
          <h4 className="font-medium text-slate-900 mb-1">{message.subject || message.title}</h4>
          <p className="text-sm text-slate-600 line-clamp-2">{message.content}</p>
        </CardContent>
      </Card>
    );
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 flex items-center justify-center">
        <p className="text-slate-600">{t("common.loading")}</p>
      </div>
    );
  }

  const unreadCount = receivedMessages.filter((m) => !m.read).length;

  return (
    <>
      <Header
        role="parent"
        userName={user?.name || ''}
        userEmail={user?.email || ''}
        unreadMessagesCount={unreadCount}
        orgSlug={orgSlug}
      />

      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                  {t("roditeljPoruke.title")}
                </h1>
                <p className="text-slate-600">
                  {t("roditeljPoruke.subtitle")}
                </p>
                {unreadCount > 0 && (
                  <p className="text-sm text-blue-600 font-medium mt-2">
                    {String(t("roditeljPoruke.youHave")).replace("{count}", String(unreadCount))} {unreadCount === 1 ? t("roditeljPoruke.newMessageSingle") : t("roditeljPoruke.newMessagesPlural")}
                  </p>
                )}
              </div>
              <Button asChild>
                <Link href={"/org/" + orgSlug + "/roditelj/poruka/nova"}>+ {t("roditeljPoruke.newMessage")}</Link>
              </Button>
            </div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="received" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="received" className="relative">
                {t("roditeljPoruke.receivedMessages")}
                {unreadCount > 0 && (
                  <Badge
                    variant="destructive"
                    className="ml-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                  >
                    {unreadCount}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="sent">{t("roditeljPoruke.sentMessages")}</TabsTrigger>
            </TabsList>

            {/* Primljene poruke */}
            <TabsContent value="received" className="space-y-4">
              {/* Filter */}
              <div className="flex justify-between items-center mb-4">
                <Select value={filterReceived} onValueChange={(v) => setFilterReceived(v as "all" | "unread" | "read")}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder={String(t("common.filter"))} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t("roditeljPoruke.allMessages")}</SelectItem>
                    <SelectItem value="unread">{t("roditeljPoruke.unread")}</SelectItem>
                    <SelectItem value="read">{t("roditeljPoruke.read")}</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-slate-600">
                  {filteredReceived.length} {t("roditeljPoruke.messagesCount")}
                </p>
              </div>

              {/* Lista poruka */}
              {filteredReceived.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <p className="text-slate-500 mb-4">{t("roditeljPoruke.noReceivedMessages")}</p>
                    <Button asChild variant="outline">
                      <Link href={"/org/" + orgSlug + "/roditelj/poruka/nova"}>{t("roditeljPoruke.sendFirstMessage")}</Link>
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-3">
                  {filteredReceived.map((message) => renderMessageCard(message, "received"))}
                </div>
              )}
            </TabsContent>

            {/* Poslane poruke */}
            <TabsContent value="sent" className="space-y-4">
              {/* Filter */}
              <div className="flex justify-between items-center mb-4">
                <Select value={filterSent} onValueChange={(v) => setFilterSent(v as "all" | "unread" | "read")}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder={String(t("common.filter"))} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t("roditeljPoruke.allMessages")}</SelectItem>
                    <SelectItem value="unread">{t("roditeljPoruke.unread")}</SelectItem>
                    <SelectItem value="read">{t("roditeljPoruke.read")}</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-slate-600">
                  {filteredSent.length} {t("roditeljPoruke.messagesCount")}
                </p>
              </div>

              {/* Lista poruka */}
              {filteredSent.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <p className="text-slate-500 mb-4">{t("roditeljPoruke.noSentMessages")}</p>
                    <Button asChild variant="outline">
                      <Link href={"/org/" + orgSlug + "/roditelj/poruka/nova"}>{t("roditeljPoruke.sendFirstMessage")}</Link>
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-3">
                  {filteredSent.map((message) => renderMessageCard(message, "sent"))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Detail Dialog */}
      <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          {selectedMessage && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl">{selectedMessage.subject || selectedMessage.title}</DialogTitle>
                <DialogDescription>
                  {selectedMessage.toUserId === user?.id ? (
                    <>
                      {t("roditeljPoruke.from")}{" "}
                      {t("roditeljPoruke.mualim")} {findMualimByUserId(selectedMessage.fromUserId)?.firstName || t("roditeljPoruke.unknown")}{" "}
                      {findMualimByUserId(selectedMessage.fromUserId)?.lastName || ""}
                    </>
                  ) : (
                    <>
                      {t("roditeljPoruke.to")}{" "}
                      {t("roditeljPoruke.mualim")} {findMualimByUserId(selectedMessage.toUserId)?.firstName || t("roditeljPoruke.unknown")}{" "}
                      {findMualimByUserId(selectedMessage.toUserId)?.lastName || ""}
                    </>
                  )}
                  {selectedMessage.studentId && (
                    <>
                      {" | "}
                      {t("roditeljPoruke.child")}:{" "}
                      {findStudentById(selectedMessage.studentId || '')?.firstName || ""}{" "}
                      {findStudentById(selectedMessage.studentId || '')?.lastName || ""}
                    </>
                  )}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 py-4">
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <span>
                    {formatDistanceToNow(new Date(selectedMessage.createdAt), {
                      addSuffix: true,
                      locale: dateLocale,
                    })}
                  </span>
                  {selectedMessage.read ? (
                    <Badge variant="secondary">{t("roditeljPoruke.read")}</Badge>
                  ) : (
                    <Badge>{t("roditeljPoruke.unread")}</Badge>
                  )}
                </div>

                <div className="bg-slate-50 p-4 rounded-lg border">
                  <p className="text-slate-900 whitespace-pre-wrap">{selectedMessage.content}</p>
                </div>
              </div>

              <DialogFooter className="flex gap-2">
                {selectedMessage.toUserId === user?.id && (
                  <Button onClick={handleReply}>{t("roditeljPoruke.reply")}</Button>
                )}
                <Button variant="outline" onClick={() => setShowDetailDialog(false)}>
                  {t("common.close")}
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Reply Dialog */}
      <Dialog open={showReplyDialog} onOpenChange={setShowReplyDialog}>
        <DialogContent className="max-w-2xl">
          {selectedMessage && (
            <>
              <DialogHeader>
                <DialogTitle>{t("roditeljPoruke.replyToMessage")}</DialogTitle>
                <DialogDescription>
                  {t("roditeljPoruke.replyFor")}:{" "}
                  {t("roditeljPoruke.mualim")} {findMualimByUserId(selectedMessage.fromUserId)?.firstName || t("roditeljPoruke.unknown")}{" "}
                  {findMualimByUserId(selectedMessage.fromUserId)?.lastName || ""}
                  {selectedMessage.studentId && (
                    <>
                      {" | "}
                      {t("roditeljPoruke.child")}:{" "}
                      {findStudentById(selectedMessage.studentId || '')?.firstName || ""}{" "}
                      {findStudentById(selectedMessage.studentId || '')?.lastName || ""}
                    </>
                  )}
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSendReply} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="reply">{t("roditeljPoruke.yourReply")}</Label>
                  <Textarea
                    id="reply"
                    placeholder={String(t("roditeljPoruke.replyPlaceholder"))}
                    value={replyContent}
                    onChange={(e) => {
                      setReplyContent(e.target.value);
                      if (replyError) {
                        setReplyError("");
                      }
                    }}
                    rows={8}
                    maxLength={1000}
                    required
                  />
                  {replyError && (
                    <p className="text-sm text-red-600">{replyError}</p>
                  )}
                  <p className="text-xs text-slate-500">
                    {replyContent.length}/1000 {t("roditeljPoruke.characters")}
                  </p>
                </div>

                <DialogFooter>
                  <Button type="submit" disabled={!replyContent.trim() || isSubmitting}>
                    {isSubmitting ? t("roditeljPoruke.sending") : t("roditeljPoruke.sendReply")}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowReplyDialog(false)}
                  >
                    {t("common.cancel")}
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
