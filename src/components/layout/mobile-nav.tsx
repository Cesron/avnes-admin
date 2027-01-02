"use client";

import {
  CircleUserRoundIcon,
  LogOutIcon,
  type LucideIcon,
  MenuIcon,
} from "lucide-react";
import Image from "next/image";
import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { InstallAppButton } from "@/components/pwa/install-app-button";
import { SegmentedControl } from "@/components/segmented-control";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/cn";
import type { UserRole } from "@/types/user";
import {
  ariaCurrent,
  getMobileNav,
  isActivePath,
  type NavGroup,
} from "./navigation";
import { useAccount } from "./use-account";

const tabClass =
  "group/tab flex h-full w-full min-w-0 touch-manipulation flex-col items-center justify-center gap-1 rounded-md text-xs font-medium text-muted-foreground outline-hidden [-webkit-tap-highlight-color:transparent] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset";
const activeTabClass = "font-semibold text-blue-subtle-foreground";

const rowClass =
  "flex min-h-12 w-full min-w-0 items-center gap-3 rounded-md px-3 py-2 text-left text-sm font-medium outline-hidden hover:bg-accent active:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset";

export function MobileNav({ userRole }: { userRole: UserRole | null }) {
  const pathname = usePathname();
  const { bar, panel } = getMobileNav(userRole);

  return (
    <nav
      data-slot="mobile-nav"
      aria-label="Navegación principal"
      className="fixed inset-x-0 bottom-0 z-40 h-[calc(var(--mobile-nav-height)+env(safe-area-inset-bottom))] border-t bg-sidebar pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] md:hidden print:hidden"
    >
      {/* Widths follow the labels: "Universitarios" overflows an equal fifth. */}
      <ul className="mx-auto flex h-full max-w-lg">
        {bar.map((item) => {
          const active = isActivePath(pathname, item.url);
          return (
            <li key={item.url} className="min-w-0 flex-auto">
              <Link
                href={item.url}
                aria-current={ariaCurrent(pathname, item.url)}
                className={cn(tabClass, active && activeTabClass)}
              >
                <LinkTabIcon icon={item.icon} active={active} />
                <span className="max-w-full truncate">{item.title}</span>
              </Link>
            </li>
          );
        })}
        <li className="min-w-0 flex-auto">
          <MobilePanel
            groups={panel}
            // Every page outside the bar is reached from this panel.
            active={!bar.some((item) => isActivePath(pathname, item.url))}
          />
        </li>
      </ul>
    </nav>
  );
}

function TabIcon({
  icon: Icon,
  active,
  pending,
}: {
  icon: LucideIcon;
  active: boolean;
  pending?: boolean;
}) {
  return (
    <span
      className={cn(
        "flex h-7 w-14 shrink-0 items-center justify-center rounded-full transition-colors group-active/tab:bg-foreground/10",
        pending && "bg-foreground/10",
        active && "bg-blue-subtle",
      )}
    >
      <Icon
        aria-hidden="true"
        className="size-5"
        strokeWidth={active ? 2.25 : 2}
      />
    </span>
  );
}

/** Acknowledges the tap while a slow connection loads the next page. */
function LinkTabIcon(props: { icon: LucideIcon; active: boolean }) {
  const { pending } = useLinkStatus();
  return <TabIcon {...props} pending={pending} />;
}

