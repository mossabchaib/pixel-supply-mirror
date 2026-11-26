import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Status } from './status';
export function OrderTimeline({events}:{events:{status:Status;date:string;completed:boolean}[]}){const {t}=useTranslation();return <ol className="order-timeline">{events.map((event,index)=><li key={index} data-completed={event.completed}><span className="timeline-point">{event.completed&&<Check size={13}/>}</span><div><strong>{t(`status.${event.status}`)}</strong><time>{event.date}</time></div></li>)}</ol>;}
