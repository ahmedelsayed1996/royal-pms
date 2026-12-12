import { createDemoData } from "../mocks/rooms";
import type { RoomData } from "../types/room";
const KEY = "royal-pms-rooms-demo-v1";
export function loadRooms(): RoomData {
 try { const raw = localStorage.getItem(KEY); if(raw) { const data = JSON.parse(raw) as RoomData; if(Array.isArray(data.rooms)&&Array.isArray(data.floors)&&Array.isArray(data.types)) return data; } } catch { /* demo fallback */ }
 return createDemoData();
}
export function saveRooms(data: RoomData): boolean { try { localStorage.setItem(KEY,JSON.stringify(data)); return true; } catch { return false; } }
