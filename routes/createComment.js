import pool from '../db.js'
import express from 'express'

export const createComment = async(req,res)=>{
    try{
        
        const commentBody  = req.body

        await pool.query("CREATE TABLE IF NOT EXISTS comments( id SERIAL PRIMARY KEY , comment TEXT , user_id INT NOT NULL REFERENCES users(id) , post_id INT NOT NULL REFERENCES posts(id))")
        await pool.query("INSERT INTO comments (comment,user_id,post_id) VALUES($1, $2 ,$3)",[commentBody.comment,commentBody.user_id,commentBody.post_id])
        const result = await pool.query('SELECT * FROM comments')
        const responce =  result.rows
        res.status(200).json(responce)
    }catch(err){
        console.error('Something went Worng' , err)
    } 
}   