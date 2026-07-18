import pool from "../db.js"
import express from 'express'

export const user = async (req,res)=>{
    try{
        const user_name = req.params.username
        const result = await pool.query("SELECT U.username, u.id, COUNT(P.user_id) AS post FROM users AS U JOIN posts P ON P.user_id = u.id WHERE U.username = $1 GROUP BY username , U.id ",[user_name])
        const responce = result.rows
        res.status(200).json(responce)
    }catch(err){
        console.error('Something Went worng!!',err)
    }
}  