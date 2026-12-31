"use client";

import { LogOutIcon, MoreHorizontalIcon, UserRoundIcon } from "lucide-react";
import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import { toast } from "sonner";

import { logoutAction } from "@/actions/logout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { authClient } from "@/lib/auth-client";

export function NavUser() {
  const session = authClient.useSession();
  const user = session.data?.user;

  const { isMobile, setOpenMobile } = useSidebar();

  const fallbackName =
    user?.name
      .split(" ")
      .slice(0, 2)
      .map((n) => n.charAt(0).toUpperCase())
      .join("") ?? "U";

  async function handleLogout() {
    try {
      const result = await logoutAction();
      if (!result?.serverError) return;
    } catch (error) {
      unstable_rethrow(error);
    }
    toast.error("No se pudo cerrar la sesión. Inténtalo de nuevo.", {
      duration: Number.POSITIVE_INFINITY,
    });
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar className="in-data-[state=expanded]:size-6 transition-[width,height] duration-200 ease-in-out">
                <AvatarImage
                  src={user?.image ?? undefined}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <AvatarFallback>{fallbackName}</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight ms-1">
                <span className="truncate font-medium">{user?.name}</span>
              </div>
              <div className="size-8 rounded-lg flex items-center justify-center bg-sidebar-accent/50 in-[[data-slot=dropdown-menu-trigger]:hover]:bg-transparent">
                <MoreHorizontalIcon className="size-5 opacity-40" size={20} />
              </div>
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuItem asChild className="gap-3 px-1">
              <Link
                href="/profile"
                onClick={() => isMobile && setOpenMobile(false)}
              >
                <UserRoundIcon
                  size={20}
                  className="text-muted-foreground/70"
                  aria-hidden="true"
                />
                <span>Mi perfil</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-3 px-1" onClick={handleLogout}>
              <LogOutIcon
                size={20}
                className="text-muted-foreground/70"
                aria-hidden="true"
              />
              <span>Cerrar sesión</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
