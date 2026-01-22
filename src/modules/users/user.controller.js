const { Connection } = require("../../DB/connictionDB.js")
const {Router} = require("express")
const { signup, signin, profile, update, deleted } = require("./user.service.js")
const userRouter = Router()

userRouter.post("/signup" ,signup)


userRouter.post("/signin" , signin)

userRouter.get("/profile/:id" , profile)

userRouter.patch("/update/:id" , update)

 userRouter.delete("/delete/:id" ,deleted)

 module.exports = userRouter