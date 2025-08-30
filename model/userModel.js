const mongoose=require('mongoose')
const Schema=mongoose.Schema

const blogUser=new Schema({
    name:{
        type:String,
        unique:true
    },
    title:{
        type:String,
    },
    description:{
        type:String

    }

})
const Blog=mongoose.model("Blog",blogUser)
module.exports=Blog