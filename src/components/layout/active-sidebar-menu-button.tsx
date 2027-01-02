"use client";

import { usePathname } from "next/navigation";
import type React from "react";
import { SidebarMenuButton } from "@/components/ui/sidebar";
import { ariaCurrent, isActivePath } from "./navigation";

interface Props {
  children: React.ReactNode;
  url: string;
  title: string;
}

export const ActiveSidebarMenuItem = ({ children, url, title }: Props) => {
  const pathname = usePathname();

  return (
    <SidebarMenuButton
      asChild
      className="group/menu-button group-data-[collapsible=icon]:px-[5px]! font-medium gap-3 h-9 [&>svg]:size-auto"
      tooltip={title}
      isActive={isActivePath(pathname, url)}
      aria-current={ariaCurrent(pathname, url)}
    >
      {children}
    </SidebarMenuButton>
  );
};
