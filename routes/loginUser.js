
import pool from '../db.js'
import bcrypt from 'bcrypt'

export const loginUser = async (req)=>{
    try{
        let body = ''
        for await(const chunk of req){
            body +=chunk
        }

        const userData = JSON.parse(body)

        const data = await pool.query('SELECT username , password FROM users WHERE username = $1', [userData.username])
        const users = data.rows[0]
        if(!users){
            return 'User Not found!!'
        }

        const isMatch = await bcrypt.compare(userData.password,users.password)
        if(isMatch){
            return "SUccessfully login"
        }
        
        else{
            return "Worng Password!"
        }



    }catch(err){
        console.error("Something went worng",err)
    }
}
