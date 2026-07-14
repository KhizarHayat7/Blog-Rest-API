import pool from '../db.js' 
import bcrypt from 'bcrypt';

export const createUser = async(req)=>{
    try{
        let body = ''
        for await(const chunk of req){
            body +=chunk
        }

        const userData = JSON.parse(body)

        let password = await bcrypt.hash(userData.password , 10)

        await pool.query('CREATE TABLE IF NOT EXISTS  users (id SERIAL PRIMARY KEY , username TEXT NOT NULL , password VARCHAR(255)NOT NULL)')
        await pool.query('INSERT INTO users (username,password) VALUES($1,$2)',[userData.username , password])
        return

    }catch(err){
        console.error("Something Went worng",err)
    }

}