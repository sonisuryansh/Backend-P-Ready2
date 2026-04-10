import dotenv from "dotenv";
dotenv.config({path: "./.env"});

import mongoose from "mongoose";
import { DB_NAME } from "./constant.js";
import connectDB from "./db/connect.js";


connectDB();

// import express from "express"; 
// const app = express();

// ;(async ()=>{
//     try{
//         await mongoose.connect(`${process.env.MONGO_URL}/${DB_NAME}`);
//         console.log("Connected to MongoDB");
//         app.on("error", (e)=>{
//             console.error("ERROR: ",e)
//             throw e;
//         });
//         app.listen(process.env.PORT, ()=>{
//             console.log(`Server is listening on port ${process.env.PORT}`);
//         });
        
//     }catch(e){
//         console.error("ERROR: ",e)
//         throw e;
//     }
// })();

