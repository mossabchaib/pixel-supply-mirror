import { useMemo,useState,type ReactNode } from 'react';
import { Search,ChevronRight,ChevronLeft,SlidersHorizontal } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { EmptyState } from './EmptyState';
export type Column<T> = {key:string;title:string;render:(row:T)=>ReactNode};
export function DataTable<T>({rows,columns,rowKey,searchText,filters=[],filterValue,pageSize=10}:{rows:T[];columns:Column<T>[];rowKey:(row:T)=>string;searchText:(row:T)=>string;filters?:{value:string;label:string}[];filterValue?:(row:T)=>string;pageSize?:number}){
 const {t}=useTranslation();const [search,setSearch]=useState('');const [filter,setFilter]=useState('');const [page,setPage]=useState(1);
 const visible=useMemo(()=>rows.filter(r=>searchText(r).toLowerCase().includes(search.toLowerCase())&&(!filter||filterValue?.(r)===filter)),[rows,search,filter,filterValue,searchText]);
 const total=Math.max(1,Math.ceil(visible.length/Math.max(1,pageSize)));const current=Math.min(page,total);const slice=visible.slice((current-1)*pageSize,current*pageSize);
 return <div className="data-table"><div className="table-toolbar"><div className="table-search"><Search size={16}/><Input aria-label={t('common.search')} placeholder={t('common.search')} value={search} onChange={e=>{setSearch(e.target.value);setPage(1);}}/></div>{filters.length>0&&<label className="table-filter"><SlidersHorizontal size={15}/><select aria-label={t('common.filter')} value={filter} onChange={e=>{setFilter(e.target.value);setPage(1);}}><option value="">{t('common.all')}</option>{filters.map(f=><option key={f.value} value={f.value}>{f.label}</option>)}</select></label>}</div>{slice.length===0?<EmptyState title={t('common.noResults')}/>:<div className="table-scroll"><table><thead><tr>{columns.map(c=><th key={c.key}>{c.title}</th>)}</tr></thead><tbody>{slice.map(row=><tr key={rowKey(row)}>{columns.map(c=><td key={c.key}>{c.render(row)}</td>)}</tr>)}</tbody></table></div>}<div className="table-pagination"><span>{t('common.page',{page:current,total})}</span><div><Button variant="outline" size="icon" title={t('common.previous')} disabled={current<=1} onClick={()=>setPage(current-1)}><ChevronRight/></Button><Button variant="outline" size="icon" title={t('common.next')} disabled={current>=total} onClick={()=>setPage(current+1)}><ChevronLeft/></Button></div></div></div>;
}
