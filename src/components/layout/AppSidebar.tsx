
import { Link, useRouterState } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { Truck } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import { navigationFor } from "@/config/navigation";
import { routeDefinitions } from "@/routes";
import { useViewer } from "@/features/auth/hooks/useViewer";

export function AppSidebar() {
  const { t, i18n } = useTranslation();
  const viewer = useViewer();

  const pathname = useRouterState({
    select: (s) => s.location.pathname,
  });

  const items = navigationFor(viewer.role);

  // Find the most specific active route
  const activeKey = items
    .filter((i) => {
      const p = routeDefinitions[i.key].path;
      return pathname === p || pathname.startsWith(p + "/");
    })
    .sort(
      (a, b) =>
        routeDefinitions[b.key].path.length -
        routeDefinitions[a.key].path.length,
    )[0]?.key;

  const groups = Array.from(new Set(items.map((i) => i.group)));

  return (
    <Sidebar
      side={i18n.dir() === "rtl" ? "right" : "left"}
      collapsible="icon"
      className="border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
    >
      {/* Brand */}
      <SidebarHeader className="border-b border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex h-11 items-center gap-3 overflow-hidden px-1 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-600/20">
            <Truck className="size-5" />
          </div>

          <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
            <p className="truncate text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100">
              {t("layout.brand")}
            </p>
            <p className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-slate-400">
              {t("layout.tagline")}
            </p>
          </div>
        </div>
      </SidebarHeader>

      {/* Navigation */}
      <SidebarContent className="gap-3 overflow-x-hidden bg-white px-2 py-4 dark:bg-slate-950 group-data-[collapsible=icon]:px-2">
        {groups.map((group) => (
          <SidebarGroup
            key={group}
            className="min-w-0 px-0 group-data-[collapsible=icon]:px-0"
          >
            <SidebarGroupLabel className="mb-2 h-7 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 group-data-[collapsible=icon]:hidden dark:text-slate-500">
              {t(`layout.groups.${group}`)}
            </SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu className="gap-1.5">
                {items
                  .filter((i) => i.group === group)
                  .map((item) => {
                    const def = routeDefinitions[item.key];
                    const label = t(def.title);
                    const isActive = item.key === activeKey;

                    return (
                      <SidebarMenuItem
                        key={item.key}
                        className="min-w-0"
                      >
                        <SidebarMenuButton
                          asChild
                          isActive={isActive}
                          tooltip={{
                            children: label,
                            hidden: false,
                          }}
                          className={[
                            "relative h-11 rounded-xl px-3",
                            "transition-all duration-200",
                            "text-slate-600 dark:text-slate-400",
                            "hover:bg-blue-50 hover:text-blue-700",
                            "dark:hover:bg-blue-500/10 dark:hover:text-blue-400",
                            "data-[active=true]:bg-blue-50",
                            "data-[active=true]:font-semibold",
                            "data-[active=true]:text-blue-700",
                            "data-[active=true]:hover:bg-blue-50",
                            "dark:data-[active=true]:bg-blue-500/15",
                            "dark:data-[active=true]:text-blue-400",
                            "dark:data-[active=true]:hover:bg-blue-500/15",
                            "group-data-[collapsible=icon]:!size-11",
                            "group-data-[collapsible=icon]:!justify-center",
                            "group-data-[collapsible=icon]:!p-0",
                            "group-data-[collapsible=icon]:[&>svg]:!size-5",
                          ].join(" ")}
                        >
                          <Link
                            to={def.path}
                            className="flex min-w-0 items-center gap-3"
                          >
                            <item.icon className="size-[18px] shrink-0" />

                            <span className="truncate group-data-[collapsible=icon]:hidden">
                              {label}
                            </span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}
