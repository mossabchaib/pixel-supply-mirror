import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import {
  Bell,
  LogOut,
  User,
  UserRound,
  ChevronDown,
} from "lucide-react";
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
import { ProfileModal } from "@/features/auth/components/ProfileModal";
import {
  useNotificationsRealtime,
  useUnreadCount,
} from "@/features/notifications/api/useNotifications";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function AppHeader() {
  const { t } = useTranslation();
  const [profileOpen, setProfileOpen] = useState(false);
  const viewer: any = useViewer();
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
    <>
      <header className="sticky top-0 z-10 flex h-16 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/80 sm:px-6">
        {/* Sidebar */}
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-card">
          <SidebarTrigger className="h-9 w-9" />
        </div>

        <div className="flex-1" />

        {/* Language */}
        <LanguageSwitcher />

        {/* Notifications */}
        <Button
          asChild
          variant="outline"
          size="icon"
          className="relative h-10 w-10 rounded-xl bg-card"
          aria-label={t("layout.notifications")}
        >
          <Link to="/notifications">
            <Bell className="h-[18px] w-[18px]" />

            {unread > 0 && (
              <span className="absolute -end-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full border-2 border-background bg-destructive px-1 text-[10px] font-bold leading-none text-destructive-foreground tabular-nums">
                {unread > 99 ? "99+" : unread}
              </span>
            )}
          </Link>
        </Button>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="h-10 gap-2 rounded-xl bg-card px-2.5 sm:px-3"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <UserRound className="h-4 w-4" />
              </div>

              <span className="hidden max-w-36 truncate text-sm font-medium sm:inline">
                {viewer.profile.full_name}
              </span>

              <ChevronDown className="hidden h-4 w-4 text-muted-foreground sm:block" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            sideOffset={8}
            className="w-64 rounded-xl p-2"
          >
            <DropdownMenuLabel className="px-3 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <UserRound className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {viewer.profile.full_name}
                  </p>

                  <p className="text-xs font-medium text-muted-foreground">
                    {t(`roles.${viewer.role}`)}
                  </p>
                </div>
              </div>

              <div
                dir="ltr"
                className="mt-3 truncate rounded-lg bg-muted/50 px-3 py-2 text-start text-xs text-muted-foreground"
              >
                {viewer.email}
              </div>
            </DropdownMenuLabel>

            <DropdownMenuSeparator className="my-1" />

            <DropdownMenuItem
              onClick={() => setProfileOpen(true)}
              className="cursor-pointer gap-3 rounded-lg px-3 py-2.5"
            >
              <User className="h-4 w-4 text-muted-foreground" />
              <span>{t("layout.profile")}</span>
            </DropdownMenuItem>

            <DropdownMenuSeparator className="my-1" />

            <DropdownMenuItem
              onClick={logout}
              className="cursor-pointer gap-3 rounded-lg px-3 py-2.5 text-destructive focus:bg-destructive/10 focus:text-destructive"
            >
              <LogOut className="h-4 w-4" />
              <span>{t("layout.logout")}</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>

      <ProfileModal
        open={profileOpen}
        onOpenChange={setProfileOpen}
      />
    </>
  );
}