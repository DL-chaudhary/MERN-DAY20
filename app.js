require('dotenv').config()
const express=require("express")
const connecToDabe = require("./Database/inner")
const Blog=require("./model/userModel")

const app=express()
app.use(express.json())
 connecToDabe()

 
app.get('/home',(req,res)=>{
    res.status(200).json({
        message:"WELCOME TO FIRST PAGE too"
    })
})
app.post('/',async(req,res)=>{
    
const{name,title,description}=req.body
 await Blog.create({
    name:name,
    title:title,
    description:description
})
console.log(req.body)
    res.status(200).json({
        message:"api hitted"
    })
})

app.listen(process.env.PORT,()=>{
    console.log("server is staarted")
})

