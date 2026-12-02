import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FormModal } from "@/components/shared/FormModal";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Branch } from "../api/useBranches";
import type { AdminUser } from "../api/useUsers";
import { userRoles, type UserRoleValue } from "./userRoles";

export type UserFormValues = {
  email: string;
  password: string;
  full_name: string;
  phone: string | null;
  role: UserRoleValue;
  branch_id: string | null;
  is_active: boolean;
};

const NO_BRANCH = "__none__";
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function UserFormModal({
  open,
  onOpenChange,
  user,
  branches,
  isSelf,
  busy,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: AdminUser | null;
  branches: Branch[];
  isSelf: boolean;
  busy: boolean;
  onSubmit: (values: UserFormValues) => void;
}) {
  const { t } = useTranslation();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<UserRoleValue>("office_employee");
  const [branchId, setBranchId] = useState(NO_BRANCH);
  const [active, setActive] = useState(true);
  const [touched, setTouched] = useState(false);
  const editing = user !== null;

  useEffect(() => {
    if (!open) return;
    setFullName(user?.full_name ?? "");
    setEmail(user?.email ?? "");
    setPassword("");
    setPhone(user?.phone ?? "");
    setRole(user?.role ?? "office_employee");
    setBranchId(user?.branch_id ?? NO_BRANCH);
    setActive(user?.is_active ?? true);
    setTouched(false);
  }, [open, user]);

  const required = t("admin.common.required");
  const nameError = touched && !fullName.trim() ? required : "";
  const emailError =
    touched && !editing && !emailRe.test(email.trim())
      ? t("admin.users.validation.emailInvalid")
      : "";
  const passwordError =
    touched && !editing && password.length < 8
      ? t("admin.users.validation.passwordShort")
      : "";

  return (
    <FormModal
      open={open}
      onOpenChange={onOpenChange}
      busy={busy}
      title={
        editing
          ? t("admin.users.edit")
          : t("admin.users.add")
      }
      onSubmit={() => {
        setTouched(true);
        if (!fullName.trim()) return;
        if (!editing && (!emailRe.test(email.trim()) || password.length < 8)) return;
        onSubmit({
          email: email.trim(),
          password,
          full_name: fullName.trim(),
          phone: phone.trim() || null,
          role,
          branch_id: branchId === NO_BRANCH ? null : branchId,
          is_active: active,
        });
      }}
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="user-name">{t("common.fullName")}</Label>
          <Input
            id="user-name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            aria-invalid={!!nameError}
          />
          {nameError && <p className="text-sm text-destructive">{nameError}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="user-email">
            {t("admin.users.fields.email")}
          </Label>
          <Input
            id="user-email"
            type="email"
            dir="ltr"
            className="text-start"
            value={email}
            disabled={editing}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!emailError}
          />
          {emailError && <p className="text-sm text-destructive">{emailError}</p>}
        </div>
        {!editing && (
          <div className="space-y-2">
            <Label htmlFor="user-password">
              {t("admin.users.fields.password")}
            </Label>
            <Input
              id="user-password"
              type="password"
              dir="ltr"
              className="text-start"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={!!passwordError}
            />
            {passwordError && <p className="text-sm text-destructive">{passwordError}</p>}
          </div>
        )}
        <div className="space-y-2">
          <Label htmlFor="user-phone">{t("common.phone")}</Label>
          <Input
            id="user-phone"
            type="tel"
            dir="ltr"
            className="text-start"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label>{t("admin.users.fields.role")}</Label>
          <Select value={role} onValueChange={(v) => setRole(v as UserRoleValue)} disabled={isSelf}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {userRoles.map((r) => (
                <SelectItem key={r} value={r}>
                  {t(`roles.${r}`)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>{t("admin.users.fields.branch")}</Label>
          <Select value={branchId} onValueChange={setBranchId}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={NO_BRANCH}>
                {t("admin.users.noBranch")}
              </SelectItem>
              {branches.map((b) => (
                <SelectItem key={b.id} value={b.id}>
                  {b.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {editing && (
          <div className="flex items-center justify-between">
            <Label htmlFor="user-active">{t("admin.common.active")}</Label>
            <Switch
              id="user-active"
              checked={active}
              onCheckedChange={setActive}
              disabled={isSelf}
            />
          </div>
        )}
        {isSelf && (
          <p className="text-sm text-muted-foreground">
            {t("admin.users.selfNote")}
          </p>
        )}
      </div>
    </FormModal>
  );
}
