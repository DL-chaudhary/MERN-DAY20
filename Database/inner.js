const mongoose=require('mongoose')

async function connecToDabe(){
   await mongoose.connect(process.env.URI)
    console.log("database connected")
}

module.exports=connecToDabe