
import pool from '../db.js'

export const showUser  = async()=>{
    try{
        const result = await pool.query("SELECT U.username, u.id, COUNT(P.user_id) AS post FROM users AS U JOIN posts P ON P.user_id = u.id GROUP BY username , U.id ORDER BY post DESC LIMIT(15)")
        return result.rows
    }catch(err){
        console.error('Something went Worng',err)
    }
}