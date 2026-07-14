import pool from '../db.js'

export const createComment = async(req)=>{
    try{
        let body = ''
        for await(const chunk of req){
            body +=chunk
        }
        const commentBody  = JSON.parse(body)

        await pool.query("CREATE TABLE IF NOT EXISTS comments( id SERIAL PRIMARY KEY , comment TEXT , user_id INT NOT NULL REFERENCES users(id) , post_id INT NOT NULL REFERENCES posts(id))")
        await pool.query("INSERT INTO comments (comment,user_id,post_id) VALUES($1, $2 ,$3)",[commentBody.comment,commentBody.user_id,commentBody.post_id])
        const ss = await pool.query('SELECT * FROM comments')
        return ss.rows
    }catch(err){
        console.error('Something went Worng' , err)
    } 
}   