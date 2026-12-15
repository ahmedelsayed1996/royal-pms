export const permissions = ['rooms.view','rooms.manage','guests.manage','reservations.manage','housekeeping.manage','finance.shift','finance.payment','expenses.manage','refund.approve','stay.approve','reports.view','users.manage','settings.manage'] as const;
export type Permission = typeof permissions[number];
export type Role = {id:string; ar:string; en:string; permissions:Permission[]};
export type Staff = {id:string; name:string; email:string; roleId:string; active:boolean};
export type UsersData = {roles:Role[]; users:Staff[]};
const key='royal-pms-users-demo-v1';
const initial:UsersData={roles:[{id:'owner',ar:'المالك',en:'Owner',permissions:[...permissions]},{id:'manager',ar:'المدير',en:'Manager',permissions:permissions.filter(p=>p!=='users.manage'&&p!=='settings.manage')},{id:'reception',ar:'الاستقبال',en:'Reception',permissions:['rooms.view','guests.manage','reservations.manage','housekeeping.manage','finance.shift','finance.payment','expenses.manage']}],users:[{id:'owner',name:'Royal Owner',email:'owner@royal.demo',roleId:'owner',active:true}]};
export function loadUsers():UsersData {const raw=localStorage.getItem(key);return raw?JSON.parse(raw) as UsersData:structuredClone(initial);}
export function saveUsers(data:UsersData){if(!data.users.some(u=>u.active&&u.roleId==='owner'))throw Error('owner');if(data.users.some(u=>!data.roles.some(r=>r.id===u.roleId)))throw Error('role');if(new Set(data.users.map(u=>u.email.trim().toLowerCase())).size!==data.users.length)throw Error('email');localStorage.setItem(key,JSON.stringify(data));}
export function hasPermission(data:UsersData,userId:string,permission:Permission){const user=data.users.find(u=>u.id===userId&&u.active);return !!user&&!!data.roles.find(r=>r.id===user.roleId)?.permissions.includes(permission);}
