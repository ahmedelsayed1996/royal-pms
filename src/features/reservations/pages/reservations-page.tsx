import {withEntries} from '@/features/finance/services/finance-storage';
import type {Entry,Method} from '@/features/finance/services/finance-storage';
import {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {PageHeader} from '@/components/shared/page-header';
import {Sheet,SheetContent,SheetTitle,SheetDescription} from '@/components/ui/sheet';
import {loadRooms} from '@/features/rooms/services/room-storage';
import {loadGuests,persistGuests} from '@/features/guests/services/stay-storage';
import type {Stay} from '@/features/guests/types/stay';
import {bookingTotal,conflicts,loadReservations,saveReservations} from '../services/reservation-storage';
import type {Reservation,BookingRoom} from '../types/reservation';
const today=()=>new Date().toLocaleDateString('sv-SE');
const field='h-10 w-full rounded-lg border border-input bg-background px-3 text-sm';
const blank=():BookingRoom=>({id:crypto.randomUUID(),roomId:'',number:'',arrival:today(),departure:'',rate:0,status:'pending',deposit:0});
export default function ReservationsPage(){
 const {i18n}=useTranslation();const ar=i18n.language.startsWith('ar');const l=(a:string,b:string)=>ar?a:b;
 const [paymentMethod,setPaymentMethod]=useState<Method>('cash');const [data,setData]=useState(loadReservations);const [draft,setDraft]=useState<Reservation|null>(null);const [selected,setSelected]=useState('');const [error,setError]=useState('');const [query,setQuery]=useState('');const [view,setView]=useState('list');const [day,setDay]=useState(today);const [guestIds,setGuestIds]=useState<string[]>([]);const [checkRoom,setCheckRoom]=useState('');
 const rooms=loadRooms().rooms;const guests=loadGuests().guests;const booking=data.find(b=>b.id===selected);const money=(n:number)=>new Intl.NumberFormat(ar?'ar-EG':'en-EG',{style:'currency',currency:'EGP'}).format(n);
 const status=(s:BookingRoom['status'])=>({pending:l('مبدئي','Pending'),confirmed:l('مؤكد','Confirmed'),'checked-in':l('تم الوصول','Checked in'),cancelled:l('ملغي','Cancelled'),'no-show':l('عدم حضور','No show')})[s];
 function commit(next:Reservation[]){try{const old=loadReservations();const entries:Entry[]=[];for(const b of next){const prev=old.find(x=>x.id===b.id);for(const r of b.rooms){const delta=r.deposit-(prev?.rooms.find(x=>x.id===r.id)?.deposit??0);if(delta>0)entries.push({kind:'deposit',amount:delta,note:'Reservation deposit',bookingRoomId:r.id});}for(const r of b.refunds.slice(prev?.refunds.length??0))entries.push({kind:'refund',amount:r.amount,note:'Reservation refund',bookingRoomId:r.roomId});}withEntries(entries,paymentMethod,()=>saveReservations(next));setData(next);setError('');return true;}catch{setError(l('تعذر الحفظ: راجع الشيفت والنقدية','Save failed: check shift and cash'));return false;}}
 function patchRoom(id:string,p:Partial<BookingRoom>){setDraft(d=>d?{...d,rooms:d.rooms.map(r=>r.id===id?{...r,...p}:r)}:d);}
 function save(){if(!draft)return;const d=draft;const previous=loadReservations().find(b=>b.id===d.id);if(previous?.rooms.some(r=>r.deposit>0&&!d.rooms.some(x=>x.id===r.id&&x.deposit===r.deposit))){setError(l('لا يمكن حذف أو تعديل عربون مسجل','Cannot remove or change a recorded deposit'));return;}if(!d.name.trim()||!d.phone.trim()||!d.rooms.length||d.rooms.some(r=>!r.roomId||!r.arrival||!r.departure||r.arrival>=r.departure||r.arrival<today()||!Number.isFinite(r.deposit)||r.deposit<0||r.deposit>bookingTotal(r)||conflicts(r.roomId,r.arrival,r.departure,r.id))||d.rooms.some((r,i)=>d.rooms.some((x,j)=>i!==j&&r.roomId===x.roomId&&r.arrival<x.departure&&r.departure>x.arrival))){setError(l('راجع البيانات والتواريخ والعربون وتعارض الغرف','Check details, dates, deposits and room conflicts'));return;}if(commit([...loadReservations().filter(b=>b.id!==d.id),d])){setDraft(null);setSelected(d.id);}}
 function updateRoom(r:BookingRoom,p:Partial<BookingRoom>,refund=0){if(!booking)return;commit(loadReservations().map(b=>b.id===booking.id?{...b,rooms:b.rooms.map(x=>x.id===r.id?{...x,...p}:x),refunds:refund?[...b.refunds,{amount:refund,at:new Date().toISOString(),roomId:r.id}]:b.refunds}:b));}
 function checkin(r:BookingRoom){const fresh=loadGuests();const room=loadRooms().rooms.find(x=>x.id===r.roomId);const cap=loadRooms().types.find(t=>t.id===room?.typeId)?.capacity??0;if(!booking||!room?.active||room.status!=='available'||r.status!=='confirmed'||today()<r.arrival||today()>=r.departure||!guestIds.length||guestIds.length>cap||guestIds.some(id=>!fresh.guests.some(g=>g.id===id)||fresh.stays.some(s=>!s.closed&&s.guestIds.includes(id)))){setError(l('راجع توفر الغرفة والتاريخ والنزلاء والسعة','Check availability, date, guests and capacity'));return;}const at=new Date();const arrival=new Date(at.getTime()-at.getTimezoneOffset()*60000).toISOString().slice(0,16);const s:Stay={id:crypto.randomUUID(),guestIds,roomId:room.id,roomNumber:room.number,arrival,departure:r.departure+'T12:00',closed:'',rate:r.rate,paid:r.deposit,segments:[{roomNumber:room.number,from:arrival,to:'',rate:r.rate}]};const old=loadReservations();const next=old.map(b=>b.id===booking.id?{...b,rooms:b.rooms.map(x=>x.id===r.id?{...x,status:'checked-in' as const,stayId:s.id}:x)}:b);try{saveReservations(next);try{persistGuests({...fresh,stays:[...fresh.stays,s]},[{id:room.id,from:'available',to:'occupied'}]);}catch(e){saveReservations(old);throw e;}setData(next);setCheckRoom('');setGuestIds([]);setError('');}catch{setError(l('تعذر تسجيل الوصول','Check-in failed'));}}
 const filtered=data.filter(b=>(b.name+' '+b.phone+' '+b.rooms.map(r=>r.number).join(' ')).toLowerCase().includes(query.toLowerCase()));
 return <section className="space-y-5"><PageHeader title={l('إدارة الحجوزات','Reservations')} description={l('الحجوزات المستقبلية والعربون','Future bookings and deposits')} actions={<Button onClick={()=>{setSelected('');setError('');setDraft({id:crypto.randomUUID(),name:'',phone:'',billing:'individual',rooms:[blank()],created:new Date().toISOString(),refunds:[]});}}>{l('حجز جديد','New reservation')}</Button>}/><p className="text-xs text-muted-foreground">{l('نسخة تجريبية — بيانات وهمية فقط','Demo — synthetic data only')}</p><div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{[[l('الحجوزات','Bookings'),data.length],[l('الغرف المؤكدة','Confirmed rooms'),data.flatMap(b=>b.rooms).filter(r=>r.status==='confirmed').length],[l('وصول اليوم','Arrivals today'),data.flatMap(b=>b.rooms).filter(r=>r.arrival===today()&&r.status==='confirmed').length],[l('العربون المسجل','Recorded deposits'),money(data.flatMap(b=>b.rooms).reduce((n,r)=>n+r.deposit,0)-data.flatMap(b=>b.refunds).reduce((n,r)=>n+r.amount,0))]].map(([k,v])=><div key={k} className="rounded-xl border bg-card p-4"><p className="text-sm text-muted-foreground">{k}</p><p className="text-2xl font-semibold">{v}</p></div>)}</div><div className="flex flex-wrap gap-2"><Button variant={view==='list'?'default':'outline'} onClick={()=>setView('list')}>{l('القائمة','List')}</Button><Button variant={view==='calendar'?'default':'outline'} onClick={()=>setView('calendar')}>{l('التقويم','Calendar')}</Button><Input className="max-w-xs" placeholder={l('بحث','Search')} value={query} onChange={e=>setQuery(e.target.value)}/></div>{view==='list'?<div className="overflow-x-auto rounded-xl border bg-card"><table className="w-full text-start text-sm"><thead><tr>{[l('الاسم','Name'),l('الهاتف','Phone'),l('الغرف','Rooms'),l('الإجمالي','Total'),l('التفاصيل','Details')].map(x=><th key={x} className="p-3 text-start">{x}</th>)}</tr></thead><tbody>{filtered.map(b=><tr key={b.id} className="border-t"><td className="p-3">{b.name}</td><td className="p-3">{b.phone}</td><td className="p-3">{b.rooms.map(r=>r.number+' — '+status(r.status)).join('، ')}</td><td className="p-3">{money(b.rooms.filter(r=>!['cancelled','no-show'].includes(r.status)).reduce((n,r)=>n+bookingTotal(r),0))}</td><td className="p-3"><Button variant="outline" onClick={()=>{setSelected(b.id);setError('');}}>{l('عرض','View')}</Button></td></tr>)}</tbody></table>{!filtered.length&&<p className="p-6 text-center text-muted-foreground">{l('لا توجد حجوزات','No reservations')}</p>}</div>:<div className="space-y-5 rounded-xl border bg-card p-4 sm:p-5"><Input type="date" value={day} onChange={e=>setDay(e.target.value)}/><div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-base font-medium"><span className="inline-flex items-center gap-2"><span className="size-3.5 rounded-full bg-success"/>{l('متاحة','Available')}</span><span className="inline-flex items-center gap-2"><span className="size-3.5 rounded-full bg-destructive"/>{l('غير متاحة','Unavailable')}</span></div><div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{rooms.filter(r=>r.active).map(r=>{const b=data.find(b=>b.rooms.some(x=>x.roomId===r.id&&['pending','confirmed'].includes(x.status)&&x.arrival<=day&&day<x.departure));const unavailable=conflicts(r.id,day,new Date(Date.parse(day)+86400000).toISOString().slice(0,10));return <button key={r.id} className={`flex min-h-32 flex-col justify-between rounded-xl border-2 p-5 text-start shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md ${unavailable?'border-destructive/40 bg-destructive/10 text-destructive hover:bg-destructive/15':'border-success/40 bg-success/10 text-success hover:bg-success/15'}`} onClick={()=>{if(b)setSelected(b.id);}} aria-label={`${l('الغرفة','Room')} ${r.number}: ${unavailable?l('غير متاحة','Unavailable'):l('متاحة','Available')}`}><span className="text-sm font-semibold opacity-75">{l('غرفة','Room')}</span><strong className="text-3xl font-bold leading-none tracking-wide">{r.number}</strong><p className="mt-4 w-full border-t border-current/20 pt-3 text-base font-bold leading-6">{b?b.name:unavailable?l('غير متاحة','Unavailable'):l('متاحة','Available')}</p></button>;})}</div></div>}
 <Sheet open={!!draft||!!booking} onOpenChange={v=>{if(!v){setDraft(null);setSelected('');setCheckRoom('');setError('');}}}><SheetContent className="flex w-full flex-col gap-0 sm:max-w-xl"><div className="shrink-0 border-b p-5 pe-12"><SheetTitle>{draft?l('بيانات الحجز','Booking form'):l('تفاصيل الحجز','Booking details')}</SheetTitle><SheetDescription>{l('إدارة الغرف والعربون','Manage rooms and deposits')}</SheetDescription></div><div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5 sm:p-6"><label className="grid gap-2">{l('طريقة العربون أو الاسترداد','Deposit or refund method')}<select className={field} value={paymentMethod} onChange={e=>setPaymentMethod(e.target.value as Method)}><option value="cash">{l('نقدي','Cash')}</option><option value="visa">Visa</option><option value="transfer">{l('تحويل بنكي','Bank transfer')}</option></select></label>{draft ? (
  <div className="space-y-6">
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="grid gap-2 text-sm font-medium">
        <span>{l('اسم صاحب الحجز','Booking contact')}</span>
        <Input value={draft.name} onChange={e=>setDraft({...draft,name:e.target.value})}/>
      </label>
      <label className="grid gap-2 text-sm font-medium">
        <span>{l('الهاتف','Phone')}</span>
        <Input value={draft.phone} onChange={e=>setDraft({...draft,phone:e.target.value})}/>
      </label>
      <label className="grid gap-2 text-sm font-medium sm:col-span-2">
        <span>{l('طريقة الحساب','Billing type')}</span>
        <select className={field} value={draft.billing} onChange={e=>setDraft({...draft,billing:e.target.value==='group'?'group':'individual'})}>
          <option value="individual">{l('حساب منفصل','Individual billing')}</option>
          <option value="group">{l('حساب جماعي','Group billing')}</option>
        </select>
      </label>
    </div>

    <div className="space-y-4">
      {draft.rooms.map((r,index)=>(
        <section key={r.id} className="space-y-4 rounded-xl border bg-muted/20 p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="font-semibold">{l('الغرفة','Room')} {index+1}</h3>
              <p className="text-xs text-muted-foreground">{r.number||l('لم يتم اختيار غرفة','No room selected')}</p>
            </div>
            <Button type="button" size="sm" variant="ghost" onClick={()=>setDraft({...draft,rooms:draft.rooms.filter(x=>x.id!==r.id)})}>
              {l('إزالة','Remove')}
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium">
              <span>{l('الوصول','Arrival')}</span>
              <Input type="date" value={r.arrival} onChange={e=>patchRoom(r.id,{arrival:e.target.value})}/>
            </label>
            <label className="grid gap-2 text-sm font-medium">
              <span>{l('المغادرة','Departure')}</span>
              <Input type="date" value={r.departure} onChange={e=>patchRoom(r.id,{departure:e.target.value})}/>
            </label>
            <label className="grid gap-2 text-sm font-medium sm:col-span-2">
              <span>{l('الغرفة','Room')}</span>
              <select className={field} value={r.roomId} onChange={e=>{const x=rooms.find(x=>x.id===e.target.value);patchRoom(r.id,{roomId:x?.id??'',number:x?.number??'',rate:x?.price??0});}}>
                <option value="">{l('اختر غرفة','Select room')}</option>
                {rooms.filter(x=>x.id===r.roomId||r.departure>r.arrival&&!conflicts(x.id,r.arrival,r.departure,r.id)).map(x=><option key={x.id} value={x.id}>{x.number} — {money(x.price)}</option>)}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-medium">
              <span>{l('العربون','Deposit')}</span>
              <Input type="number" min="0" value={r.deposit} onChange={e=>patchRoom(r.id,{deposit:Number(e.target.value)})}/>
            </label>
            <label className="grid gap-2 text-sm font-medium">
              <span>{l('الحالة','Status')}</span>
              <select className={field} value={r.status} onChange={e=>patchRoom(r.id,{status:e.target.value==='confirmed'?'confirmed':'pending'})}>
                <option value="pending">{status('pending')}</option>
                <option value="confirmed">{status('confirmed')}</option>
              </select>
            </label>
          </div>

          <div className="flex items-center justify-between gap-3 border-t pt-3">
            <span className="text-sm text-muted-foreground">{l('إجمالي الغرفة','Room total')}</span>
            <strong>{money(r.departure>r.arrival?bookingTotal(r):0)}</strong>
          </div>
        </section>
      ))}
      <Button type="button" variant="outline" className="w-full border-dashed" onClick={()=>setDraft({...draft,rooms:[...draft.rooms,blank()]})}>
        {l('إضافة غرفة','Add room')}
      </Button>
    </div>
  </div>
) : booking && <><h2 className="text-xl font-bold">{booking.name}</h2><p>{booking.phone}</p>{booking.rooms.map(r=><div key={r.id} className="space-y-3 rounded-lg border p-3"><strong>{r.number} — {status(r.status)}</strong><p>{r.arrival} — {r.departure}</p><p>{money(bookingTotal(r))} · {l('العربون','Deposit')}: {money(r.deposit)}</p>{['pending','confirmed'].includes(r.status)&&<div className="flex flex-wrap gap-2">{r.status==='pending'&&<Button onClick={()=>{if(conflicts(r.roomId,r.arrival,r.departure,r.id))setError(l('الغرفة غير متاحة','Room unavailable'));else updateRoom(r,{status:'confirmed'});}}>{l('تأكيد','Confirm')}</Button>}{r.status==='confirmed'&&<Button onClick={()=>{setCheckRoom(r.id);setGuestIds([]);}}>{l('تسجيل وصول','Check in')}</Button>}<Button variant="outline" onClick={()=>{if(window.confirm(l('إلغاء الحجز؟','Cancel booking?'))){const refund=r.deposit&&window.confirm(l('هل تم رد العربون فعليًا؟','Was the deposit actually refunded?'))?r.deposit:0;updateRoom(r,{status:'cancelled'},refund);}}}>{l('إلغاء','Cancel')}</Button><Button variant="outline" disabled={today()<r.arrival} onClick={()=>updateRoom(r,{status:'no-show'})}>{l('عدم حضور','No show')}</Button></div>}{checkRoom===r.id&&<><p>{l('اختر النزلاء المسجلين مسبقًا','Select existing guests')}</p>{guests.map(g=><label key={g.id} className="flex gap-2"><input type="checkbox" checked={guestIds.includes(g.id)} onChange={e=>setGuestIds(ids=>e.target.checked?[...ids,g.id]:ids.filter(id=>id!==g.id))}/>{g.name}</label>)}<Button onClick={()=>checkin(r)}>{l('تأكيد الوصول','Confirm arrival')}</Button></>}</div>)}{booking.rooms.every(r=>['pending','confirmed'].includes(r.status))&&<Button variant="outline" onClick={()=>setDraft(structuredClone(booking))}>{l('تعديل الحجز','Edit booking')}</Button>}</>}</div><div className="shrink-0 space-y-2 border-t p-4">{error&&<p role="alert" className="rounded-lg bg-destructive/10 p-3 text-destructive">{error}</p>}{draft&&<Button className="w-full" onClick={save}>{l('حفظ الحجز','Save booking')}</Button>}</div></SheetContent></Sheet></section>;
}
