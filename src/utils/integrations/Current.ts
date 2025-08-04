import { Request } from "express";

export const getCurrentAuthData = (req: Request) =>{
    const token = req.headers.authorization?.split(" ")[1];
    if(!token) throw new Error("Authorization NOT found");
    return token;
}