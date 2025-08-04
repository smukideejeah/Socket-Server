import Instance from "../../types/Instance.type";
import orm from "../orm";
import { addToSchedule } from "./addToSchedule";

export default async function (instance: Instance, chatId: string, time: number, text: string, url = "", filename = "", fromAI = false) {
    const rem = await orm.reminders.findFirst({
        where: {
            instanceId: instance!.id,
            text,
            url,
            filename
        }
    });
    if(!rem){
        const reminder = await orm.reminders.create({
            data: {
                instanceId: instance!.id,
                text,
                url,
                filename
            }
        });
        const sid = await addToSchedule(instance, chatId, Number(reminder.id), time, 5, fromAI);
        return {
            success: true,
            data: sid.toString()
        }
    }else{
        const sid = await addToSchedule(instance, chatId, Number(rem.id), time, 5, fromAI);
        return {
            success: true,
            data: sid.toString()
        }
    }
}