import http from "node:http"
import path from "node:path"

import { userControl} from './path/userControl.js'
import { functionality} from './commentRoutes/functionality.js'
import { router} from './site.js'
import dotenv from 'dotenv'
dotenv.config()




const PORT = process.env.PORT | 8080;


const server = http.createServer(async(req,res)=>{



   await router(req,res)

    

})

server.listen(PORT,()=>{ console.log(`Server is running on http://localhost:${PORT}`)})