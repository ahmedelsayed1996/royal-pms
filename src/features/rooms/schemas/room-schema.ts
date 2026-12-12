import { z } from "zod";
export const roomSchema = z.object({number:z.string().trim().min(1,"required").max(20,"tooLong"),floorId:z.string().min(1,"required"),typeId:z.string().min(1,"required"),price:z.number().finite().min(0,"invalidPrice").max(1000000,"invalidPrice"),notes:z.string().max(500,"tooLong")});
export type RoomValues = z.infer<typeof roomSchema>;