function MobilePanel({
  groups,
  active,
}: {
  groups: NavGroup[];
  active: boolean;
}) {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const [open, setOpen] = useState(false);

  // Links close the panel themselves; this covers the browser's back button.
  // biome-ignore lint/correctness/useExhaustiveDependencies: the route change is the trigger.
  useEffect(() => setOpen(false), [pathname]);

  // With no section left to show, the panel only holds the account.
  const hasSections = groups.length > 0;
  const label = hasSections ? "Más" : "Cuenta";

  return (
    <Sheet open={open && isMobile} onOpenChange={setOpen}>
      <SheetTrigger className={cn(tabClass, active && activeTabClass)}>
        <TabIcon
          icon={hasSections ? MenuIcon : CircleUserRoundIcon}
          active={active}
        />
        <span className="max-w-full truncate">{label}</span>
      </SheetTrigger>
      <SheetContent
        side="bottom"
        aria-describedby={undefined}
        onOpenAutoFocus={(event) => {
          // Start at the top of the panel. Radix skips links, so it would land
          // on the theme buttons, past every section.
          event.preventDefault();
          if (event.currentTarget instanceof HTMLElement) {
            event.currentTarget.focus();
          }
        }}
        className="max-h-[85dvh] gap-0 outline-hidden rounded-t-xl pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)]"
      >
        <SheetTitle className="sr-only">
          {hasSections ? "Más secciones" : "Cuenta"}
        </SheetTitle>
        <div className="flex shrink-0 border-b py-2 pr-16 pl-2">
          <SheetClose asChild>
            <Link
              href="/"
              aria-current={pathname === "/" ? "page" : undefined}
              className={cn(rowClass, "w-auto py-1")}
            >
              <Image
                src="/logo.png"
                alt=""
                width={36}
                height={36}
                className="size-9 shrink-0 rounded-full"
              />
              <span className="min-w-0">
                <span className="block font-semibold leading-tight">AVNES</span>
                <span className="block text-xs font-normal text-muted-foreground">
                  Ir a Inicio
                </span>
              </span>
            </Link>
          </SheetClose>
        </div>

        <div className="scrollbar-subtle min-h-0 space-y-5 overflow-y-auto overscroll-contain px-2 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          {hasSections && (
            <nav aria-label="Más secciones" className="space-y-5">
              {groups.map((group) => (
                <section key={group.title} aria-label={group.title}>
                  <PanelHeading>{group.title}</PanelHeading>
                  <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(9.5rem,100%),1fr))] gap-1">
                    {group.items.map((item) => {
                      const current = isActivePath(pathname, item.url);
                      return (
                        <li key={item.url} className="min-w-0">
                          <SheetClose asChild>
                            <Link
                              href={item.url}
                              aria-current={ariaCurrent(pathname, item.url)}
                              className={cn(
                                rowClass,
                                current &&
                                  "bg-blue-subtle font-semibold text-blue-subtle-foreground hover:bg-blue-subtle",
                              )}
                            >
                              <item.icon
                                aria-hidden="true"
                                className={cn(
                                  "size-5 shrink-0",
                                  !current && "text-muted-foreground",
                                )}
                              />
                              <span className="min-w-0 wrap-anywhere">
                                {item.title}
                              </span>
                            </Link>
                          </SheetClose>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </nav>
          )}
          <AccountSection />
        </div>
      </SheetContent>
    </Sheet>
  );
}

function PanelHeading({ children }: { children: string }) {
  return (
    <h3 className="mb-1 px-3 text-xs font-medium text-muted-foreground">
      {children}
    </h3>
  );
}

const themes = [
  { value: "light", label: "Claro" },
  { value: "dark", label: "Oscuro" },
  { value: "system", label: "Sistema" },
] as const;

function AccountSection() {
  const pathname = usePathname();
  const { user, initials, logout } = useAccount();
  const { theme, setTheme } = useTheme();
  const [leaving, setLeaving] = useState(false);

  async function handleLogout() {
    setLeaving(true);
    try {
      await logout();
    } finally {
      setLeaving(false);
    }
  }

  return (
    <section aria-label="Cuenta">
      <PanelHeading>Cuenta</PanelHeading>
      <SheetClose asChild>
        <Link
          href="/profile"
          aria-current={pathname === "/profile" ? "page" : undefined}
          className={cn(
            rowClass,
            pathname === "/profile" && "bg-blue-subtle hover:bg-blue-subtle",
          )}
        >
          <Avatar>
            <AvatarImage
              src={user?.image ?? undefined}
              alt=""
              referrerPolicy="no-referrer"
              className="object-cover"
            />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <span className="min-w-0">
            <span className="block">Mi perfil</span>
            <span className="block truncate text-xs font-normal text-muted-foreground">
              {user?.name}
            </span>
          </span>
        </Link>
      </SheetClose>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-3 py-2">
        <span aria-hidden="true" className="text-sm font-medium">
          Tema
        </span>
        <SegmentedControl
          label="Tema"
          value={theme ?? "system"}
          options={themes}
          onChange={setTheme}
        />
      </div>
      <InstallAppButton
        variant="ghost"
        className="min-h-12 justify-start gap-3 px-3 has-[>svg]:px-3 [&_svg:not([class*='size-'])]:size-5 [&_svg]:text-muted-foreground"
      />
      <Button
        type="button"
        variant="ghost"
        aria-disabled={leaving}
        onClick={handleLogout}
        className="min-h-12 w-full justify-start gap-3 px-3 has-[>svg]:px-3"
      >
        <LogOutIcon
          aria-hidden="true"
          className="size-5 text-muted-foreground"
        />
        {leaving ? "Cerrando sesión…" : "Cerrar sesión"}
      </Button>
    </section>
  );
}
