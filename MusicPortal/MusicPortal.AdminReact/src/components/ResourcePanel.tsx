import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getItems, createItem, updateItem, deleteItem, approveUser, errorMessage } from '../api/api';
import { config } from '../config';
import type { Resource, Item, FormData } from '../types';
import Editor from './Editor';
function cell(item:Item,key:string) {
 const value=(item as unknown as FormData)[key];
 if(key==='isAdmin') return value?'Адміністратор':'Користувач';
 if(key==='isRegistrationConfirmed') return value?'Підтверджено':'Очікує';
 if(key==='registrationDate' && value) return new Date(String(value)).toLocaleDateString('uk-UA');
 return value===null||value===undefined||value===''?'—':String(value);
}
export default function ResourcePanel({resource}: {resource:Resource}) {
 const definition=config[resource];
 const client=useQueryClient();
 const [search,setSearch]=useState('');
 const [editing,setEditing]=useState<Item|null|undefined>(undefined);
 const [message,setMessage]=useState('');
 // useQuery завантажує та кешує список поточного розділу.
 const query=useQuery({queryKey:[resource],queryFn:()=>getItems(resource)});
 const refresh=async()=>{await client.invalidateQueries({queryKey:[resource]});setMessage('Зміни збережено.');};
 // useMutation виконує операції зміни даних та оновлює список.
 const save=useMutation({mutationFn:(data:FormData)=>editing?updateItem(resource,editing.id,{...editing,...data}):createItem(resource,data),onSuccess:async()=>{setEditing(undefined);await refresh();}});
 const remove=useMutation({mutationFn:(id:number)=>deleteItem(resource,id),onSuccess:refresh});
 const approve=useMutation({mutationFn:approveUser,onSuccess:refresh});
 const busy=save.isPending||remove.isPending||approve.isPending;
 const error=save.error||remove.error||approve.error||query.error;
 const items=(query.data||[]).filter(item=>definition.columns.some(([key])=>cell(item,key).toLowerCase().includes(search.trim().toLowerCase())));
 function reset(){setMessage('');save.reset();remove.reset();approve.reset();}
 return <section><div className="section-heading"><div><p className="eyebrow">КЕРУВАННЯ КАТАЛОГОМ</p><h1>{definition.title}</h1></div><button disabled={busy} onClick={()=>{reset();setEditing(null);}}>+ Додати</button></div>
 <div className="toolbar"><input aria-label="Пошук" placeholder="Пошук…" value={search} onChange={e=>setSearch(e.target.value)}/><span>Записів: {items.length}</span></div>
 {error&&<p role="alert" className="error">{errorMessage(error)}</p>}{message&&<p role="status" className="success">{message}</p>}
 {editing!==undefined&&<Editor key={editing?.id??'new'} item={editing} fields={!editing&&definition.createFields?definition.createFields:definition.fields} busy={busy} onSave={data=>{setMessage('');save.mutate(data);}} onCancel={()=>{setEditing(undefined);reset();}}/>}
 {query.isPending?<p>Завантаження…</p>:query.isError?<button className="secondary" onClick={()=>query.refetch()}>Повторити запит</button>:<div className="table-wrap"><table><thead><tr>{definition.columns.map(([key,label])=><th key={key}>{label}</th>)}<th>Дії</th></tr></thead><tbody>{items.map(item=><tr key={item.id}>{definition.columns.map(([key])=><td key={key}>{cell(item,key)}</td>)}<td><div className="actions">{'isRegistrationConfirmed' in item&&!item.isRegistrationConfirmed&&<button disabled={busy} onClick={()=>{reset();approve.mutate(item.id);}}>Підтвердити</button>}<button className="secondary" disabled={busy} onClick={()=>{reset();setEditing(item);}}>Редагувати</button><button className="danger" disabled={busy} onClick={()=>{if(window.confirm('Видалити цей запис?')){reset();setEditing(undefined);remove.mutate(item.id);}}}>Видалити</button></div></td></tr>)}</tbody></table>{items.length===0&&<p className="empty">Записів не знайдено.</p>}</div>}
 </section>;
}
