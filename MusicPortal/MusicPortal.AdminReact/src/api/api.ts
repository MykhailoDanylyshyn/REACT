import axios from 'axios';
import type { Resource, Item, FormData } from '../types';
// Axios надсилає cookie авторизації разом із запитами.
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api', withCredentials: true });
export const login = async (username: string, password: string) => (await api.post<{username: string; role: string}>('/auth/login', { username, password })).data;
export const logout = async () => { await api.post('/auth/logout'); };
export const getItems = async (resource: Resource) => (await api.get<Item[]>(`/${resource}`)).data;
export const createItem = async (resource: Resource, data: FormData) => { await api.post(`/${resource}`, data); };
export const updateItem = async (resource: Resource, id: number, data: FormData) => { await api.put(`/${resource}/${id}`, { ...data, id }); };
export const deleteItem = async (resource: Resource, id: number) => { await api.delete(`/${resource}/${id}`); };
export const approveUser = async (id: number) => { await api.patch(`/users/${id}/approval`, { isRegistrationConfirmed: true }); };
export function errorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data;
    if (data?.errors) return Object.values(data.errors).flat().join(' ');
    if (data?.message) return data.message;
    if (error.response?.status === 401) return 'Необхідно увійти до порталу.';
    if (error.response?.status === 403) return 'Недостатньо прав адміністратора.';
    return error.response ? `Помилка HTTP ${error.response.status}` : 'Не вдалося підключитися до Web API.';
  }
  return error instanceof Error ? error.message : 'Невідома помилка.';
}
