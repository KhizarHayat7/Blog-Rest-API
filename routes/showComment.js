import pool from '../db.js'
import express from 'express'

export const showComment = async(req,res)=>{
    try{
        const post_id = req.params.post_id
        const result = await pool.query('SELECT comment , post_id,user_id FROM comments WHERE post_id = $1',[post_id])
        const responce =  result.rows
        res.status(200).json(responce)
    }catch(err){
        console.error("Something went worng!!",err)
    }
}