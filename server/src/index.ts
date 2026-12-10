import "dotenv/config";
import express from "express";
const app = express();
app.use(express.json());
const port = 3000;

app.get('/api/health',(req,res)=>{
    res.send("this is the home route");
})

app.listen(port,()=>{
    console.log(`App is listening to port ${port}`);
})