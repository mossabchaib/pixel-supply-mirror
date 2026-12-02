import { AlertTriangle, RefreshCw } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/shared/EmptyState';

/** Error state with a retry button. Use with `onRetry={() => query.refetch()}`. */
export function QueryErrorState({ onRetry }: { onRetry: () => void }) {
  const { t } = useTranslation();
  return (
    <EmptyState
      icon={AlertTriangle}
      title={t('orders.errorState.title')}
      description={t('orders.errorState.body')}
      action={
        <Button variant="outline" onClick={onRetry}>
          <RefreshCw className="h-4 w-4" />
          {t('orders.errorState.retry')}
        </Button>
      }
    />
  );
}
