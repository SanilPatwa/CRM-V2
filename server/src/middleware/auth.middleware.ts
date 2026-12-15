import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
export const requireAuth = (req:Request,res:Response,next:NextFunction)=>{
    const authHeader = req.headers.authorization;
    if(!authHeader || !authHeader.startsWith("Bearer ")){
        return res.status(401).json({
            message:"No token provided"
        })
    }
    const token = authHeader.split(" ")[1];
    if(!token){
        return res.status(401).json({
            message:"No token provided"
        })
    }
    const JWT_SECRET = process.env.JWT_SECRET;
    if(!JWT_SECRET){
        console.log("JWT_SECRET is not set")
        return res.status(500).json({
            message:"something went wrong"
        })
    }
    try{
        const payload = jwt.verify(token,JWT_SECRET);
        res.locals.user = payload;
        next();
    }catch(error){
        return res.status(401).json({
            message:"Invalid or expired token"

        })
    }
}