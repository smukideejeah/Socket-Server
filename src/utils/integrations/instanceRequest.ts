import axios, { AxiosError } from "axios";

export default async function(postVars: {[key: string]: any}, path: string, method: string, params: string[], instanceId: number){
    try{
        // const data = new URLSearchParams();
        // for(const key in postVars){
        //     data.append(key, postVars[key]);
        // }
        const request = await axios.request({
            method,
            url: `http://localhost:${15000+instanceId}/${path}${params.length > 0 ? `/${params.join("/")}` : ""}`,
            data: postVars,
            headers: {
                "Content-Type": "x-www-form-urlencoded"
            }
        });

        return request.data;
    }catch(err){
        throw new Error("Error de conexión: "+(err as AxiosError).message);
    }

}