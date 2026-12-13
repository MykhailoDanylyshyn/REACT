import type { Resource, Field } from './types';
interface Definition { title: string; columns: [string, string][]; fields: Field[]; createFields?: Field[]; }
export const config: Record<Resource, Definition> = {
 users: { title: 'Користувачі', columns: [['id','ID'],['username','Логін'],['email','Email'],['isAdmin','Роль'],['isRegistrationConfirmed','Статус'],['registrationDate','Дата реєстрації']], fields: [{name:'username',label:'Логін',required:true},{name:'email',label:'Email',type:'email',required:true},{name:'isAdmin',label:'Адміністратор',type:'checkbox'},{name:'isRegistrationConfirmed',label:'Реєстрацію підтверджено',type:'checkbox'}], createFields: [{name:'username',label:'Логін',required:true},{name:'email',label:'Email',type:'email',required:true},{name:'password',label:'Пароль',type:'password',required:true,minLength:8}] },
 artists: { title:'Виконавці', columns:[['id','ID'],['name','Ім’я'],['country','Країна'],['recordCount','Композицій']], fields:[{name:'name',label:'Ім’я',required:true},{name:'country',label:'Країна'},{name:'photoUrl',label:'URL фото',type:'url'},{name:'biography',label:'Біографія',type:'textarea'}] },
 genres: { title:'Жанри', columns:[['id','ID'],['name','Назва'],['recordCount','Композицій']], fields:[{name:'name',label:'Назва',required:true},{name:'description',label:'Опис',type:'textarea'}] }
};
