export type Guest={id:string;name:string;nationality:string;documentType:'id'|'passport';document:string;phone:string;address:string};
export type Stay={id:string;guestIds:string[];roomId:string;roomNumber:string;arrival:string;departure:string;closed:string;rate:number;paid:number;refunds?:{id:string;amount:number;at:string;reason:string}[];departureChanges?:{from:string;to:string;at:string}[];segments:{roomNumber:string;from:string;to:string;rate:number}[]};
export type GuestData={guests:Guest[];stays:Stay[]};
