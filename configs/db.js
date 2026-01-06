import mongoose from "mongoose"
import dotenv from "./dotenv.js"

const db = async ()=>{
    try {
        await mongoose.connect(dotenv.MONGODB_URL);
        console.log("DB connected successfully...");
    } catch (error) {
        console.log("Internal Server Error:",error.message);
    }
}

export default db;