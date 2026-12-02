import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import {
  createUser,
  listUsers,
  setUserActive,
  updateUser,
  type AdminUser,
  type CreateUserInput,
  type UpdateUserInput,
} from "./users.functions";

export type { AdminUser };

export function useUsers() {
  return useQuery({ queryKey: ["admin", "users"], queryFn: () => listUsers() });
}

function useErrorToast(fallback: string) {
  return (err: unknown) =>
    toast.error(err instanceof Error && err.message ? err.message : fallback);
}

export function useCreateUser() {
  const qc = useQueryClient();
  const { t } = useTranslation();
  const onError = useErrorToast(
    t("admin.users.toast.saveFailed"),
  );
  return useMutation({
    mutationFn: (data: CreateUserInput) => createUser({ data }),
    onSuccess: () => {
      toast.success(t("admin.users.toast.created"));
      void qc.invalidateQueries({ queryKey: ["admin", "users"] });
    },
    onError,
  });
}

export function useUpdateUser() {
  const qc = useQueryClient();
  const { t } = useTranslation();
  const onError = useErrorToast(
    t("admin.users.toast.saveFailed"),
  );
  return useMutation({
    mutationFn: (data: UpdateUserInput) => updateUser({ data }),
    onSuccess: () => {
      toast.success(t("admin.users.toast.updated"));
      void qc.invalidateQueries({ queryKey: ["admin", "users"] });
    },
    onError,
  });
}

export function useSetUserActive() {
  const qc = useQueryClient();
  const { t } = useTranslation();
  const onError = useErrorToast(
    t("admin.users.toast.saveFailed"),
  );
  return useMutation({
    mutationFn: (data: { id: string; is_active: boolean }) => setUserActive({ data }),
    onSuccess: (_r, v) => {
      toast.success(
        v.is_active
          ? t("admin.users.toast.activated")
          : t("admin.users.toast.deactivated"),
      );
      void qc.invalidateQueries({ queryKey: ["admin", "users"] });
    },
    onError,
  });
}
