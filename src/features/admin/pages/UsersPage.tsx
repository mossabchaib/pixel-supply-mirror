import { useMemo, useState } from "react";
import { Pencil, Plus, Power } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/PageHeader";
import { DataTable, type Column } from "@/components/shared/DataTable";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { useViewer } from "@/features/auth/hooks/useViewer";
import { useBranches } from "../api/useBranches";
import {
  useCreateUser,
  useSetUserActive,
  useUpdateUser,
  useUsers,
  type AdminUser,
} from "../api/useUsers";
import { ActiveBadge } from "../components/ActiveBadge";
import { QueryError } from "../components/QueryError";
import { UserFormModal, type UserFormValues } from "../components/UserFormModal";
import { userRoles } from "../components/userRoles";

const searchText = (u: AdminUser) => `${u.full_name} ${u.email} ${u.phone ?? ""}`;
const rowKey = (u: AdminUser) => u.id;
const roleOf = (u: AdminUser) => u.role ?? "";

export function UsersPage() {
  const { t } = useTranslation();
  const viewer = useViewer();
  const { data: users, isLoading, isError, error, refetch } = useUsers();
if (isError) console.error("users error:", error);
  const { data: branchData } = useBranches();
  const create = useCreateUser();
  const update = useUpdateUser();
  const setActive = useSetUserActive();
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<AdminUser | null>(null);
  const [deactivating, setDeactivating] = useState<AdminUser | null>(null);

  const branches = useMemo(() => branchData?.rows ?? [], [branchData]);
  const branchName = useMemo(() => new Map(branches.map((b) => [b.id, b.name])), [branches]);
  const roleFilters = useMemo(
    () => userRoles.map((r) => ({ value: r, label: t(`roles.${r}`) })),
    [t],
  );

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const columns = useMemo<Column<AdminUser>[]>(
    () => [
      {
        key: "name",
        title: t("common.fullName"),
        render: (u) => <span className="font-medium">{u.full_name || "—"}</span>,
      },
      {
        key: "email",
        title: t("admin.users.fields.email"),
        render: (u) => (u.email ? <span dir="ltr">{u.email}</span> : "—"),
      },
      {
        key: "role",
        title: t("admin.users.fields.role"),
        render: (u) => (u.role ? t(`roles.${u.role}`) : "—"),
      },
      {
        key: "branch",
        title: t("admin.users.fields.branch"),
        render: (u) => (u.branch_id ? (branchName.get(u.branch_id) ?? "—") : "—"),
      },
      {
        key: "phone",
        title: t("common.phone"),
        render: (u) => (u.phone ? <span dir="ltr">{u.phone}</span> : "—"),
      },
      {
        key: "active",
        title: t("admin.common.status"),
        render: (u) => <ActiveBadge active={u.is_active} />,
      },
      {
        key: "actions",
        title: t("admin.common.actions"),
        render: (u) => {
          const self = u.id === viewer.userId;
          return (
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                title={t("admin.common.edit")}
                onClick={() => {
                  setEditing(u);
                  setFormOpen(true);
                }}
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                title={
                  u.is_active
                    ? t("admin.common.deactivate")
                    : t("admin.common.activate")
                }
                disabled={setActive.isPending || (self && u.is_active)}
                onClick={() =>
                  u.is_active ? setDeactivating(u) : setActive.mutate({ id: u.id, is_active: true })
                }
              >
                <Power className="h-4 w-4" />
              </Button>
            </div>
          );
        },
      },
    ],
    [t, branchName, viewer.userId, setActive],
  );

  const submit = (values: UserFormValues) => {
    const done = { onSuccess: () => setFormOpen(false) };
    if (editing) {
      update.mutate(
        {
          id: editing.id,
          full_name: values.full_name,
          phone: values.phone,
          role: values.role,
          branch_id: values.branch_id,
          is_active: values.is_active,
        },
        done,
      );
    } else {
      create.mutate(
        {
          email: values.email,
          password: values.password,
          full_name: values.full_name,
          phone: values.phone,
          role: values.role,
          branch_id: values.branch_id,
        },
        done,
      );
    }
  };

  const rows = users ?? [];

  return (
    <>
      <PageHeader
        title={t("nav.users")}
        subtitle={t("admin.users.subtitle")}
        actions={
          <Button onClick={openAdd}>
            <Plus className="h-4 w-4 me-2" />
            {t("admin.users.add")}
          </Button>
        }
      />
      <section className="page-content">
        <div className="section-title">
          <h2>{t("admin.users.list")}</h2>
        </div>
        {isLoading ? (
          <LoadingSkeleton />
        ) : isError ? (
          <QueryError onRetry={() => void refetch()} />
        ) : rows.length === 0 ? (
          <EmptyState
            title={t("admin.users.empty.title")}
            description={t("admin.users.empty.body")}
            action={
              <Button onClick={openAdd}>
                <Plus className="h-4 w-4 me-2" />
                {t("admin.users.add")}
              </Button>
            }
          />
        ) : (
          <DataTable
            rows={rows}
            columns={columns}
            rowKey={rowKey}
            searchText={searchText}
            filters={roleFilters}
            filterValue={roleOf}
          />
        )}
      </section>

      <UserFormModal
        open={formOpen}
        onOpenChange={setFormOpen}
        user={editing}
        branches={branches}
        isSelf={editing?.id === viewer.userId}
        busy={create.isPending || update.isPending}
        onSubmit={submit}
      />
      <ConfirmDialog
        open={deactivating !== null}
        onOpenChange={(o) => !o && setDeactivating(null)}
        title={t("admin.users.confirm.deactivateTitle")}
        description={t("admin.users.confirm.deactivateBody")}
        busy={setActive.isPending}
        onConfirm={() => {
          if (deactivating)
            setActive.mutate(
              { id: deactivating.id, is_active: false },
              { onSettled: () => setDeactivating(null) },
            );
        }}
      />
    </>
  );
}
