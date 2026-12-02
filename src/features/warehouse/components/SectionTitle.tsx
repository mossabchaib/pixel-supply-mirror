import { useTranslation } from "react-i18next";
import { useViewer } from "@/features/auth/hooks/useViewer";

/** Same section heading as the rest of the app: title on one side, current role on the other. */
export function SectionTitle({ title }: { title: string }) {
  const { t } = useTranslation();
  const viewer = useViewer();
  return (
    <div className="section-title">
      <h2>{title}</h2>
      <span className="section-role">{t(`roles.${viewer.role}`)}</span>
    </div>
  );
}
