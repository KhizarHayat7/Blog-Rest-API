import { createUser } from "../routes/createUser.js";

import {loginUser} from '../routes/loginUser.js'

import express from 'express'

export const userAuth = express.Router()


userAuth.post('/createUser',createUser)



userAuth.post('/login',loginUser)


