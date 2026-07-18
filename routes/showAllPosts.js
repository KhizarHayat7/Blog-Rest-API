import pool from '../db.js'

export const showPost = async(req,res)=>{
    try{
        const result = await pool.query("SELECT * FROM posts")
        const responce =  result.rows
        res.status(200).json(responce)
    }catch(err){
        console.error('Somthing went worng!!',err)
    }
}