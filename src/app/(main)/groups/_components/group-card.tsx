"use client";

import { ArrowRightIcon, UserRoundIcon } from "lucide-react";
import Link from "next/link";
import { EditButton } from "@/components/edit-button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Group } from "@/types/group";
import { getClubBadgeVariant } from "@/utils/club-colors";
import { useEditGroup } from "../_context/edit-group-context";

interface GroupCardProps {
  group: Group;
}

/**
 * Returns the initials (max 2 letters) for the avatar fallback.
 * Los grupos no tienen foto, por lo que siempre se muestra el fallback.
 */
function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return "?";

  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";

  return `${first}${last}`.toUpperCase() || "?";
}

export function GroupCard({ group }: GroupCardProps) {
  const { openEditDialog } = useEditGroup();

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start gap-3 min-w-0">
          <Avatar className="size-12 shrink-0">
            <AvatarFallback className="text-sm font-semibold">
              {getInitials(group.name)}
            </AvatarFallback>
          </Avatar>

          <div className="flex flex-col min-w-0 flex-1 gap-1.5">
            <CardTitle asChild className="text-base wrap-anywhere">
              <h2>
                <Link
                  href={`/groups/${group.id}`}
                  className="rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {group.name}
                </Link>
              </h2>
            </CardTitle>

            <Badge
              variant={getClubBadgeVariant(group.club_name)}
              dot
              className="w-fit"
            >
              {group.club_name}
            </Badge>
          </div>
        </div>

        <CardAction>
          <EditButton
            aria-label={`Editar ${group.name}`}
            onClick={() => openEditDialog(group)}
          />
        </CardAction>
      </CardHeader>

      <CardContent>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <UserRoundIcon className="size-4 shrink-0" />
          <span className="min-w-0 wrap-anywhere">
            <span className="text-muted-foreground">Mentora: </span>
            <span className="text-foreground font-medium">
              {group.mentor_name}
            </span>
          </span>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild variant="outline" className="w-full justify-between">
          <Link
            href={`/groups/${group.id}`}
            aria-label={`Ver grupo ${group.name}`}
          >
            Ver grupo
            <ArrowRightIcon aria-hidden="true" className="size-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
