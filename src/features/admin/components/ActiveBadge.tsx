import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";

export function ActiveBadge({ active }: { active: boolean }) {
  const { t } = useTranslation();
  return (
    <Badge variant={active ? "default" : "secondary"}>
      {active
        ? t("admin.common.active")
        : t("admin.common.inactive")}
    </Badge>
  );
}
