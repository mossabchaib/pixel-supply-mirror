import { PackageOpen, type LucideIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { ReactNode } from 'react';
export function EmptyState({ title,description,icon:Icon=PackageOpen,action }: {title?:string;description?:string;icon?:LucideIcon;action?:ReactNode}) { const {t}=useTranslation(); return <div className="empty-state"><div className="empty-illustration" aria-hidden="true"><div className="empty-line empty-line-one"/><div className="empty-line empty-line-two"/><div className="empty-icon"><Icon strokeWidth={1.3}/></div><span className="empty-dot"/></div><h2>{title ?? t('pages.empty')}</h2><p>{description ?? t('pages.emptyBody')}</p>{action}</div>; }
