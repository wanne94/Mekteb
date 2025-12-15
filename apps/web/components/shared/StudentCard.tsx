"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { UserAvatar } from "./UserAvatar";
import { StudentActions } from "./StudentActions";
import { getStepenLabel } from "@/lib/constants";
import { calculateProgressPercentage } from "@/lib/utils/progress";
import type { Student } from "@/hooks/useStudents";

type ViewerRole = "mualim" | "moderator" | "admin" | "roditelj";

interface StudentCardProps {
  student: Student;
  orgSlug: string;
  viewerRole?: ViewerRole;
  showActions?: boolean;
  canEdit?: boolean;
  canDelete?: boolean;
  canMessage?: boolean;
  onEdit?: (student: Student) => void;
  onDelete?: (student: Student) => void;
  onMessage?: (student: Student) => void;
  linkPath?: string;
}


// Helper to get the correct profile link based on role
function getProfileLink(
  student: Student,
  orgSlug: string,
  viewerRole: ViewerRole,
  linkPath?: string
): string {
  if (linkPath) return linkPath;

  switch (viewerRole) {
    case "mualim":
      return `/org/${orgSlug}/mualim/ucenik/${student.id}`;
    case "moderator":
      return `/org/${orgSlug}/moderator/korisnik/ucenik/${student.id}`;
    case "admin":
      return `/org/${orgSlug}/admin/korisnik/ucenik/${student.id}`;
    case "roditelj":
      return `/org/${orgSlug}/roditelj/dijete/${student.id}`;
    default:
      return `/org/${orgSlug}/mualim/ucenik/${student.id}`;
  }
}


export function StudentCard({
  student,
  orgSlug,
  viewerRole = "mualim",
  showActions = false,
  canEdit = false,
  canDelete = false,
  canMessage = false,
  onEdit,
  onDelete,
  onMessage,
  linkPath,
}: StudentCardProps) {
  const overallProgress = calculateProgressPercentage(student.stepen as 1|2|3|4|5, student.progress as Record<string, boolean>);
  const badges = Array.isArray(student.badges) ? student.badges : [];
  const profileLink = getProfileLink(student, orgSlug, viewerRole, linkPath);

  const handleClick = (e: React.MouseEvent) => {
    // Prevent navigation if clicking on actions dropdown
    if ((e.target as HTMLElement).closest('[data-actions]')) {
      e.preventDefault();
    }
  };

  return (
    <Card className="hover:shadow-lg transition-shadow h-full relative group">
      {/* Actions dropdown - positioned absolute */}
      {showActions && (
        <div
          data-actions
          className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <StudentActions
            onView={() => window.location.href = profileLink}
            onEdit={onEdit ? () => onEdit(student) : undefined}
            onDelete={onDelete ? () => onDelete(student) : undefined}
            onMessage={onMessage ? () => onMessage(student) : undefined}
            canEdit={canEdit}
            canDelete={canDelete}
            canMessage={canMessage}
          />
        </div>
      )}

      <Link href={profileLink} onClick={handleClick}>
        <CardContent className="p-6">
          <div className="flex flex-col items-center text-center space-y-4">
            {/* Profilna slika */}
            <UserAvatar
              src={student.profileImage}
              firstName={student.firstName}
              lastName={student.lastName}
              size="xl"
            />

            {/* Ime i prezime */}
            <div>
              <h3 className="font-semibold text-lg">
                {student.firstName} {student.lastName}
              </h3>
              {student.parentName && (
                <p className="text-sm text-muted-foreground">
                  {student.parentName}
                </p>
              )}
            </div>

            {/* Stepen */}
            <Badge variant="secondary" className="px-3 py-1">
              {getStepenLabel(student.stepen)}
            </Badge>

            {/* Napredak */}
            <div className="w-full space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Napredak</span>
                <span className="font-medium">{overallProgress}%</span>
              </div>
              <Progress value={overallProgress} className="h-2" />
            </div>

            {/* Značke (badges) */}
            {badges.length > 0 && (
              <div className="flex gap-1 flex-wrap justify-center">
                {badges.slice(0, 3).map((badge, index) => (
                  <span key={badge.id || index} className="text-lg" title={badge.name}>
                    {badge.name}
                  </span>
                ))}
                {badges.length > 3 && (
                  <span className="text-xs text-muted-foreground">
                    +{badges.length - 3}
                  </span>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
