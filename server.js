import {userAuth} from './path/userControl.js'
import path from "node:path"
import express from 'express'
import {userInfo} from './path/UserAbout.js'
import { postInfo , commentInfo} from './path/functionality.js'


import dotenv from 'dotenv'
dotenv.config()

const PORT = process.env.PORT | 8080;

const app = express()

app.use(express.json())

app.use("/User",userAuth)

app.use('/UserInfo',userInfo)

app.use('/Credit',postInfo)

app.use('/HeelBack',commentInfo)


app.use((req,res)=>{
   res.status(404).json({message : "The route you are looking for not found"})
})


app.listen(PORT,()=>{ console.log(`Server is running on http://localhost:${PORT}`)})