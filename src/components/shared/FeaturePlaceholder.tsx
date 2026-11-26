import { useTranslation } from 'react-i18next';
import { PageHeader } from './PageHeader';
import { EmptyState } from './EmptyState';
import { useViewer } from '@/features/auth/hooks/useViewer';
import { routeDefinitions,type PageKey } from '@/routes';
export function FeaturePlaceholder({page}:{page:PageKey}) {const {t}=useTranslation();const viewer=useViewer();return <><PageHeader title={t(routeDefinitions[page].title)} subtitle={page==='dashboard'?t('pages.dashboardSubtitle',{name:viewer.profile.full_name}):t('pages.subtitle',{role:t(`roles.${viewer.role}`)})}/><section className="page-content"><div className="section-title"><h2>{t(routeDefinitions[page].title)}</h2><span className="section-role">{t(`roles.${viewer.role}`)}</span></div><EmptyState title={t(page==='dashboard'?'pages.dashboardEmpty':'pages.empty')} description={t(page==='dashboard'?'pages.dashboardEmptyBody':'pages.emptyBody')}/></section></>;}
