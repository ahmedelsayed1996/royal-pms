import {loadRooms,saveRooms} from '@/features/rooms/services/room-storage';
export type Task={id:string;roomId:string;number:string;started:string;inspection?:string;finished?:string;notes:string;status:'cleaning'|'inspection'|'completed'|'cancelled'};
const KEY='royal-pms-housekeeping-v1';
export function loadTasks():Task[]{const raw=localStorage.getItem(KEY);return raw?JSON.parse(raw) as Task[]:[];}
export function transition(roomId:string,action:'start'|'inspect'|'retry'|'complete'|'cancel',notes:string){
 const rooms=loadRooms(),room=rooms.rooms.find(r=>r.id===roomId),tasks=loadTasks(),task=tasks.find(t=>t.roomId===roomId&&(t.status==='cleaning'||t.status==='inspection'));
 if(action!=='cancel'&&(!room?.active||room.status!=='dirty'))throw Error('room');
 const at=new Date().toISOString();let next:Task[];
 if(action==='start'){if(task||!room)throw Error('state');next=[{id:crypto.randomUUID(),roomId,number:room.number,started:at,notes,status:'cleaning'},...tasks];}
 else {if(!task|| (action==='inspect'&&task.status!=='cleaning')||(['retry','complete'].includes(action)&&task.status!=='inspection'))throw Error('state');const status:Task['status']=action==='inspect'?'inspection':action==='retry'?'cleaning':action==='complete'?'completed':'cancelled';next=tasks.map(t=>t.id===task.id?{...t,status,notes,inspection:action==='inspect'?at:action==='retry'?undefined:t.inspection,finished:action==='complete'||action==='cancel'?at:undefined}:t);}
 const old=localStorage.getItem(KEY);localStorage.setItem(KEY,JSON.stringify(next));
 if(action==='complete'&&!saveRooms({...rooms,rooms:rooms.rooms.map(r=>r.id===roomId?{...r,status:'available'}:r)})){if(old===null)localStorage.removeItem(KEY);else localStorage.setItem(KEY,old);throw Error('storage');}
}
