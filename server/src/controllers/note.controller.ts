import type{ Request,Response } from "express";
import { prisma } from "../lib/prisma.js";

export const addNote = async(req:Request,res:Response)=>{
    try{
        const leadId = Number(req.params.id);
        const {userId,role} = res.locals.user;
        const content = req.body.content;
        if(!content){
            return res.status(400).json({
                message:"Content is required"
            })
        }
        const lead = await prisma.lead.findUnique({where:{id:leadId}});
        if(!lead){
            return res.status(404).json({
                message:"Lead does not exists"
            })
        }
        if(role ==="REP" && lead.assignedToId !== userId){
            return res.status(403).json({
                message:"Not Allowed"
            })
        }
        const note = await prisma.note.create({
            data:{content,leadId,authorId:userId}
        })
        return res.status(201).json({ message: "Note added", note })
    }catch(error){
        console.error(error);
        return res.status(500).json({
            message:"Something went wrong"
        })
    }
}

export const getNotes = async(req:Request,res:Response)=>{
    try{
        const leadId = Number(req.params.id);
        const {userId,role} = res.locals.user;
        const lead = await prisma.lead.findUnique({where:{id:leadId}});
         if(!lead){
            return res.status(404).json({
                message:"Lead does not exists"
            })
        }
        if(role === "REP" && lead.assignedToId !== userId){
            return res.status(403).json({
                message:"Not Allowed"
            })
        }

        const notes = await prisma.note.findMany({
            where:{leadId},
            orderBy:{createdAt:"desc"}
        })
        return res.status(200).json({
            notes
        })
    }catch(error){
        console.error(error);
        return res.status(500).json({
            message:"Something went wrong!"
        })
    }
}