import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import {prisma} from "../lib/prisma.js"
export const signup = async(req:Request,res:Response)=>{
    const {name,email,password} = req.body;
    if(!name || !email || !password){
        return res.status(400).json({
            message:"All fields are required"
        })
    }

    const hashedPassword = await bcrypt.hash(password,10);
    const user = await prisma.user.create({
        data:{name:name,email:email,password:hashedPassword}
    })
    return res.status(201).json({message:"The user is created",user:{id:user.id,name:user.name,email:user.email,role:user.role}})

}

