import WooCommerceRestApi from "@woocommerce/woocommerce-rest-api";
import { config } from "dotenv";

export default function (code: number){
    config();
    const url = process.env[`WC_URL_${code}`] ?? null;
    const ck = process.env[`WC_CK_${code}`] ?? null;
    const cs = process.env[`WC_CS_${code}`] ?? null;

    if(!url) throw new Error("WooCommerce URL not found");
    if(!ck) throw new Error("WooCommerce Consumer Key not found");
    if(!cs) throw new Error("WooCommerce Consumer Secret not found");

    const auth = new WooCommerceRestApi({
        url,
        consumerKey: ck,
        consumerSecret: cs,
        version: "wc/v3"
    });

    return auth;
}