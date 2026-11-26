import { useTranslation } from 'react-i18next';
import { statusTone,type Status } from './status';
export function StatusBadge({status}:{status:Status}) { const {t}=useTranslation(); return <span className={`status-badge status-${statusTone[status]}`}><span/>{t(`status.${status}`)}</span>; }
