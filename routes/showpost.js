import pool from '../db.js'

export const showsinglePost = async(req,res)=>{
    try{
        const post_id = req.params.id
        const result = await pool.query("SELECT post , user_id FROM posts WHERE user_id = $1",[post_id])
        const responce =  result.rows
        res.status(200).json(responce)
    }catch(err){
        console.error("SomeThing went Worng with it",err)
    }


}