export type RoomStatus = "available" | "occupied" | "dirty" | "maintenance";
export type RoomType = { id: string; name: string; nameEn: string; capacity: number };
export type Floor = { id: string; name: string; nameEn: string };
export type Room = { id: string; number: string; floorId: string; typeId: string; price: number; status: RoomStatus; active: boolean; notes: string };
export type RoomData = { rooms: Room[]; floors: Floor[]; types: RoomType[] };
