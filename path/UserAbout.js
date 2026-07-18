import { user} from "../routes/showsingleUser.js"
import { showUser} from "../routes/showUser.js"
import express from 'express'

export const userInfo = express.Router()

userInfo.get("/users",showUser)

userInfo.get('/user/:username',user)