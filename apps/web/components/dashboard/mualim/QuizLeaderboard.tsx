"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { useQuizzes, type LeaderboardEntry } from "@/hooks/useQuizzes";
import { Trophy, Medal } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { bs } from "date-fns/locale";

interface QuizLeaderboardProps {
  quizId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QuizLeaderboard({
  quizId,
  open,
  onOpenChange,
}: QuizLeaderboardProps) {
  const { getLeaderboard } = useQuizzes({ autoFetch: false });
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (open && quizId) {
      setLoading(true);
      getLeaderboard(quizId).then((data) => {
        setLeaderboard(data);
        setLoading(false);
      });
    }
  }, [open, quizId, getLeaderboard]);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-slate-400" />;
      case 3:
        return <Medal className="h-5 w-5 text-amber-600" />;
      default:
        return <span className="w-5 text-center font-bold">{rank}</span>;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-yellow-50 border-yellow-200";
      case 2:
        return "bg-slate-50 border-slate-200";
      case 3:
        return "bg-amber-50 border-amber-200";
      default:
        return "bg-white";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-yellow-500" />
            Rang lista
          </DialogTitle>
        </DialogHeader>

        {loading ? (
          <div className="text-center py-8">
            <p className="text-slate-500">Ucitavanje...</p>
          </div>
        ) : leaderboard.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-slate-500">Nema rezultata</p>
            <p className="text-sm text-slate-400 mt-1">
              Niko jos nije zavrsio ovaj kviz
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {leaderboard.map((entry) => (
              <div
                key={entry.studentId}
                className={`flex items-center justify-between p-3 rounded-lg border ${getRankColor(entry.rank)}`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8">
                    {getRankIcon(entry.rank)}
                  </div>
                  <div>
                    <p className="font-medium">{entry.studentName}</p>
                    <p className="text-xs text-slate-500">
                      {formatDistanceToNow(new Date(entry.completedAt), {
                        addSuffix: true,
                        locale: bs,
                      })}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge
                    variant={entry.percentage >= 80 ? "default" : "secondary"}
                    className={
                      entry.percentage >= 80
                        ? "bg-green-600"
                        : entry.percentage >= 50
                          ? "bg-yellow-500"
                          : "bg-slate-400"
                    }
                  >
                    {entry.percentage}%
                  </Badge>
                  <p className="text-xs text-slate-500 mt-1">
                    {entry.totalScore}/{entry.maxScore} bodova
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
