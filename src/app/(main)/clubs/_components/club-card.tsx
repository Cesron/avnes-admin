"use client";

import { ArrowRightIcon, UsersIcon } from "lucide-react";
import Link from "next/link";
import { EditButton } from "@/components/edit-button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/cn";
import type { Club } from "@/types/club";
import { getClubAvatarColor } from "@/utils/club-colors";
import { useEditClub } from "../_context/edit-club-context";

interface ClubCardProps {
  club: Club;
}

/**
 * Returns the initials (max 2 letters) for an avatar fallback.
 */
function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return "?";

  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";

  return `${first}${last}`.toUpperCase() || "?";
}

export function ClubCard({ club }: ClubCardProps) {
  const { openEditDialog } = useEditClub();

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start gap-3 min-w-0">
          <Avatar className="size-12 shrink-0">
            <AvatarFallback
              className={cn(
                "border text-sm font-semibold",
                getClubAvatarColor(club.name),
              )}
            >
              {getInitials(club.name)}
            </AvatarFallback>
          </Avatar>

          <div className="flex flex-col min-w-0 flex-1 gap-1">
            <CardTitle asChild className="text-base wrap-anywhere">
              <h2>{club.name}</h2>
            </CardTitle>
            <p className="text-xs text-muted-foreground inline-flex items-center gap-1">
              <UsersIcon className="size-3.5" />
              Club
            </p>
          </div>
        </div>

        <CardAction>
          <EditButton
            aria-label={`Editar ${club.name}`}
            onClick={() => openEditDialog(club)}
          />
        </CardAction>
      </CardHeader>

      <CardFooter>
        <Button asChild variant="outline" className="w-full justify-between">
          <Link
            href={`/children?clubId=${club.id}`}
            aria-label={`Ver niños del club ${club.name}`}
          >
            Ver niños del club
            <ArrowRightIcon aria-hidden="true" className="size-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
