
import pool from '../db.js'
import express from 'express'

export const createPost = async(req,res)=>{
    try{
        
        const postData  = req.body

        await pool.query('CREATE TABLE IF NOT EXISTS posts (id SERIAL PRIMARY KEY , user_id INT NOT NULL REFERENCES users(id) , post TEXT)')
        await pool.query('INSERT INTO posts (user_id, post)VALUES($1 , $2)',[postData.user_id,postData.post])
       
        const result =  "post Successfully created"
        res.status(200).json(result)



    }catch(err){
        console.error('Something went worng with post ' ,err)
    }

}
