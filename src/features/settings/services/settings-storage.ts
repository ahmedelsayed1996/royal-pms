export type HotelSettings = { nameAr:string; nameEn:string; address:string; phone:string; email:string; checkIn:string; checkOut:string; breakfastStart:string; breakfastEnd:string; vat:number; rcNotes:string };
const KEY='royal-pms-hotel-settings-v1';
export const defaults:HotelSettings={nameAr:'فندق رويال',nameEn:'Royal Hotel',address:'',phone:'',email:'',checkIn:'14:00',checkOut:'12:00',breakfastStart:'07:30',breakfastEnd:'10:30',vat:14,rcNotes:'على النزيل عند خروجه من الفندق ترك مفتاح غرفته عند مكتب الاستقبال لحين عودته.'};
export function validateSettings(s:HotelSettings):boolean {
 return [s.nameAr,s.nameEn].every(v=>typeof v==='string'&&v.trim().length>0&&v.length<=120)&&[s.address,s.phone,s.email,s.rcNotes].every(v=>typeof v==='string'&&v.length<=1000)&&(!s.email||/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email))&&[s.checkIn,s.checkOut,s.breakfastStart,s.breakfastEnd].every(v=>typeof v==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(v))&&s.breakfastStart<s.breakfastEnd&&Number.isFinite(s.vat)&&s.vat>=0&&s.vat<=100;
}
export function loadSettings():HotelSettings {try{const raw=localStorage.getItem(KEY);if(raw){const s={...defaults,...JSON.parse(raw)};if(validateSettings(s))return s;}}catch{/* unavailable */}return {...defaults};}
export function saveSettings(s:HotelSettings){if(!validateSettings(s))throw Error('invalid');localStorage.setItem(KEY,JSON.stringify(s));}
