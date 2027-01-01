type BadgeVariant =
  | "blue-subtle"
  | "green-subtle"
  | "purple-subtle"
  | "pink-subtle";

const CLUB_BADGE_MAP: Record<string, BadgeVariant> = {
  Jouse: "blue-subtle",
  Samuel: "green-subtle",
  "Moises Parvulos": "purple-subtle",
  "Moises Maternal": "pink-subtle",
};

const CLUB_DOT_COLOR_MAP: Record<string, string> = {
  Jouse: "bg-blue-solid",
  Samuel: "bg-green-solid",
  "Moises Parvulos": "bg-purple-solid",
  "Moises Maternal": "bg-pink-solid",
};

const CLUB_AVATAR_COLOR_MAP: Record<string, string> = {
  Jouse:
    "border-blue-subtle-border bg-blue-subtle text-blue-subtle-foreground",
  Samuel:
    "border-green-subtle-border bg-green-subtle text-green-subtle-foreground",
  "Moises Parvulos":
    "border-purple-subtle-border bg-purple-subtle text-purple-subtle-foreground",
  "Moises Maternal":
    "border-pink-subtle-border bg-pink-subtle text-pink-subtle-foreground",
};

export function getClubBadgeVariant(clubName: string): BadgeVariant {
  return CLUB_BADGE_MAP[clubName] ?? "blue-subtle";
}

export function getClubDotColor(clubName: string): string {
  return CLUB_DOT_COLOR_MAP[clubName] ?? "bg-blue-solid";
}

export function getClubAvatarColor(clubName: string): string {
  return CLUB_AVATAR_COLOR_MAP[clubName] ?? CLUB_AVATAR_COLOR_MAP.Jouse;
}
