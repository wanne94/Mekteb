"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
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
import { useParents } from "@/hooks/useParents";
import { useStudents } from "@/hooks/useStudents";
import { formatDistanceToNow } from "date-fns";
import { bs } from "date-fns/locale";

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

export default function MualimPorukeInbox({ params }: { params: Promise<{ orgSlug: string }> }) {
  const { orgSlug } = React.use(params);
  const router = useRouter();
  const { user, isAuthenticated, isLoading: authLoading, getOrganizationIdBySlug, getRoleInOrganization } = useAuth();
  const organizationId = getOrganizationIdBySlug(orgSlug);
  const role = getRoleInOrganization(orgSlug);

  // Hooks za podatke
  const { messages, loading: messagesLoading, markAsRead, sendMessage } = useMessages({
    organizationId: organizationId || '',
    userId: user?.id,
    autoFetch: !!organizationId && !!user?.id
  });
  const { parents } = useParents({ organizationId: organizationId || undefined });
  const { students } = useStudents({ organizationId: organizationId || undefined });

  // Sync helper funkcije za lookup roditelja i učenika
  const findParentByUserId = (userId: string) => parents.find(p => p.userId === userId);
  const findStudentById = (studentId: string) => students.find(s => s.id === studentId);

  const [filterReceived, setFilterReceived] = useState<"all" | "unread" | "read">("all");
  const [filterSent, setFilterSent] = useState<"all" | "unread" | "read">("all");
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [showDetailDialog, setShowDetailDialog] = useState(false);
  const [showReplyDialog, setShowReplyDialog] = useState(false);
  const [replyContent, setReplyContent] = useState("");
  const [replyError, setReplyError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect ako nije mualim
  React.useEffect(() => {
    if (!authLoading && (!isAuthenticated || (role && role !== "MUALIM"))) {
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
      setReplyError("Sadržaj odgovora je obavezan");
      return;
    }

    if (replyContent.trim().length < 10) {
      setReplyError("Odgovor mora imati najmanje 10 karaktera");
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

      toast.success("Odgovor uspješno poslan!", {
        description: `Poruka poslana roditelju`,
      });

      setReplyContent("");
      setShowReplyDialog(false);
      setSelectedMessage(null);
    } catch (error) {
      toast.error("Greška pri slanju poruke");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderMessageCard = (message: Message, type: "received" | "sent") => {
    // Koristi parents i students array sa sync find()
    const sender = type === "received" ? parents.find(p => p.userId === message.fromUserId) : null;
    const receiver = type === "sent" ? parents.find(p => p.userId === message.toUserId) : null;
    const student = message.studentId ? students.find(s => s.id === message.studentId) : null;

    const displayName =
      type === "received"
        ? sender ? `${sender.firstName} ${sender.lastName}` : "Nepoznat roditelj"
        : receiver ? `${receiver.firstName} ${receiver.lastName}` : "Nepoznat roditelj";

    const timeAgo = formatDistanceToNow(new Date(message.createdAt), {
      addSuffix: true,
      locale: bs,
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
                  {type === "received" ? "Od:" : "Za:"} {displayName}
                </p>
                {!message.read && type === "received" && (
                  <Badge variant="default" className="text-xs">
                    Novo
                  </Badge>
                )}
              </div>
              {student && (
                <p className="text-sm text-slate-600">
                  Dijete: {student.firstName} {student.lastName}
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
        <p className="text-slate-600">Učitavanje...</p>
      </div>
    );
  }

  const unreadCount = receivedMessages.filter((m) => !m.read).length;

  return (
    <>
      <Header
        role="mualim"
        userName={user?.name || ''}
        userEmail={user?.email || ''}
        unreadMessagesCount={unreadCount}
        orgSlug={orgSlug}
      />

      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Poruke
            </h1>
            <p className="text-slate-600">
              Pregled svih primljenih i poslanih poruka od roditelja
            </p>
            {unreadCount > 0 && (
              <p className="text-sm text-blue-600 font-medium mt-2">
                Imate {unreadCount} {unreadCount === 1 ? "novu poruku" : "novih poruka"}
              </p>
            )}
          </div>

          {/* Tabs */}
          <Tabs defaultValue="received" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="received" className="relative">
                Primljene poruke
                {unreadCount > 0 && (
                  <Badge
                    variant="destructive"
                    className="ml-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                  >
                    {unreadCount}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="sent">Poslane poruke</TabsTrigger>
            </TabsList>

            {/* Primljene poruke */}
            <TabsContent value="received" className="space-y-4">
              {/* Filter */}
              <div className="flex justify-between items-center mb-4">
                <Select value={filterReceived} onValueChange={(v) => setFilterReceived(v as "all" | "unread" | "read")}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Sve poruke</SelectItem>
                    <SelectItem value="unread">Nepročitane</SelectItem>
                    <SelectItem value="read">Pročitane</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-slate-600">
                  {filteredReceived.length} {filteredReceived.length === 1 ? "poruka" : "poruka"}
                </p>
              </div>

              {/* Lista poruka */}
              {filteredReceived.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <p className="text-slate-500">Nemate primljenih poruka</p>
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
                    <SelectValue placeholder="Filter" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Sve poruke</SelectItem>
                    <SelectItem value="unread">Nepročitane</SelectItem>
                    <SelectItem value="read">Pročitane</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-slate-600">
                  {filteredSent.length} {filteredSent.length === 1 ? "poruka" : "poruka"}
                </p>
              </div>

              {/* Lista poruka */}
              {filteredSent.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <p className="text-slate-500">Nemate poslanih poruka</p>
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
                      Od:{" "}
                      {findParentByUserId(selectedMessage.fromUserId)?.firstName || "Nepoznat"}{" "}
                      {findParentByUserId(selectedMessage.fromUserId)?.lastName || ""}
                    </>
                  ) : (
                    <>
                      Za:{" "}
                      {findParentByUserId(selectedMessage.toUserId)?.firstName || "Nepoznat"}{" "}
                      {findParentByUserId(selectedMessage.toUserId)?.lastName || ""}
                    </>
                  )}
                  {selectedMessage.studentId && (
                    <>
                      {" | "}
                      Dijete:{" "}
                      {findStudentById(selectedMessage.studentId)?.firstName || ""}{" "}
                      {findStudentById(selectedMessage.studentId)?.lastName || ""}
                    </>
                  )}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 py-4">
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <span>
                    {formatDistanceToNow(new Date(selectedMessage.createdAt), {
                      addSuffix: true,
                      locale: bs,
                    })}
                  </span>
                  {selectedMessage.read ? (
                    <Badge variant="secondary">Pročitano</Badge>
                  ) : (
                    <Badge>Nepročitano</Badge>
                  )}
                </div>

                <div className="bg-slate-50 p-4 rounded-lg border">
                  <p className="text-slate-900 whitespace-pre-wrap">{selectedMessage.content}</p>
                </div>
              </div>

              <DialogFooter className="flex gap-2">
                {selectedMessage.toUserId === user?.id && (
                  <Button onClick={handleReply}>Odgovori</Button>
                )}
                <Button variant="outline" onClick={() => setShowDetailDialog(false)}>
                  Zatvori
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
                <DialogTitle>Odgovori na poruku</DialogTitle>
                <DialogDescription>
                  Odgovor za:{" "}
                  {findParentByUserId(selectedMessage.fromUserId)?.firstName || "Nepoznat"}{" "}
                  {findParentByUserId(selectedMessage.fromUserId)?.lastName || ""}
                  {selectedMessage.studentId && (
                    <>
                      {" | "}
                      Dijete:{" "}
                      {findStudentById(selectedMessage.studentId)?.firstName || ""}{" "}
                      {findStudentById(selectedMessage.studentId)?.lastName || ""}
                    </>
                  )}
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSendReply} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="reply">Vaš odgovor</Label>
                  <Textarea
                    id="reply"
                    placeholder="Selam alejkum..."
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
                    {replyContent.length}/1000 karaktera
                  </p>
                </div>

                <DialogFooter>
                  <Button type="submit" disabled={!replyContent.trim() || isSubmitting}>
                    {isSubmitting ? "Šaljem..." : "Pošalji odgovor"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowReplyDialog(false)}
                  >
                    Odustani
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
