import { createUser } from "../routes/createUser.js";
import { sendResponce } from '../utils/sendResponce.js'
import {loginUser} from '../routes/loginUser.js'
import { user} from "../routes/showsingleUser.js"
import { showUser} from "../routes/showUser.js"

export const  userControl = async(req,res)=>{
      // create The user in DB 
     
         if(req.url === "/createUser" & req.method === "POST"){
     
             //provide username  & passowrd
     
             await createUser(req)
             const result = 'Users successfully created'
             sendResponce(res,201,'text/html',result)
              return true
         }
     
        
         // show all users
         else if (req.url === "/users" & req.method === 'GET'){
     
     
              const result = await showUser()
              sendResponce(res,200,"application/json",result)
               return true
         }
          else if (req.url.startsWith("/user") & req.method === "GET" ){
     
             // provide username after /user url 
     
             const result = await user(req)
             sendResponce(res,200,"application/json",result)
              return true
         }
     
     
     
         else if(req.url === '/login' & req.method === 'POST'){
     
             // provide username & password
             const result = await loginUser(req)
             sendResponce(res,200,'text/html',result)
              return true
     
         }
          return false;
} 
