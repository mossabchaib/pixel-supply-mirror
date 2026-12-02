import { useEffect, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Save, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { LoadingSkeleton } from '@/components/shared/LoadingSkeleton';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useViewer } from '@/features/auth/hooks/useViewer';
import { useActiveProducts, useBranches, useCreateOrder } from '@/features/orders/api/useOrders';
import {
  newDraftItem,
  OrderItemsEditor,
  toItemInputs,
  validateDraftItems,
  type DraftItem,
} from '@/features/orders/components/OrderItemsEditor';
import { QueryErrorState } from '@/features/orders/components/QueryErrorState';
import { errorText } from '@/features/orders/lib/errors';

export function NewOrderPage() {
  const { t } = useTranslation();
  const viewer = useViewer();
  const navigate = useNavigate();
  const branches = useBranches();
  const products = useActiveProducts();
  const create = useCreateOrder();

  const [branchId, setBranchId] = useState(viewer.profile.branch_id ?? '');
  const [notes, setNotes] = useState('');
  const [items, setItems] = useState<DraftItem[]>(() => [newDraftItem()]);
  const [branchError, setBranchError] = useState<string | null>(null);
  const [itemsError, setItemsError] = useState<string | null>(null);

  // Drop a preselected branch that is not an active branch.
  useEffect(() => {
    if (branches.data && branchId && !branches.data.some((b) => b.id === branchId)) setBranchId('');
  }, [branches.data, branchId]);

  if (branches.isLoading || products.isLoading) return <LoadingSkeleton />;

  const title = t('nav.newOrder');
  if (branches.isError || products.isError) {
    return (
      <>
        <PageHeader title={title} />
        <section className="page-content">
          <QueryErrorState
            onRetry={() => {
              void branches.refetch();
              void products.refetch();
            }}
          />
        </section>
      </>
    );
  }

  const submit = async (send: boolean) => {
    const branchMessage = branchId ? null : t('office.newOrder.errors.noBranch');
    const itemsMessage = validateDraftItems(items, t);
    setBranchError(branchMessage);
    setItemsError(itemsMessage);
    if (branchMessage || itemsMessage) return;

    try {
      const result = await create.mutateAsync({
        branch_id: branchId,
        notes: notes.trim() || null,
        items: toItemInputs(items),
        send,
      });
      if (result.sendFailed) {
        toast.warning(t('office.newOrder.toast.savedNotSent'));
      } else if (result.sent) {
        toast.success(t('office.newOrder.toast.sent'));
      } else {
        toast.success(t('office.newOrder.toast.savedDraft'));
      }
      await navigate({ to: '/orders/$id', params: { id: result.order.id } });
    } catch (e) {
      toast.error(errorText(t, e, t('office.newOrder.toast.createFailed')));
    }
  };

  return (
    <>
      <PageHeader title={title} subtitle={t('office.newOrder.subtitle')} />
      <section className="page-content space-y-6">
        <div className="section-title">
          <h2>{t('office.newOrder.details')}</h2>
        </div>
        <div className="space-y-4 rounded-lg border bg-card p-6">
          <div className="space-y-2">
            <Label>{t('office.newOrder.fields.branch')}</Label>
            <Select value={branchId} onValueChange={setBranchId}>
              <SelectTrigger>
                <SelectValue placeholder={t('office.newOrder.placeholders.branch')} />
              </SelectTrigger>
              <SelectContent>
                {(branches.data ?? []).map((branch) => (
                  <SelectItem key={branch.id} value={branch.id}>
                    {branch.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {branchError && <p className="text-sm text-destructive">{branchError}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="new-order-notes">{t('office.newOrder.fields.notes')}</Label>
            <Textarea id="new-order-notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
          </div>
        </div>

        <div className="section-title">
          <h2>{t('office.newOrder.items')}</h2>
        </div>
        <div className="rounded-lg border bg-card p-6">
          <OrderItemsEditor items={items} onChange={setItems} products={products.data ?? []} error={itemsError} />
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant="outline" disabled={create.isPending} onClick={() => void submit(false)}>
            <Save className="h-4 w-4" />
            {t('office.newOrder.actions.saveDraft')}
          </Button>
          <Button disabled={create.isPending} onClick={() => void submit(true)}>
            <Send className="h-4 w-4" />
            {t('office.newOrder.actions.send')}
          </Button>
        </div>
      </section>
    </>
  );
}
