import mongoose from "mongoose"
import dotenv from "dotenv"
dotenv.config()

export const connectToDB = async ()=> {
    try {
        await mongoose.connect(process.env.MONGO_URI).then(()=> console.log("Connected to data base"))
    } catch (error) {
        console.log("Error to connecting database",error)
    }
}