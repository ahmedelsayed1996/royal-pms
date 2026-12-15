import type {Reservation,BookingRoom} from '../types/reservation';
import {loadRooms} from '@/features/rooms/services/room-storage';
import {loadGuests} from '@/features/guests/services/stay-storage';
const KEY='royal-pms-reservations-demo-v1';
export function loadReservations():Reservation[]{try{return JSON.parse(localStorage.getItem(KEY)||'[]') as Reservation[];}catch{return [];}}
export function saveReservations(data:Reservation[]){localStorage.setItem(KEY,JSON.stringify(data));}
export function bookingTotal(r:BookingRoom){return Math.round((Date.parse(r.departure)-Date.parse(r.arrival))/86400000)*r.rate;}
export function conflicts(roomId:string,arrival:string,departure:string,exclude?:string){const room=loadRooms().rooms.find(r=>r.id===roomId);if(!room?.active||room.status==='maintenance')return true;const stays=loadGuests().stays.filter(s=>!s.closed&&s.roomId===roomId);if(room.status==='occupied'&&!stays.length)return true;if(stays.some(s=>!s.departure||arrival<s.departure.slice(0,10)&&departure>s.arrival.slice(0,10)))return true;return loadReservations().some(b=>b.rooms.some(r=>r.id!==exclude&&r.roomId===roomId&&['pending','confirmed'].includes(r.status)&&arrival<r.departure&&departure>r.arrival));}
