import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import LoginForm from './components/LoginForm';
import ResourcePanel from './components/ResourcePanel';
import { logout, errorMessage } from './api/api';
import { config } from './config';
import type { Resource } from './types';
export default function App(){
 const [username,setUsername]=useState('');
 const [resource,setResource]=useState<Resource>('users');
 const client=useQueryClient();
 const exit=useMutation({mutationFn:logout,onSuccess:()=>{client.clear();setUsername('');setResource('users');}});
 if(!username)return <LoginForm onLogin={setUsername}/>;
 return <><header><div className="brand"><span className="logo">♫</span><div>MusicPortal<small>ADMIN STUDIO</small></div></div><div className="account"><span>{username}</span><button className="secondary" disabled={exit.isPending} onClick={()=>exit.mutate()}>Вийти</button></div></header><div className="layout"><nav>{(Object.keys(config) as Resource[]).map(key=><button key={key} className={resource===key?'active':''} onClick={()=>setResource(key)}>{config[key].title}</button>)}</nav><main className="content">{exit.isError&&<p className="error">{errorMessage(exit.error)} <button onClick={()=>{client.clear();setUsername('');exit.reset();}}>Повернутися до входу</button></p>}<ResourcePanel key={resource} resource={resource}/></main></div></>;
}
