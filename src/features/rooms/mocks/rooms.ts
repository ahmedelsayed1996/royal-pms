import type { RoomData, RoomStatus } from "../types/room";
export function createDemoData(): RoomData {
 const floors = Array.from({length:5}, (_,i)=>({id:String(i+1),name:`الدور ${i+1}`,nameEn:`Floor ${i+1}`}));
 const types = [{id:"single",name:"مفردة",nameEn:"Single",capacity:1},{id:"double",name:"مزدوجة",nameEn:"Double",capacity:2},{id:"triple",name:"ثلاثية",nameEn:"Triple",capacity:3}];
 const statuses: RoomStatus[] = ["available","available","occupied","occupied","dirty","available","maintenance","occupied"];
 return {floors,types,rooms:Array.from({length:100},(_,i)=>({id:`demo-${i+1}`,number:String((Math.floor(i/20)+1)*100+i%20+1),floorId:String(Math.floor(i/20)+1),typeId:types[i%3].id,price:[500,750,950][i%3],status:statuses[i%8],active:true,notes:""}))};
}
