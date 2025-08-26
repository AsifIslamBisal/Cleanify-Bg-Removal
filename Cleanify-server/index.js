import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import connectDb from "./configs/mongodb.js";
import userRouter from './routes/userRouts.js';
import imageRouter from './routes/imageRoutes.js';



const PORT = process.env.PORT || 5000
const app = express()
await connectDb()

app.use(express.json())
app.use(cors())

// api router
app.get('/',(req,res)=> res.send("Cleanify server in running"))
app.use('/api/user',userRouter)
app.use('/api/image',imageRouter)


app.listen(PORT, ()=> console.log("Server Running on port" +PORT ))