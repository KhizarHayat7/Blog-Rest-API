
import pool from '../db.js'
import bcrypt from 'bcrypt'
import express from 'express'


export const loginUser = async (req,res)=>{
    try{
        
        let responce = ''
        const userData = req.body

        const data = await pool.query('SELECT username , password FROM users WHERE username = $1', [userData.username])
        const users = data.rows[0]
        if(!users){
             responce =  'User Not found!!'
             res.status(404).json({message : responce})
        }

        const isMatch = await bcrypt.compare(userData.password,users.password)
        if(isMatch){
            responce =  "SUccessfully login"
             res.status(200).json({message : responce})
        }

        
        else{
            responce =  "Worng Password!"
            res.status(401).json({message : responce})
        }
        


    }catch(err){
        console.error("Something went worng",err)
    }
}
