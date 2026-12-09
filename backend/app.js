import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import { uploadsDirectory } from "./middleware/upload.js";
import studentRouter from "./route/studentRouter.js";
import cors from "cors";
import aiRouter from "./route/aiRouter.js"
import cookieParser from "cookie-parser";

const app=express();
app.use(cors({
        origin : process.env.CLIENT_URL , credentials: true // Replace with your frontend URL
  }));
// read json data from request body 
app.use(express.json());
app.use(cookieParser());

app.use("/api/ai",aiRouter);
app.use("/uploads", express.static(uploadsDirectory));

//add security header
app.use(helmet())

app.use("/api/students", studentRouter);



//simple api route
app.get("/api/student",(req,res)=>{
    res.status(200).json({
        "message":"student api"
    });
    
})

app.get("/api/test",(req,res,next)=>{
    next(new Error("demo error"))
})

app.get("/health",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"Backend is running"
    });
});



app.use(errorHandler)


export default app;