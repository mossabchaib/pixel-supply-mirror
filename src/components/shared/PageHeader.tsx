import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft } from 'lucide-react';
export function PageHeader({ title, subtitle, actions }: {title:string;subtitle?:string;actions?:ReactNode}) { const {t}=useTranslation(); return <header className="page-heading"><div className="breadcrumb">{t('pages.breadcrumb')}<ChevronLeft size={13}/><span>{title}</span></div><div className="page-heading-row"><div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>{actions}</div></header>; }
