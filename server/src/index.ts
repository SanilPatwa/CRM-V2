import "dotenv/config";
import {prisma} from "../src/lib/prisma.js"
import express from "express";
import authRoutes from "./routes/auth.routes.js"
import leadRoutes from "./routes/lead.routes.js"
import dashboardRoutes from "./routes/dashboard.routes.js"
import cors from "cors";

const app = express();
app.use(express.json());
const port = 3000;
app.use(cors({origin:"http://localhost:5173"}))
app.use('/api/auth',authRoutes);
app.get('/api/health',(req,res)=>{
    res.json({
        Status:"ok"
    })
})

app.get('/api/books',async(req,res)=>{
    const data = await prisma.book.findMany();
    res.json({data});
})

app.use('/api/leads',leadRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.listen(port,()=>{
    console.log(`App 
        is listening to port ${port}`);
})