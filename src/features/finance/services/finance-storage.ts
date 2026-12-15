import {loadGuests,persistGuests,projectedTotal} from '@/features/guests/services/stay-storage';
import {loadReservations} from '@/features/reservations/services/reservation-storage';
export type Method='cash'|'visa'|'transfer';
export type Movement={id:string;at:string;shiftId:string;kind:'payment'|'withdrawal'|'cash-in'|'deposit'|'refund'|'expense'|'expense-reversal';method:Method;amount:number;note:string;stayId?:string;bookingRoomId?:string;serviceChargeId?:string;expenseCategory?:string;reversesId?:string};
export type Shift={id:string;opened:string;opening:number;closed?:string;actual?:number;expected?:number};
export type Finance={shifts:Shift[];movements:Movement[]};
const KEY='royal-pms-finance-demo-v1';
export function loadFinance():Finance {const raw=localStorage.getItem(KEY);return raw?JSON.parse(raw) as Finance:{shifts:[],movements:[]};}
function save(data:Finance){localStorage.setItem(KEY,JSON.stringify(data));}
export const round=(n:number)=>Math.round(n*100)/100;
export function expected(data:Finance,shift:Shift){return round(shift.opening+data.movements.filter(m=>m.shiftId===shift.id&&m.method==='cash').reduce((n,m)=>n+(['withdrawal','refund','expense'].includes(m.kind)?-m.amount:m.amount),0));}
function amountValid(n:number){return Number.isFinite(n)&&n>=0&&round(n)===n;}
export function openShift(opening:number){const d=loadFinance();if(!amountValid(opening)||d.shifts.some(s=>!s.closed))throw Error('invalid');save({...d,shifts:[...d.shifts,{id:crypto.randomUUID(),opened:new Date().toISOString(),opening}]});}
export function closeShift(actual:number){const d=loadFinance();const s=d.shifts.find(s=>!s.closed);if(!s||!amountValid(actual))throw Error('invalid');save({...d,shifts:d.shifts.map(x=>x.id===s.id?{...x,closed:new Date().toISOString(),actual,expected:expected(d,s)}:x)});}
export function record(kind:Movement['kind'],method:Method,amount:number,note:string,stayId?:string){const d=loadFinance();const s=d.shifts.find(s=>!s.closed);if(!s||!amountValid(amount)||amount<=0||!note.trim()||!['cash','visa','transfer'].includes(method))throw Error('invalid');if(kind!=='payment'&&method!=='cash')throw Error('invalid');if(kind==='withdrawal'&&amount>expected(d,s))throw Error('invalid');const g=loadGuests();const stay=g.stays.find(x=>x.id===stayId);if(kind==='payment'&&(!stay||stay.closed||amount>round(projectedTotal(stay,new Date().toISOString())-stay.paid)))throw Error('invalid');const m:Movement={id:crypto.randomUUID(),at:new Date().toISOString(),shiftId:s.id,kind,method,amount,note,stayId};save({...d,movements:[...d.movements,m]});if(kind==='payment'&&stay){try{persistGuests({...g,stays:g.stays.map(x=>x.id===stay.id?{...x,paid:round(x.paid+amount)}:x)});}catch(e){save(d);throw e;}}}
export function snapshot(){const g=loadGuests();const bookings=loadReservations();const d=loadFinance();const deposits=bookings.flatMap(b=>b.rooms).reduce((n,r)=>n+r.deposit,0);const allocated=bookings.flatMap(b=>b.rooms).filter(r=>r.stayId&&g.stays.some(s=>s.id===r.stayId)).reduce((n,r)=>n+r.deposit,0);const bookingRefunds=bookings.flatMap(b=>b.refunds).reduce((n,r)=>n+r.amount,0);const stayRefunds=g.stays.flatMap(s=>s.refunds??[]).reduce((n,r)=>n+r.amount,0);const net=round(g.stays.reduce((n,s)=>n+s.paid,0)+deposits-allocated-bookingRefunds);const tracked=d.movements.reduce((n,m)=>n+(m.kind==='payment'||m.kind==='deposit'?m.amount:m.kind==='refund'?-m.amount:0),0);return {g,bookings,d,net,refunds:bookingRefunds+stayRefunds,unclassified:round(net-tracked)};}

