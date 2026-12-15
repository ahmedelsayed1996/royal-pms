import {loadRooms} from '@/features/rooms/services/room-storage';
import {loadGuests,roomTotal} from '@/features/guests/services/stay-storage';
import {loadReservations} from '@/features/reservations/services/reservation-storage';
import {loadFinance,expected} from '@/features/finance/services/finance-storage';
import {loadTasks} from '@/features/housekeeping/services/housekeeping-storage';
export const localDay=(value:string)=>{const d=new Date(value);return Number.isFinite(d.getTime())?`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`:'';};
export function loadReportData(){return {rooms:loadRooms(),guests:loadGuests(),bookings:loadReservations(),finance:loadFinance(),tasks:loadTasks()};}
export function report(data:ReturnType<typeof loadReportData>,from:string,to:string){
 const inRange=(s:string)=>{const day=localDay(s);return !!day&&day>=from&&day<=to;};
 const rooms=data.rooms.rooms.filter(r=>r.active),stays=data.guests.stays,closed=stays.filter(s=>s.closed&&inRange(s.closed)),movements=data.finance.movements.filter(m=>inRange(m.at));
 const sum=(kind:string)=>movements.filter(m=>m.kind===kind).reduce((n,m)=>n+m.amount,0);
 const roomRevenue=closed.reduce((n,s)=>n+roomTotal(s,s.closed),0);
 const serviceRevenue=stays.flatMap(s=>s.services??[]).filter(s=>inRange(s.at)).reduce((n,s)=>n+s.unitPrice*s.quantity,0);
 const expenses=sum('expense')-sum('expense-reversal');
 const bookings=data.bookings.filter(b=>inRange(b.created)).flatMap(b=>b.rooms);
 const tasks=data.tasks.filter(t=>t.finished&&inRange(t.finished)),completed=tasks.filter(t=>t.status==='completed');
 const shifts=data.finance.shifts.filter(s=>s.closed&&inRange(s.closed));
 const open=data.finance.shifts.find(s=>!s.closed);
 return {rooms,occupied:rooms.filter(r=>r.status==='occupied').length,roomRevenue,serviceRevenue,expenses,net:roomRevenue+serviceRevenue-expenses,collections:sum('payment')+sum('deposit')-sum('refund'),deposits:sum('deposit'),refunds:sum('refund'),movements,bookings,arrivals:stays.filter(s=>inRange(s.arrival)).length,departures:closed.length,active:stays.filter(s=>!s.closed).length,tasks,completed,average:completed.length?completed.reduce((n,t)=>n+Math.max(0,(Date.parse(t.finished!)-Date.parse(t.started))/60000),0)/completed.length:0,shifts,openBalance:open?expected(data.finance,open):null};
}
