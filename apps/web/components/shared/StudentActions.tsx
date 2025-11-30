"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Eye, Pencil, Trash2, MessageSquare } from "lucide-react";

export interface StudentActionsProps {
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onMessage?: () => void;
  canEdit?: boolean;
  canDelete?: boolean;
  canMessage?: boolean;
}

export function StudentActions({
  onView,
  onEdit,
  onDelete,
  onMessage,
  canEdit = false,
  canDelete = false,
  canMessage = false,
}: StudentActionsProps) {
  const hasAnyAction = onView || (canEdit && onEdit) || (canDelete && onDelete) || (canMessage && onMessage);

  if (!hasAnyAction) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <MoreHorizontal className="h-4 w-4" />
          <span className="sr-only">Otvori meni</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {onView && (
          <DropdownMenuItem onClick={onView}>
            <Eye className="mr-2 h-4 w-4" />
            Pogledaj profil
          </DropdownMenuItem>
        )}
        {canMessage && onMessage && (
          <DropdownMenuItem onClick={onMessage}>
            <MessageSquare className="mr-2 h-4 w-4" />
            Pošalji poruku
          </DropdownMenuItem>
        )}
        {(onView || (canMessage && onMessage)) && (canEdit || canDelete) && (
          <DropdownMenuSeparator />
        )}
        {canEdit && onEdit && (
          <DropdownMenuItem onClick={onEdit}>
            <Pencil className="mr-2 h-4 w-4" />
            Uredi
          </DropdownMenuItem>
        )}
        {canDelete && onDelete && (
          <DropdownMenuItem onClick={onDelete} className="text-red-600 focus:text-red-600">
            <Trash2 className="mr-2 h-4 w-4" />
            Obriši
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