// Single-browser demo transaction: roll back ledger if domain persistence fails.
export type Entry=Pick<Movement,'kind'|'amount'|'note'|'stayId'|'bookingRoomId'|'serviceChargeId'>;
export function withEntries(entries:Entry[],method:Method,apply:()=>void){
 if(!entries.length){apply();return;}
 const d=loadFinance(),shift=d.shifts.find(s=>!s.closed);
 if(!shift||!['cash','visa','transfer'].includes(method)||entries.some(e=>!amountValid(e.amount)||e.amount<=0))throw Error('invalid');
 const movements=entries.map(e=>({...e,id:crypto.randomUUID(),at:new Date().toISOString(),shiftId:shift.id,method}));
 const next={...d,movements:[...d.movements,...movements]};
 if(expected(next,shift)<0)throw Error('cash');
 save(next);try{apply();}catch(e){save(d);throw e;}
}
export function groupPayment(bookingId:string,method:Method,amount:number){
 const g=loadGuests(),b=loadReservations().find(x=>x.id===bookingId&&x.billing==='group');
 if(!b||!amountValid(amount)||amount<=0)throw Error('invalid');
 let left=amount;const entries:Entry[]=[];
 const stays=g.stays.map(s=>{if(s.closed||!b.rooms.some(r=>r.stayId===s.id))return s;const part=round(Math.min(left,Math.max(0,round(projectedTotal(s,new Date().toISOString())-s.paid))));if(!part)return s;left=round(left-part);entries.push({kind:'payment',amount:part,note:'Group payment',stayId:s.id});return {...s,paid:round(s.paid+part)};});
 if(left!==0)throw Error('balance');withEntries(entries,method,()=>persistGuests({...g,stays}));
}

export type CatalogService={id:string;nameAr:string;nameEn:string;price:number;active:boolean};
const CATALOG='royal-pms-service-catalog-v1';
export function loadCatalog():CatalogService[]{const raw=localStorage.getItem(CATALOG);return raw?JSON.parse(raw) as CatalogService[]:[];}
export function saveService(service:CatalogService){if(!service.nameAr.trim()||!service.nameEn.trim()||!amountValid(service.price)||service.price<=0)throw Error('invalid');const old=loadCatalog();localStorage.setItem(CATALOG,JSON.stringify([...old.filter(x=>x.id!==service.id),service]));}
export function addService(stayId:string,serviceId:string,quantity:number,settlement:'room'|'immediate',method:Method){
 const g=loadGuests(),stay=g.stays.find(s=>s.id===stayId),service=loadCatalog().find(s=>s.id===serviceId&&s.active);
 if(!stay||stay.closed||!service||!Number.isSafeInteger(quantity)||quantity<1||quantity>1000||!['room','immediate'].includes(settlement))throw Error('invalid');
 const amount=round(service.price*quantity);if(!amountValid(amount)||amount<=0)throw Error('invalid');
 const charge={id:crypto.randomUUID(),serviceId,nameAr:service.nameAr,nameEn:service.nameEn,unitPrice:service.price,quantity,at:new Date().toISOString(),settlement};
 const next={...g,stays:g.stays.map(s=>s.id===stayId?{...s,services:[...(s.services??[]),charge],paid:round(s.paid+(settlement==='immediate'?amount:0))}:s)};
 withEntries(settlement==='immediate'?[{kind:'payment',amount,note:service.nameEn,stayId,serviceChargeId:charge.id}]:[],method,()=>persistGuests(next));
}

export function addExpense(amount:number,method:Method,note:string,category:string){
 const d=loadFinance(),shift=d.shifts.find(s=>!s.closed);
 if(!shift||!amountValid(amount)||amount<=0||!note.trim()||!category.trim()||!['cash','visa','transfer'].includes(method))throw Error('invalid');
 if(method==='cash'&&amount>expected(d,shift))throw Error('cash');
 const m:Movement={id:crypto.randomUUID(),at:new Date().toISOString(),shiftId:shift.id,kind:'expense',method,amount,note:note.trim(),expenseCategory:category};
 save({...d,movements:[...d.movements,m]});
}
export function reverseExpense(id:string,reason:string){
 const d=loadFinance(),shift=d.shifts.find(s=>!s.closed),original=d.movements.find(m=>m.id===id&&m.kind==='expense');
 if(!shift||!original||!reason.trim()||d.movements.some(m=>m.reversesId===id))throw Error('invalid');
 const m:Movement={...original,id:crypto.randomUUID(),at:new Date().toISOString(),shiftId:shift.id,kind:'expense-reversal',note:reason.trim(),reversesId:id};
 save({...d,movements:[...d.movements,m]});
}
