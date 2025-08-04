import { config } from "dotenv";

config();

export default (env: string) => {
    const mode = process.env.MODE ?? "0";
    const prefix = parseInt(mode) == 0 ? "SB_" : "PROD_";
    return process.env[prefix+env] ?? null;
}