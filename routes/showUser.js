
import pool from '../db.js'
import express from 'express'

export const showUser  = async(req,res)=>{
    try{
        const result = await pool.query("SELECT U.username, u.id, COUNT(P.user_id) AS post FROM users AS U JOIN posts P ON P.user_id = u.id GROUP BY username , U.id ORDER BY post DESC LIMIT(15)")
        const responce = result.rows
        res.status(200).json(responce)
    }catch(err){
        console.error('Something went Worng',err)
    }
}