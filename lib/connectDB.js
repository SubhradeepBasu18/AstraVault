import dotenv from "dotenv";

dotenv.config({
    path: ".env.local"
});
import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_URI;

let isConnected = false;

export async function connectDB(){

    if(isConnected){
        console.log("Already connected to DB!");
        return;        
    }

    try {
        const db = await mongoose.connect(MONGO_URI)
        isConnected = db.connections[0].readyState === 1;
        console.log("Connected to DB!");
    } catch (error) {
        console.log("Failed to connect DB");
        throw error;
    }
}
