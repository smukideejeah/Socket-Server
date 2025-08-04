import moment from "moment";
import Instance from "../../types/Instance.type";

export default function (instance: Instance) {
    const thisMoment = moment.tz(instance!.timezone);
    const dateNow = Date.parse(thisMoment.format("YYYY-MM-DD HH:mm:ss"));
    return dateNow;
}