import express from 'express'
import { createPost } from "../routes/createPost.js";
import { createComment } from "../routes/createComment.js";
import { showsinglePost } from "../routes/showpost.js";
import {showComment} from '../routes/showComment.js'
import { showPost } from "../routes/showAllPosts.js";


export const postInfo = express.Router()

postInfo.get('/post',showPost)

postInfo.post("CreatePost",createPost)

postInfo.get('/post/:id',showsinglePost)


export const commentInfo = express.Router()

commentInfo.post('/CreateComment',createComment)

commentInfo.get('/comment/:post_id',showComment)






   