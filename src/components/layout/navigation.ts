import {
  BabyIcon,
  BlocksIcon,
  BookMarkedIcon,
  CalendarDaysIcon,
  ClipboardCheckIcon,
  GaugeIcon,
  GraduationCapIcon,
  HomeIcon,
  type LucideIcon,
  UniversityIcon,
  UserRoundCogIcon,
  UsersRoundIcon,
} from "lucide-react";
import { hasAccess } from "@/lib/permissions";
import type { UserRole } from "@/types/user";

export type NavItem = { title: string; url: string; icon: LucideIcon };
export type NavGroup = {
  title: string;
  /** Kept for screen readers only, where one item needs no visible heading. */
  hideTitle?: boolean;
  items: NavItem[];
};

const navGroups: NavGroup[] = [
  {
    title: "General",
    hideTitle: true,
    items: [{ title: "Dashboard", url: "/dashboard", icon: GaugeIcon }],
  },
  {
    title: "Programa infantil",
    items: [
      { title: "Familias", url: "/families", icon: HomeIcon },
      { title: "Niños", url: "/children", icon: BabyIcon },
      { title: "Grupos", url: "/groups", icon: UsersRoundIcon },
      { title: "Actividades", url: "/activities", icon: CalendarDaysIcon },
      { title: "Asistencia", url: "/attendance", icon: ClipboardCheckIcon },
    ],
  },
  {
    title: "Educación superior",
    items: [
      {
        title: "Universitarios",
        url: "/university-students",
        icon: GraduationCapIcon,
      },
      { title: "Universidades", url: "/universities", icon: UniversityIcon },
    ],
  },
  {
    title: "Configuración",
    items: [
      { title: "Mentoras", url: "/mentors", icon: BookMarkedIcon },
      { title: "Clubes", url: "/clubs", icon: BlocksIcon },
      { title: "Usuarios", url: "/users", icon: UserRoundCogIcon },
    ],
  },
];

/**
 * Candidates for the phone bar, by priority. Each role gets the first four it
 * can open: whoever lacks Universitarios keeps Asistencia in that place.
 */
const barPriority = [
  "/dashboard",
  "/families",
  "/children",
  "/university-students",
  "/attendance",
];
const BAR_SIZE = 4;

function filterItems(groups: NavGroup[], keep: (item: NavItem) => boolean) {
  return groups
    .map((group) => ({ ...group, items: group.items.filter(keep) }))
    .filter((group) => group.items.length > 0);
}

export function getSidebarNav(role: UserRole | null): NavGroup[] {
  return filterItems(navGroups, (item) => hasAccess(role, item.url));
}

/** The bar, and a panel with every other section the role can open. */
export function getMobileNav(role: UserRole | null): {
  bar: NavItem[];
  panel: NavGroup[];
} {
  const groups = getSidebarNav(role);
  const items = groups.flatMap((group) => group.items);
  const bar = barPriority
    .flatMap((url) => items.filter((item) => item.url === url))
    .slice(0, BAR_SIZE);
  return { bar, panel: filterItems(groups, (item) => !bar.includes(item)) };
}

export function isActivePath(pathname: string, url: string): boolean {
  return pathname === url || pathname.startsWith(`${url}/`);
}

/** "page" on the section itself, "true" on the pages inside it. */
export function ariaCurrent(pathname: string, url: string) {
  if (pathname === url) return "page";
  return isActivePath(pathname, url) ? "true" : undefined;
}
