import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDB from "./config/congfig.js"
import authRoutes from "./routes/auth.js"
import adminRoutes from"./routes/admin.js"

const app=express()
dotenv.config()

app.use(cors())
app.use(express.json())

const port = process.env.PORT
const mongo_url=process.env.MONGO_URI

if(!port && !mongo_url){
    console.log("port or mongo_url are misssing")
}

const connet= async ()=>{
    try{
        app.listen(port)
        console.log("app running on port 5000")
        await connectDB(mongo_url)
        
        

    }catch{
        console.log("error occure while running on port")
    }
}
connet()
app.use("/auth", authRoutes)
app.use("/admin", adminRoutes)