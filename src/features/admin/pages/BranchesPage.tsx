import { useMemo, useState } from "react";
import { Pencil, Plus, Power } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/PageHeader";
import { DataTable, type Column } from "@/components/shared/DataTable";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { useBranches, useSaveBranch, useToggleBranch, type Branch } from "../api/useBranches";
import { ActiveBadge } from "../components/ActiveBadge";
import { BranchFormModal } from "../components/BranchFormModal";
import { QueryError } from "../components/QueryError";

const searchText = (b: Branch) => `${b.name} ${b.address ?? ""} ${b.phone ?? ""}`;
const rowKey = (b: Branch) => b.id;

export function BranchesPage() {
  const { t } = useTranslation();
  const { data, isLoading, isError, refetch } = useBranches();
  const save = useSaveBranch();
  const toggle = useToggleBranch();
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Branch | null>(null);
  const [deactivating, setDeactivating] = useState<Branch | null>(null);

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const columns = useMemo<Column<Branch>[]>(
    () => [
      {
        key: "name",
        title: t("admin.branches.fields.name"),
        render: (b) => <span className="font-medium">{b.name}</span>,
      },
      {
        key: "address",
        title: t("admin.branches.fields.address"),
        render: (b) => b.address || "—",
      },
      {
        key: "phone",
        title: t("common.phone"),
        render: (b) => (b.phone ? <span dir="ltr">{b.phone}</span> : "—"),
      },
      {
        key: "active",
        title: t("admin.common.status"),
        render: (b) => <ActiveBadge active={b.is_active} />,
      },
      {
        key: "actions",
        title: t("admin.common.actions"),
        render: (b) => (
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              title={t("admin.common.edit")}
              onClick={() => {
                setEditing(b);
                setFormOpen(true);
              }}
            >
              <Pencil className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              title={
                b.is_active
                  ? t("admin.common.deactivate")
                  : t("admin.common.activate")
              }
              disabled={toggle.isPending}
              onClick={() =>
                b.is_active ? setDeactivating(b) : toggle.mutate({ id: b.id, is_active: true })
              }
            >
              <Power className="h-4 w-4" />
            </Button>
          </div>
        ),
      },
    ],
    [t, toggle],
  );

  const rows = data?.rows ?? [];

  return (
    <>
      <PageHeader
        title={t("nav.branches")}
        subtitle={t("admin.branches.subtitle")}
        actions={
          <Button onClick={openAdd}>
            <Plus className="h-4 w-4 me-2" />
            {t("admin.branches.add")}
          </Button>
        }
      />
      <section className="page-content">
        <div className="section-title">
          <h2>{t("admin.branches.list")}</h2>
        </div>
        {isLoading ? (
          <LoadingSkeleton />
        ) : isError ? (
          <QueryError onRetry={() => void refetch()} />
        ) : rows.length === 0 ? (
          <EmptyState
            title={t("admin.branches.empty.title")}
            description={t("admin.branches.empty.body")}
            action={
              <Button onClick={openAdd}>
                <Plus className="h-4 w-4 me-2" />
                {t("admin.branches.add")}
              </Button>
            }
          />
        ) : (
          <DataTable rows={rows} columns={columns} rowKey={rowKey} searchText={searchText} />
        )}
      </section>

      <BranchFormModal
        open={formOpen}
        onOpenChange={setFormOpen}
        branch={editing}
        busy={save.isPending}
        onSubmit={(values) =>
          save.mutate({ id: editing?.id, values }, { onSuccess: () => setFormOpen(false) })
        }
      />
      <ConfirmDialog
        open={deactivating !== null}
        onOpenChange={(o) => !o && setDeactivating(null)}
        title={t("admin.branches.confirm.deactivateTitle")}
        description={t("admin.branches.confirm.deactivateBody", {
          name: deactivating?.name,
        })}
        busy={toggle.isPending}
        onConfirm={() => {
          if (deactivating)
            toggle.mutate(
              { id: deactivating.id, is_active: false },
              { onSettled: () => setDeactivating(null) },
            );
        }}
      />
    </>
  );
}
