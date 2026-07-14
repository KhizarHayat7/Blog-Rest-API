import pool from '../db.js'

export const showComment = async(req)=>{
    try{
        const post_id = req.url.split('/')[2]
        const result = await pool.query('SELECT comment , post_id,user_id FROM comments WHERE post_id = $1',[post_id])
        return result.rows
    }catch(err){
        console.error("Something went worng!!",err)
    }
}