"use client";

import Image from "next/image";
import { User } from "lucide-react";
import { cn } from "@/lib/utils";

interface UserAvatarProps {
  src?: string | null;
  firstName: string;
  lastName: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeClasses = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-16 h-16 text-lg",
  xl: "w-20 h-20 text-xl",
};

const iconSizes = {
  sm: "w-4 h-4",
  md: "w-5 h-5",
  lg: "w-8 h-8",
  xl: "w-10 h-10",
};

export function UserAvatar({
  src,
  firstName,
  lastName,
  size = "md",
  className,
}: UserAvatarProps) {
  const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();

  if (src) {
    return (
      <div
        className={cn(
          "relative rounded-full overflow-hidden",
          sizeClasses[size],
          className
        )}
      >
        <Image
          src={src}
          alt={`${firstName} ${lastName}`}
          fill
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center",
        sizeClasses[size],
        className
      )}
    >
      <span className="font-semibold text-blue-600">{initials}</span>
    </div>
  );
}
