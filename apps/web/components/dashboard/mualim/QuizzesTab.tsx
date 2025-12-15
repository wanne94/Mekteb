"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { EmptyState } from "@/components/shared/EmptyState";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { useQuizzes, type QuizWithDetails } from "@/hooks/useQuizzes";
import { CreateQuizDialog } from "./CreateQuizDialog";
import { QuizLeaderboard } from "./QuizLeaderboard";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { FileQuestion, MoreHorizontal, Trash2, Trophy, Clock, Users, Edit } from "lucide-react";
import { toast } from "sonner";
import { formatDistanceToNow } from "date-fns";
import { bs, de } from "date-fns/locale";
import { useLanguage } from "@/lib/contexts/LanguageContext";

interface QuizzesTabProps {
  razredId: string;
  organizationId: string;
  mualimId: string;
}

export function QuizzesTab({
  razredId,
  organizationId,
  mualimId,
}: QuizzesTabProps) {
  const { t, locale } = useLanguage();
  const { quizzes, loading, deleteQuiz, updateQuiz, refresh } = useQuizzes({
    organizationId,
    razredId,
    autoFetch: true,
  });
  const dateLocale = locale === "de" ? de : bs;

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [quizToDelete, setQuizToDelete] = useState<QuizWithDetails | null>(null);
  const [leaderboardQuizId, setLeaderboardQuizId] = useState<string | null>(null);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);

  const handleDeleteQuiz = (quiz: QuizWithDetails) => {
    setQuizToDelete(quiz);
    setDeleteDialogOpen(true);
  };

  const confirmDeleteQuiz = async () => {
    if (!quizToDelete) return;

    const success = await deleteQuiz(quizToDelete.id);
    if (success) {
      toast.success(t("quizzesTab.deleteSuccess"));
    } else {
      toast.error(t("quizzesTab.deleteError"));
    }

    setDeleteDialogOpen(false);
    setQuizToDelete(null);
  };

  const handleToggleActive = async (quiz: QuizWithDetails) => {
    const result = await updateQuiz(quiz.id, { isActive: !quiz.isActive });
    if (result) {
      toast.success(quiz.isActive ? t("quizzesTab.deactivated") : t("quizzesTab.activated"));
      refresh();
    } else {
      toast.error(t("quizzesTab.statusError"));
    }
  };

  const handleQuizCreated = () => {
    setCreateDialogOpen(false);
    refresh();
  };

  if (loading && quizzes.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-center text-slate-600">{t("quizzesTab.loading")}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>{t("quizzesTab.title")}</CardTitle>
              <CardDescription>
                {t("quizzesTab.subtitle")}
              </CardDescription>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary">{quizzes.length} {t("quizzesTab.quizzesCount")}</Badge>
              <Button onClick={() => setCreateDialogOpen(true)}>
                {t("quizzesTab.newQuiz")}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {quizzes.length === 0 ? (
            <EmptyState
              icon={FileQuestion}
              title={String(t("quizzesTab.emptyTitle"))}
              description={String(t("quizzesTab.emptyDescription"))}
              action={
                <Button onClick={() => setCreateDialogOpen(true)}>
                  {t("quizzesTab.createQuiz")}
                </Button>
              }
            />
          ) : (
            <div className="space-y-4">
              {quizzes.map((quiz) => (
                <div
                  key={quiz.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-lg">{quiz.title}</h3>
                      <Badge variant={quiz.isActive ? "default" : "secondary"}>
                        {quiz.isActive ? t("quizzesTab.active") : t("quizzesTab.inactive")}
                      </Badge>
                    </div>
                    {quiz.description && (
                      <p className="text-sm text-slate-600 mb-2">
                        {quiz.description}
                      </p>
                    )}
                    <div className="flex items-center gap-4 text-sm text-slate-500">
                      <span className="flex items-center gap-1">
                        <FileQuestion className="h-4 w-4" />
                        {quiz.questions.length} {t("quizzesTab.questions")}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {quiz.timePerQuestion}{t("quizzesTab.perQuestion")}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {quiz._count.attempts} {t("quizzesTab.attempts")}
                      </span>
                      <span>
                        {t("quizzesTab.maxAttempts")} {quiz.maxAttempts}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-2">
                      {t("quizzesTab.created")} {formatDistanceToNow(new Date(quiz.createdAt), {
                        addSuffix: true,
                        locale: dateLocale,
                      })}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-slate-500">{t("quizzesTab.activeLabel")}</span>
                      <Switch
                        checked={quiz.isActive}
                        onCheckedChange={() => handleToggleActive(quiz)}
                      />
                    </div>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">{t("quizzesTab.openMenu")}</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => setLeaderboardQuizId(quiz.id)}
                        >
                          <Trophy className="w-4 h-4 mr-2" />
                          {t("quizzesTab.leaderboard")}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-red-600 focus:text-red-600"
                          onClick={() => handleDeleteQuiz(quiz)}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          {t("quizzesTab.deleteQuiz")}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Create Quiz Dialog */}
      <CreateQuizDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
        organizationId={organizationId}
        mualimId={mualimId}
        razredId={razredId}
        onQuizCreated={handleQuizCreated}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title={String(t("quizzesTab.deleteDialog.title"))}
        description={String(t("quizzesTab.deleteDialog.description"))}
        confirmText={String(t("quizzesTab.deleteDialog.confirmText"))}
        variant="destructive"
        onConfirm={confirmDeleteQuiz}
      >
        {quizToDelete && (
          <div className="p-4 bg-slate-50 rounded-lg border">
            <p className="text-sm text-muted-foreground mb-2">{t("quizzesTab.deleteDialog.quizLabel")}</p>
            <p className="text-lg font-semibold">{quizToDelete.title}</p>
            <p className="text-sm text-slate-500 mt-2">
              {String(t("quizzesTab.deleteDialog.questionsAndAttempts"))
                .replace("{questions}", String(quizToDelete.questions.length))
                .replace("{attempts}", String(quizToDelete._count.attempts))}
            </p>
          </div>
        )}
      </ConfirmDialog>

      {/* Leaderboard Dialog */}
      {leaderboardQuizId && (
        <QuizLeaderboard
          quizId={leaderboardQuizId}
          open={!!leaderboardQuizId}
          onOpenChange={(open) => !open && setLeaderboardQuizId(null)}
        />
      )}
    </>
  );
}
