import { Skeleton } from '@/components/ui/skeleton';
import { useTranslation } from 'react-i18next';
export function LoadingSkeleton() { const {t}=useTranslation(); return <div className="space-y-5 p-8" role="status" aria-label={t('common.loading')}><Skeleton className="h-8 w-48"/><Skeleton className="h-4 w-72 max-w-full"/><Skeleton className="h-64 w-full"/></div>; }
