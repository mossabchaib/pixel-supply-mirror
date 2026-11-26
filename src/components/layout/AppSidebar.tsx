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

const groupLabels: Record<string, string> = {
  overview: "نظرة عامة",
  operations: "العمليات",
  management: "الإدارة",
};

// Fallback Arabic labels in case a translation key is missing in ar.json
const fallbackLabels: Record<string, string> = {
  dashboard: "لوحة التحكم",
  notifications: "الإشعارات",
  officeOrders: "طلباتي",
  newOrder: "إنشاء طلب",
  incomingOrders: "الطلبات الواردة",
  inventory: "المخزون والمنتجات",
  deliveryNotes: "أوامر التسليم",
  purchaseRequests: "طلبات الشراء",
  branchDeliveries: "أوامر التسليم",
  users: "المستخدمون",
  branches: "الفروع",
  reports: "التقارير وسجل العمليات",
};

export function AppSidebar() {
  const { t } = useTranslation();
  const viewer = useViewer();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const items = navigationFor(viewer.role);

  // The active item is the one with the longest matching path (so /office/orders/new beats /office/orders)
  const activeKey = items
    .filter((i) => {
      const p = routeDefinitions[i.key].path;
      return pathname === p || pathname.startsWith(p + "/");
    })
    .sort((a, b) => routeDefinitions[b.key].path.length - routeDefinitions[a.key].path.length)[0]?.key;

  const groups = Array.from(new Set(items.map((i) => i.group)));

  return (
    <Sidebar side="right" collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2 py-1.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Truck className="h-4 w-4" />
          </div>
          <span className="truncate text-sm font-semibold group-data-[collapsible=icon]:hidden">
            سلسلة التوريد الذكية
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        {groups.map((group) => (
          <SidebarGroup key={group}>
            <SidebarGroupLabel>{groupLabels[group] ?? group}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {items
                  .filter((i) => i.group === group)
                  .map((item) => {
                    const def = routeDefinitions[item.key];
                    const label = t(def.title, { defaultValue: fallbackLabels[item.key] });
                    return (
                      <SidebarMenuItem key={item.key}>
                        <SidebarMenuButton asChild isActive={item.key === activeKey} tooltip={label}>
                          <Link to={def.path}>
                            <item.icon />
                            <span>{label}</span>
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
