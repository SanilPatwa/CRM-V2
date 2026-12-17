import type { Request,Response } from "express";
import {prisma} from "../lib/prisma.js"

export const createLead = async(req:Request,res:Response)=>{
    const {name,location,phone,email,temperature,assignedToId} = req.body;
    if(!name || !location || !phone){
        return res.status(400).json({
            message:"Name, location and phone are required"
        })
    }

    const {userId,role} = res.locals.user;
    const ownerId = role === "ADMIN" && assignedToId? Number(assignedToId):userId;

   try {
  const lead = await prisma.lead.create({
    data: {
      name,
      location,
      phone,
      email,
      temperature,
      assignedToId: ownerId,
    },
  });
  return res.status(201).json({
    lead,
    message:"Lead created"
  })
} catch (error) {
  console.error(error);
  return res.status(500).json({
    message:"Something went wrong"
  })
}
}

export const getLead = async(req:Request, res:Response)=>{
    try{
        const {userId,role} = res.locals.user;
        const leads = role === "ADMIN"
        ? await prisma.lead.findMany()
        : await prisma.lead.findMany({ where: { assignedToId: userId } });
        return res.json({leads});
    }catch(error){
        console.error(error);
        return res.status(500).json({
            message:"Something went wrong"
        })
    }
}

export const updateLead = async(req:Request, res:Response) => {
  try{
    const id = Number(req.params.id);
    const {userId,role} = res.locals.user;
    const lead = await prisma.lead.findUnique({ where: { id } });
    if(!lead){
      return res.status(404).json({
        message:"Lead not found"
      })
    }

    if(role === "REP" && lead.assignedToId !== userId){
      return res.status(403).json({
        message:"Not Allowed"
      })
    }

    const { name, location, phone, email, status, temperature, assignedToId } = req.body;
    const updated = await prisma.lead.update({
      where:{id},
      data:{
        name,location,phone,email,status,temperature,
        assignedToId: role === "ADMIN" && assignedToId ? Number(assignedToId) : undefined,
      }
    })
    return res.status(200).json({ message: "Lead updated", lead: updated });
  }catch(error){
    console.error(error);
    return res.status(500).json({
      message:"Something went wrong"
    })
  }
}

export const deleteLead = async(req:Request,res:Response) => {
 try{
   const id = Number(req.params.id);
    const {role} = res.locals.user;
  
    if(role !== "ADMIN"){
      return res.status(403).json({
        message:"Only admins can delete leads"
      })
    }
    const lead = await prisma.lead.findUnique({where:{id}});
    if(!lead){
      return res.status(404).json({
        message:"Lead does not exist"
      })
    }
    await prisma.lead.delete({where:{id}})
    return res.status(200).json({
      message:"Lead Deleted"
    })
 }catch(error){
  console.log(error);
  return res.status(500).json({
    message:"Something went wrong!"
  })
 }
}