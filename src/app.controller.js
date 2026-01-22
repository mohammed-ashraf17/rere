
   const express = require("express");
const { checkCinnectionDB } = require("./DB/connictionDB.js");
const userRouter = require("./modules/users/user.controller.js");
const blogRouter = require("./modules/bolgs/blog.controller.js");
 
 const app = express();
 const port = 3000;

const bootstrap =()=>{


 app.use(express.json())

 checkCinnectionDB()
 

 app.get("/", (req , res , next)=>{
    res.status(200).json({message : "welcome on my app ....❤️"})
 })

 app.use("/users",userRouter)
 app.use("/blogs",blogRouter)


 app.use("{/*demo}", (req ,  res , next)=>{
    res.status(404).json({message : ` 404 url ${req.originalUrl} NOT FOUND...‼️`})
    
 })

 app.listen(port , ()=>{
    console.log(`the server is runnig on port ${port}....❤️ 📌`);
    
 })
}

module.exports = bootstrap