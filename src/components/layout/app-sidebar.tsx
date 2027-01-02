"use client";

import Image from "next/image";
import Link from "next/link";
import { ModeToggle } from "@/components/layout/mode-toggle";
import { NavUser } from "@/components/layout/nav-user";
import { InstallAppButton } from "@/components/pwa/install-app-button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/cn";
import type { UserRole } from "@/types/user";
import { ActiveSidebarMenuItem } from "./active-sidebar-menu-button";
import { getSidebarNav } from "./navigation";

function SidebarLogo() {
  return (
    <div className="flex px-2 group-data-[collapsible=icon]:px-0 transition-[padding] duration-200 ease-in-out">
      <Link
        className="inline-flex items-center gap-3 overflow-hidden rounded-md focus-visible:outline-ring focus-visible:outline-2 focus-visible:outline-offset-4"
        href="/"
        aria-label="AVNES · Inicio"
      >
        <Image
          src="/logo.png"
          alt=""
          width={40}
          height={40}
          priority
          className="size-10 shrink-0 rounded-full group-data-[collapsible=icon]:size-8 transition-[width,height] duration-200 ease-in-out"
        />
        <span className="flex min-w-0 flex-col group-data-[collapsible=icon]:hidden">
          <span className="font-semibold leading-tight">AVNES</span>
          <span className="text-xs text-muted-foreground">
            Panel de administración
          </span>
        </span>
      </Link>
    </div>
  );
}

type AppSidebarProps = React.ComponentProps<typeof Sidebar> & {
  userRole: UserRole | null;
};

export function AppSidebar({ userRole, ...props }: AppSidebarProps) {
  const { isMobile } = useSidebar();

  // Phones navigate with the bottom bar instead (see MobileNav).
  if (isMobile) return null;

  return (
    <Sidebar collapsible="icon" variant="inset" {...props}>
      <SidebarHeader className="h-16 mb-2 justify-center">
        <SidebarLogo />
      </SidebarHeader>
      <SidebarContent className="-mt-2">
        <nav aria-label="Secciones" className="flex flex-col">
          {getSidebarNav(userRole).map((item) => (
            <SidebarGroup key={item.title}>
              <SidebarGroupLabel
                className={cn(
                  "uppercase tracking-wider text-muted-foreground",
                  item.hideTitle && "sr-only",
                )}
              >
                {item.title}
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {item.items.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <ActiveSidebarMenuItem title={item.title} url={item.url}>
                        <Link href={item.url}>
                          {item.icon && (
                            <item.icon
                              className="text-muted-foreground/65 group-data-[active=true]/menu-button:text-blue-subtle-foreground"
                              size={22}
                              aria-hidden="true"
                            />
                          )}
                          <span>{item.title}</span>
                        </Link>
                      </ActiveSidebarMenuItem>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </nav>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <InstallAppButton sidebar />
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="flex items-center gap-2">
          <NavUser />
          <ModeToggle />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
