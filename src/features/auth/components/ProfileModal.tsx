import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';
import { FormModal } from '@/components/shared/FormModal';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useViewer } from '../hooks/useViewer';
import { useUpdateProfile } from '../api/useUpdateProfile';

export function ProfileModal({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { t } = useTranslation();
  const viewer = useViewer();
  const update = useUpdateProfile(viewer.userId);
  const [fullName, setFullName] = useState(viewer.profile.full_name);
  const [phone, setPhone] = useState(viewer.profile.phone ?? '');
  const [error, setError] = useState('');

  // Reset the form to the saved values every time the modal opens.
  useEffect(() => {
    if (open) {
      setFullName(viewer.profile.full_name);
      setPhone(viewer.profile.phone ?? '');
      setError('');
    }
  }, [open, viewer.profile.full_name, viewer.profile.phone]);

  function submit() {
    const name = fullName.trim();
    if (!name) {
      setError(t('auth.profile.nameRequired'));
      return;
    }
    update.mutate(
      { full_name: name, phone: phone.trim() || null },
      {
        onSuccess: () => {
          toast.success(t('auth.profile.saved'));
          onOpenChange(false);
        },
        onError: () => toast.error(t('auth.profile.saveError')),
      },
    );
  }

  return (
    <FormModal
      open={open}
      onOpenChange={onOpenChange}
      title={t('auth.profile.title')}
      description={t('auth.profile.description')}
      onSubmit={submit}
      busy={update.isPending}
    >
      <div className="space-y-2">
        <Label htmlFor="profile-full-name">{t('auth.profile.fullName')}</Label>
        <Input id="profile-full-name" value={fullName} onChange={(e) => setFullName(e.target.value)} autoComplete="name" aria-invalid={!!error} />
        {error && <p className="text-sm text-destructive">{error}</p>}
      </div>
      <div className="space-y-2">
        <Label htmlFor="profile-phone">{t('auth.profile.phone')}</Label>
        <Input id="profile-phone" type="tel" dir="ltr" className="text-start" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
      </div>
    </FormModal>
  );
}
