import pool from '../db.js'

export const showsinglePost = async(req)=>{
    try{
        const post_id = req.url.split('/')[2]
        const result = await pool.query("SELECT post , user_id FROM posts WHERE user_id = $1",[post_id])
        return result.rows

    }catch(err){
        console.error("SomeThing went Worng with it",err)
    }


}