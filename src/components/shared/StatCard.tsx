import type { LucideIcon } from 'lucide-react';
export function StatCard({title,value,detail,icon:Icon}:{title:string;value:string|number;detail?:string;icon:LucideIcon}) {return <article className="stat-card"><div><span>{title}</span><strong>{value}</strong>{detail&&<p>{detail}</p>}</div><div className="stat-icon"><Icon/></div></article>;}
