import axios from "axios";
import env from "../env";

export default {
    get: /*async function(phone: string, sheetId: string, sheetName: string) {

        if(sheetId != "" && sheetName != "" && phone != ""){
            try{
                
                const req = await axios.request({
                    url: process.env.APPLINK,
                    method: "get",
                    params: {
                        function: "getData",
                        data: Base64.encode(JSON.stringify({
                            sheetId,
                            sheetName,
                            phone
                        }), true)
                    },
                    timeout: 1e4,
                    family: 4
                });
                if(req.data.status != 200) throw new AxiosError(req.data.msg, req.data.status);
                return req.data.data;
            }catch(error){
                const err: AxiosError = error as any;
                console.log(err.message);
                return [];
            }
        } else return [];
    }*/ () => {},
    post: async function(sheetId: string, sheetName: string, func: string, data: any){
        try{
            const url = env("APPLINK");
            if (!url) throw new Error("APPLINK is not defined in the environment variables.");
            console.log(func, JSON.stringify({
                sheetId,
                sheetName,
                data
            }))
            const req = await axios.request({
                url,
                method: "POST",
                params: {
                    function: func
                },
                data: JSON.stringify({
                    sheetId,
                    sheetName,
                    data
                }),
                headers: {
                    "Content-Type": "application/json"
                },
                timeout: 1e4,
                family: 4
            });
            return req.data;
        } catch(error){
            const err: any = error as any;
            console.log(err);
            return {
                error: true,
                msg: err.message
            };
        }
    }
}