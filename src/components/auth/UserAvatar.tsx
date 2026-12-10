"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

type AvatarUser = {
  name: string;
  image?: string | null;
};

export function UserAvatar({
  user,
  className,
}: {
  user: AvatarUser;
  className?: string;
}) {
  return (
    <Avatar className={cn("size-10 ring-2 ring-primary/20", className)}>
      <AvatarImage
        src={user.image ?? undefined}
        alt={user.name}
        className="object-cover"
      />
      <AvatarFallback className="bg-gradient-to-br from-primary to-primary/70 font-semibold text-primary-foreground">
        {user.name?.trim().charAt(0).toUpperCase() || "U"}
      </AvatarFallback>
    </Avatar>
  );
}
