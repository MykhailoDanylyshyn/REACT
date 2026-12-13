import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { login, errorMessage } from '../api/api';
export default function LoginForm({ onLogin }: { onLogin: (username: string) => void }) {
 const [username,setUsername] = useState('');
 const [password,setPassword] = useState('');
 const mutation = useMutation({ mutationFn: () => login(username,password), onSuccess: data => onLogin(data.username) });
 return <main className="login-page"><form className="login-card" onSubmit={e => { e.preventDefault(); mutation.mutate(); }}>
 <div className="logo">♫</div><h1>MusicPortal</h1><p>Вхід до панелі адміністратора</p>
 <label>Логін<input required autoComplete="username" value={username} onChange={e=>setUsername(e.target.value)}/></label>
 <label>Пароль<input required type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)}/></label>
 {mutation.isError && <p role="alert" className="error">{errorMessage(mutation.error)}</p>}
 <button disabled={mutation.isPending}>{mutation.isPending ? 'Вхід…' : 'Увійти'}</button></form></main>;
}
