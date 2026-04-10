import mongoose from "mongoose";
import{ DB_NAME } from "../constant.js";

const connectDB = async () =>{
    try{
        await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`);
        console.log(`\n MongoDB connected !! DB Host : ${connectionInstance.connection.host}`);
    }catch(e){
        console.error("MongoDB connection error: ",e)
        process.exit(1);
    }
}

export default connectDB;