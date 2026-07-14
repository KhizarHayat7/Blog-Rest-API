import { sendResponce } from '../utils/sendResponce.js'
import { createPost } from "../routes/createPost.js";
import { createComment } from "../routes/createComment.js";
import { showsinglePost } from "../routes/showpost.js";
import {showComment} from '../routes/showComment.js'
import { showPost } from "../routes/showAllPosts.js";


export const functionality = async(req,res)=>{

    if(req.url === '/CreatePost' & req.method === 'POST'){

        const result = await createPost(req)
        sendResponce(res,200,"text/html",result)
         return true
    }

    else if ( req.url === '/post' & req.method === 'GET'){

        const result = await showPost()
         sendResponce(res,200,"application/json",result)
          return true
    }

    else if (req.url.startsWith('/post') & req.method === 'GET'){

        const result = await showsinglePost(req)
        sendResponce(res,200,"application/json",result)
         return true
    }

    else if(req.url === '/CreateComment' & req.method === 'POST'){
        
        const result = await createComment(req)
        sendResponce(res,200,"application/json",result)
         return true
    }

    else if (req.url.startsWith('/comment') & req.method === 'GET'){

        const result = await showComment(req)
        sendResponce(res,200,"application/json",result)
         return true
    }
   


     return false;
}