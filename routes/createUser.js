import pool from '../db.js' 
import bcrypt from 'bcrypt';
import express from 'express'

export const createUser = async(req,res)=>{
    try{
       const userData = req.body
       console.log(userData)

        let password = await bcrypt.hash(userData.password , 10)

        await pool.query('CREATE TABLE IF NOT EXISTS  users (id SERIAL PRIMARY KEY , username TEXT NOT NULL , password VARCHAR(255)NOT NULL)')
        await pool.query('INSERT INTO users (username,password) VALUES($1,$2)',[userData.username , password])
        res.status(201).json({message:"User has successfull created"})

    }catch(err){
        console.error("Something Went worng",err)
    }

}