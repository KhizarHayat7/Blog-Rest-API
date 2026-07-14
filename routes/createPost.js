
import pool from '../db.js'

export const createPost = async(req)=>{
    try{
        let body = ''
        for await(const chunk of req){
            body +=chunk
        }
        const postData  = JSON.parse(body)

        await pool.query('CREATE TABLE IF NOT EXISTS posts (id SERIAL PRIMARY KEY , user_id INT NOT NULL REFERENCES users(id) , post TEXT)')
        await pool.query('INSERT INTO posts (user_id, post)VALUES($1 , $2)',[postData.user_id,postData.post])
       
        return "post Successfully created"



    }catch(err){
        console.error('Something went worng with post ' ,err)
    }

}
