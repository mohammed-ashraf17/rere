const { Connection } = require("../../DB/connictionDB.js")

const createBlogs = (req , res , next)=>{
    const {userId ,title , description }= req.body
    const query = `select * from users where u_id=?`
    Connection.execute(query , [userId], (err , result)=>{
        if(err)
        {
            return res.status(404).json({message : `error in query`, err})
        }
         if(result.length == 0)
         {
           return res.status(404).json({message : `user not exits`})
         }
         const query =`INSERT INTO blogs (b_title,b_description,user_id) VALUES (?, ?, ?)`
         Connection.execute(query , [title ,description,userId], (err , result)=>{
            if(err)
            {
                return res.status(404).json({message : `error in query`})
            }
             result.affectedRows > 0 ?
         res.status(201).json({message : `done cerate`}):
         res.status(404).json({message : `filde cereated`})
         })
    })
}
module.exports = createBlogs