export type BookingRoom={id:string;roomId:string;number:string;arrival:string;departure:string;rate:number;status:'pending'|'confirmed'|'checked-in'|'cancelled'|'no-show';stayId?:string;deposit:number};
export type Reservation={id:string;name:string;phone:string;billing:'group'|'individual';rooms:BookingRoom[];created:string;refunds:{amount:number;at:string;roomId:string}[]};
