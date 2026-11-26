import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { Bell, LogOut, User } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { supabase } from "@/integrations/supabase/client";
import { useViewer } from "@/features/auth/hooks/useViewer";
import { useNotificationsRealtime, useUnreadCount } from "@/features/notifications/api/useNotifications";

export const roleLabels: Record<string, string> = {
  admin: "المدير العام",
  office_employee: "موظف المكتب",
  warehouse_manager: "مدير المخزن",
  purchasing_officer: "مسؤول المشتريات",
  branch_manager: "مدير الفرع",
};

export function AppHeader() {
  const viewer = useViewer();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: unread = 0 } = useUnreadCount(viewer.userId);
  useNotificationsRealtime(viewer.userId);

  async function logout() {
    await supabase.auth.signOut();
    queryClient.clear();
    await navigate({ to: "/login" });
  }

  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-2 border-b bg-background px-4">
      <SidebarTrigger />
      <div className="flex-1" />

      <Button asChild variant="ghost" size="icon" className="relative" aria-label="الإشعارات">
        <Link to="/notifications">
          <Bell className="h-5 w-5" />
          {unread > 0 && (
            <span className="absolute -top-0.5 -end-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-medium text-destructive-foreground">
              {unread > 99 ? "99+" : unread}
            </span>
          )}
        </Link>
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="gap-2">
            <User className="h-4 w-4" />
            <span className="hidden sm:inline">{viewer.profile.full_name}</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>
            <div className="text-sm font-medium">{viewer.profile.full_name}</div>
            <div className="text-xs font-normal text-muted-foreground">{roleLabels[viewer.role]}</div>
            <div className="text-xs font-normal text-muted-foreground" dir="ltr">
              {viewer.email}
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={logout} className="gap-2 text-destructive">
            <LogOut className="h-4 w-4" />
            تسجيل الخروج
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
