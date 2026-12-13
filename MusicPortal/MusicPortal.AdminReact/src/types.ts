export type Resource = 'users' | 'artists' | 'genres';
export interface User { id: number; username: string; email: string; isAdmin: boolean; isRegistrationConfirmed: boolean; registrationDate: string; }
export interface Artist { id: number; name: string; country: string | null; photoUrl: string | null; biography: string | null; recordCount: number; }
export interface Genre { id: number; name: string; description: string | null; recordCount: number; }
export type Item = User | Artist | Genre;
export type FormData = Record<string, string | boolean | number | null>;
export interface Field { name: string; label: string; type?: string; required?: boolean; minLength?: number; }
