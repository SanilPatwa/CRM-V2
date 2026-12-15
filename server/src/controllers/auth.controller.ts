import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import {prisma} from "../lib/prisma.js"
import { Prisma } from "../generated/prisma/client.js";
import jwt from "jsonwebtoken";

export const signup = async(req:Request,res:Response)=>{
    const {name,email,password} = req.body;
    if(!name || !email || !password){
        return res.status(400).json({
            message:"All fields are required"
        })
    }

    try{
        const hashedPassword = await bcrypt.hash(password,10);
    const user = await prisma.user.create({
        data:{name:name,email:email,password:hashedPassword}
    })
    return res.status(201).json({message:"The user is created",user:{id:user.id,name:user.name,email:user.email,role:user.role}})
    }catch(error){
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
            return res.status(409).json({
                message:"Duplicate Email"
            })
        }
        console.error(error);
        return res.status(500).json({ message: "Something went wrong" });
    }

}

export const login = async(req:Request,res:Response)=>{
    const {email,password} = req.body;
    if(!email || !password){
        return res.status(400).json({
            message:"Both the fields are required"
        })
    }
    const user = await prisma.user.findUnique({
        where:{email:email}
    })
    if(!user){
        return res.status(401).json({
            message:"Invalid Credentials"
        })
    }
    const isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch){
        return res.status(401).json({
            message:"Invalid Credentials"
        })
    }
    const JWT_SECRET = process.env.JWT_SECRET;
    if(!JWT_SECRET){
        console.error("JWT secret is not set")
        return res.status(500).json({
            message:"Something went wrong!"
        })
        
    }
    const token = jwt.sign({userId:user.id,role:user.role},JWT_SECRET,{expiresIn:"1d"})
    return res.status(200).json({
        message:"Login Successful",
        token,
        user:{
            id:user.id,
            name:user.name,
            email:user.email,
            role:user.role
        }
    })

    

}

export const me = (req:Request,res:Response)=>{
    return res.status(200).json({
        user:res.locals.user
    })
}
