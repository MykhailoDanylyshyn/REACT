import { useState } from 'react';
import type { Field, FormData, Item } from '../types';
interface Props { fields: Field[]; item: Item | null; busy: boolean; onSave: (data: FormData) => void; onCancel: () => void; }
export default function Editor({fields,item,busy,onSave,onCancel}: Props) {
 const [data,setData] = useState<FormData>(() => Object.fromEntries(fields.map(f => [f.name, item ? (item as unknown as FormData)[f.name] ?? '' : f.type === 'checkbox' ? false : ''])));
 const change = (name:string,value:string|boolean) => setData(prev=>({...prev,[name]:value}));
 return <form className="editor" onSubmit={e=>{e.preventDefault();onSave(data);}}><h2>{item ? 'Редагування' : 'Новий запис'}</h2><div className="fields">
 {fields.map(f=><label key={f.name} className={f.type==='checkbox'?'check':undefined}>{f.label}{f.type==='textarea'? <textarea value={String(data[f.name]??'')} onChange={e=>change(f.name,e.target.value)}/> : f.type==='checkbox'? <input type="checkbox" checked={Boolean(data[f.name])} onChange={e=>change(f.name,e.target.checked)}/> : <input type={f.type||'text'} required={f.required} minLength={f.minLength} value={String(data[f.name]??'')} onChange={e=>change(f.name,e.target.value)}/>}</label>)}
 </div><div className="actions"><button disabled={busy}>Зберегти</button><button type="button" className="secondary" disabled={busy} onClick={onCancel}>Скасувати</button></div></form>;
}
