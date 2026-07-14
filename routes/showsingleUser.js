import pool from "../db.js"

export const user = async (req)=>{
    try{
        const user_name = req.url.split("/")[2]
        const result = await pool.query("SELECT U.username, u.id, COUNT(P.user_id) AS post FROM users AS U JOIN posts P ON P.user_id = u.id WHERE U.username = $1 GROUP BY username , U.id ",[user_name])
        return result.rows
    }catch(err){
        console.error('Something Went worng!!',err)
    }
}  