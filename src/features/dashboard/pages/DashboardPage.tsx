import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/components/shared/PageHeader';
import { useViewer } from '@/features/auth/hooks/useViewer';
import { routeDefinitions } from '@/routes';
import { AdminDashboard, BranchDashboard, OfficeDashboard, PurchasingDashboard, WarehouseDashboard } from '../components/RoleDashboards';

export function DashboardPage() {
  const { t } = useTranslation();
  const viewer = useViewer();
  const view = {
    admin: <AdminDashboard />,
    warehouse_manager: <WarehouseDashboard />,
    office_employee: <OfficeDashboard />,
    purchasing_officer: <PurchasingDashboard />,
    branch_manager: <BranchDashboard />,
  }[viewer.role];
  return (
    <>
      <PageHeader title={t(routeDefinitions.dashboard.title)} subtitle={t('pages.dashboardSubtitle', { name: viewer.profile.full_name })} />
      <section className="page-content space-y-6">{view}</section>
    </>
  );
}
