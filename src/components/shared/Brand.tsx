import { Boxes } from 'lucide-react';
import { useTranslation } from 'react-i18next';
export function Brand({ compact=false }: { compact?: boolean }) { const {t}=useTranslation(); return <div className="brand"><div className="brand-mark"><Boxes aria-hidden="true"/></div>{!compact && <div><strong dir="ltr">{t('app.name')}</strong><span>{t('app.subtitle')}</span></div>}</div>; }
