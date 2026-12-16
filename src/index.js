import dotenv from "dotenv"
import mongoose from "mongoose";
import { DB_NAME } from "./constants.js";
import connectDB from "./db/index.js";






connectDB()
.then(()=>{
    app.listen(process.env.PORT||8000,()=>{
        console.log(`Server is running at port:${process.env.PORT}`)
    })
    //app on error ye mereko nhi aata
})
.catch((err)=>{
    console.log("MongoDB connection failed!!!",err)
})