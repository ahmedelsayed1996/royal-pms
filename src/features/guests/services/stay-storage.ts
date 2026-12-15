import {loadRooms,saveRooms} from '@/features/rooms/services/room-storage';
import type {GuestData,Stay} from '../types/stay';
const KEY='royal-pms-guests-demo-v1';
export function loadGuests():GuestData {try {const raw=localStorage.getItem(KEY);if(raw)return JSON.parse(raw) as GuestData;}catch{/* demo */}return {guests:[],stays:[]};}
export function persistGuests(data:GuestData, changes:{id:string;from:'available'|'occupied';to:'occupied'|'dirty'}[]=[]){const rooms=loadRooms();if(changes.some(c=>!rooms.rooms.some(r=>r.id===c.id&&r.active&&r.status===c.from)))throw Error('roomConflict');const old=localStorage.getItem(KEY);localStorage.setItem(KEY,JSON.stringify(data));if(changes.length&&!saveRooms({...rooms,rooms:rooms.rooms.map(r=>{const c=changes.find(x=>x.id===r.id);return c?{...r,status:c.to}:r;})})){if(old===null)localStorage.removeItem(KEY);else localStorage.setItem(KEY,old);throw Error('storageError');}}
export function nights(from:string,to:string){return Math.max(1,Math.ceil((Date.parse(to)-Date.parse(from))/86400000));}
export function roomTotal(stay:Stay,to:string){return stay.segments.reduce((sum,s)=>sum+nights(s.from,s.to||to)*s.rate,0);}
export function serviceTotal(stay:Stay){return Math.round((stay.services??[]).reduce((sum,s)=>sum+s.unitPrice*s.quantity,0)*100)/100;}
export function total(stay:Stay,to:string){return Math.round((roomTotal(stay,to)+serviceTotal(stay))*100)/100;}

// Projected charges include the planned departure; actual checkout uses total(stay, actualTime).
export function projectedTotal(stay:Stay,at:string){return total(stay,stay.closed||(stay.departure&&Date.parse(stay.departure)>Date.parse(at)?stay.departure:at));}
