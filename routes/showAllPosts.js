import pool from '../db.js'

export const showPost = async()=>{
    try{
        const result = await pool.query("SELECT * FROM posts")
        return result.rows
    }catch(err){
        console.error('Somthing went worng!!',err)
    }
}