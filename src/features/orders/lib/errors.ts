import type { useTranslation } from 'react-i18next';

type T = ReturnType<typeof useTranslation>['t'];

const known: Record<string, string> = {
  'orders.updateBlocked': 'orders.errors.updateBlocked',
  'orders.deleteBlocked': 'orders.errors.deleteBlocked',
  'orders.notDraft': 'orders.errors.notDraft',
  'orders.noItems': 'orders.errors.noItems',
};

/** Arabic message for an error. Known app errors are translated; raw database errors are only logged. */
export function errorText(t: T, error: unknown, fallback: string): string {
  const message = error instanceof Error ? error.message : '';
  const key = known[message];
  if (key) return t(key);
  console.error(error);
  return fallback;
}
