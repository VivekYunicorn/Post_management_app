import mongoose from "mongoose";

export const connectDB = async()=>{
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/tsbackend");
        console.log("MongoDB Connected");
    }
    catch(err){
        console.log("error : ",err)
    }
}