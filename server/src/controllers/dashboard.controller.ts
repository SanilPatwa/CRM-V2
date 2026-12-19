import type{ Request, Response } from "express"
import {prisma} from "../lib/prisma.js";



export const getDashboard = async(req:Request,res:Response)=>{
    try{
        const {userId,role} = res.locals.user;
        const where = role === "ADMIN" ? {} : {assignedToId:userId};
        const groups = await prisma.lead.groupBy({
            by: ["status"],
            where,
            _count: { _all: true },
        });
        const counts = { NEW: 0, CONTACTED: 0, CONVERTED: 0, LOST: 0 };
        for (const g of groups) {
            counts[g.status] = g._count._all;
        }
        return res.status(200).json({ counts });
    }catch(error){
        console.error(error);
        return res.status(500).json({
            message:"Something went wrong!"
        })
    }

}