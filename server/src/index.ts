import "dotenv/config";
import {prisma} from "../src/lib/prisma.js"
import express from "express";
import authRoutes from "./routes/auth.routes.js"
const app = express();
app.use(express.json());
const port = 3000;
app.use('/api/auth',authRoutes);
app.get('/api/health',(req,res)=>{
    res.json({
        Status:"OK"
    })
})

app.get('/api/books',async(req,res)=>{
    let data = await prisma.book.findMany();
    res.json({data});
})

app.listen(port,()=>{
    console.log(`App is listening to port ${port}`);
})