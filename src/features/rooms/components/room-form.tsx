import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { roomSchema, type RoomValues } from "../schemas/room-schema";
import type { Room, RoomData } from "../types/room";
export function RoomForm({room,data,onSave,onCancel}:{room?:Room;data:RoomData;onSave:(v:RoomValues)=>void;onCancel:()=>void}) {
 const {t,i18n}=useTranslation("rooms"); const ar=i18n.language.startsWith("ar");
 const {register,handleSubmit,setError,formState:{errors}}=useForm<RoomValues>({resolver:zodResolver(roomSchema),defaultValues:{number:room?.number??"",floorId:room?.floorId??data.floors[0]?.id??"",typeId:room?.typeId??data.types[0]?.id??"",price:room?.price??0,notes:room?.notes??""}});
 const submit=(v:RoomValues)=>{if(data.rooms.some(r=>r.id!==room?.id&&r.number.toLowerCase()===v.number.toLowerCase())){setError("number",{message:"duplicate"});return;} onSave(v);};
 const selectClass="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm";
 return <form noValidate onSubmit={handleSubmit(submit)} className="space-y-5">
 <div className="space-y-2"><Label htmlFor="room-number">{t("number")}</Label><Input id="room-number" {...register("number")} aria-invalid={!!errors.number}/>{errors.number&&<p role="alert" className="text-xs text-destructive">{t(errors.number.message??"required")}</p>}</div>
 <div className="space-y-2"><Label htmlFor="room-floor">{t("floor")}</Label><select id="room-floor" className={selectClass} {...register("floorId")}>{data.floors.map(f=><option key={f.id} value={f.id}>{ar?f.name:f.nameEn}</option>)}</select>{errors.floorId&&<p role="alert" className="text-destructive">{t("required")}</p>}</div>
 <div className="space-y-2"><Label htmlFor="room-type">{t("type")}</Label><select id="room-type" className={selectClass} {...register("typeId")}>{data.types.map(f=><option key={f.id} value={f.id}>{ar?f.name:f.nameEn} ({f.capacity})</option>)}</select>{errors.typeId&&<p role="alert" className="text-destructive">{t("required")}</p>}</div>
 <div className="space-y-2"><Label htmlFor="room-price">{t("price")}</Label><Input id="room-price" type="number" min="0" step="0.01" {...register("price",{valueAsNumber:true})} aria-invalid={!!errors.price}/>{errors.price&&<p role="alert" className="text-xs text-destructive">{t("invalidPrice")}</p>}</div>
 <div className="space-y-2"><Label htmlFor="room-notes">{t("notes")}</Label><textarea id="room-notes" className="min-h-24 w-full rounded-lg border border-input bg-background p-3" {...register("notes")}/>{errors.notes&&<p role="alert" className="text-destructive">{t("tooLong")}</p>}</div>
 <div className="flex gap-2"><Button type="submit" className="flex-1">{t("save")}</Button><Button type="button" variant="outline" onClick={onCancel}>{t("cancel")}</Button></div></form>;
}
