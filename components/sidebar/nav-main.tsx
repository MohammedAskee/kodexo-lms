"use client";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { CirclePlusIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

type NavItem = {
  title: string;
  url: string;
  icon?: React.ReactNode;
};

export function NavMain({ items }: { items: NavItem[] }) {
  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        <Suspense fallback={<NavMainFallback items={items} />}>
          <NavMainInner items={items} />
        </Suspense>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

function NavMainInner({ items }: { items: NavItem[] }) {
  const pathName = usePathname();

  return (
    <>
      {pathName.startsWith("/admin") && (
        <SidebarMenu>
          <SidebarMenuItem className="flex items-center gap-2">
            <SidebarMenuButton
              render={<Link href="/admin/courses/create" />}
              tooltip="Quick Create"
              className="min-w-8 bg-primary text-primary-foreground duration-200 ease-linear hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground"
            >
              <CirclePlusIcon />
              <span>Quick Create</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      )}
      <SidebarMenu>
        {items.map((item) => {
          const isActive =
            pathName === item.url || pathName.startsWith(`${item.url}/`);

          return (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                tooltip={item.title}
                render={
                  <Link
                    href={item.url}
                    className={cn(isActive && "bg-accent text-accent-foreground")}
                  />
                }
              >
                {item.icon && (
                  <span className={cn(isActive && "text-primary")}>
                    {item.icon}
                  </span>
                )}
                <span>{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    </>
  );
}

function NavMainFallback({ items }: { items: NavItem[] }) {
  return (
    <SidebarMenu>
      {items.map((item) => (
        <SidebarMenuItem key={item.title}>
          <SidebarMenuButton tooltip={item.title} render={<Link href={item.url} />}>
            {item.icon && <span>{item.icon}</span>}
            <span>{item.title}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}