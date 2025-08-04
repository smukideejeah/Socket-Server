import Instance from "../../types/Instance.type";
import { mqttClient } from "../mqtt";
import orm from "../orm";
import getMsTime from "./getMsTime";

export const addToSchedule = async (instance: Instance, chat_id: string, schedule: number, time: number, type_schedule = 0, fromAI = false) => {
    // console.log("schedule", chat_id, schedule, time, type_schedule);
    const now = getMsTime(instance);
    const s = await orm.scheduledRules.create({
        data: {
            instance_id: instance!.id,
            chat_id,
            schedule,
            time,
            type: 0,
            last_exec: now,
            status: 0,
            type_schedule,
            guid: "",
            is_multi: 0,
            fromAI: fromAI ? 1 : 0
        }
    });

    const msg = {
        status: "add",
        id: s.id.toString()
    };
    mqttClient().publishAsync(instance!.guid+"/schedule", JSON.stringify(msg));

    return s.id;
}