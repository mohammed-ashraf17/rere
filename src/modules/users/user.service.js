const { Connection } = require("../../DB/connictionDB.js")

 
 
 
 const signup =  (req , res , next)=>{
    const {userName , emali , password , gender , DOB } = req.body
    const [fname , lname] = userName.split(" ")
    const query = `select * from users where u_emali=?`

    Connection.execute(query , [emali], (err , result)=>{
        if(err){
            return res.status(404).json({message : `error in query`})
        }
        if(result.length >0){
            return res.status(404).json({message : `emali already exits`})
        }
       const query =`INSERT INTO users(u_fname , u_lname , u_emali , u_password , u_gender , u_DOB) VALUES(? ,? ,?,? ,?, ?)`
       Connection.execute(query , [fname , lname , emali , password , gender , DOB], (err , result)=>{
        if(err){
            return res.status(404).json({message : `error in query`})

        }
        result.affectedRows > 0 ?
         res.status(201).json({message : `done cerate`}):
         res.status(404).json({message : `filde cereated`})


       })
    })  
}   

const signin = (req, res , next)=>{
    const {emali , password} = req.body
    const query = " SELECT * from users where u_emali=? and u_password=?"
    Connection.execute(query , [emali , password] , (err , result)=>{
        if(err)
        {
            return res.status(409).json({message:"error in qurey...." , err})
            
        }
        if(result.length == 0){
            return res.status(409).json({message:"emali NOT exits or invalid password" })
        }
          return res.status(200).json({message : "done " })
    })

}


const profile = (req , res , next)=>{
    const {id} = req.params
    const query = `select 
    u_id 
    , CONCAT(u_fname," " ,u_lname) as userName,
     u_emali , 
     u_gender,
     TIMESTAMPDIFF(YEAR, u_DOB, CURRENT_DATE()) AS age 
      from users where u_id=?`
    Connection.execute(query , [id] , (err , result)=>{
        if(err){
            return res.status(409).json({message:"error in qurey...." , err})
            
        }
        if(result.length == 0){
            return res.status(409).json({message:"emali NOT FOUND" })

        }
        return res.status(200).json({message : "done " , uers:result[0] })

    })
}


const update = (req , res , next)=>{
    const {id} = req.params
    const {gender , DOB}= req.body
    let arr =[]
    if(gender) arr.push(gender)
    if(DOB) arr.push(DOB)

    const query = `update users set ${gender ? "u_gender=?": ""} ${DOB ? ",u_DOB=?": ""}  where u_id=?`
    Connection.execute(query , [...arr , id] , (err , result)=>{
        if(err)
        {
             return res.status(409).json({message:"error in qurey...." , err})
        }
        result.affectedRows > 0 ?
        res.status(201).json({message : "done update"}):
        res.status(404).json({message : " fild to update"})



    })

}

const deleted =  (req , res , next)=>{
    const {id} =req.params
    
    const query = `delete from users where u_id=?`
    Connection.execute(query , [id] , (err , result)=>{
        if(err)
        {
           return res.status(500).json({ message: "Database error", err })
        }
            result.affectedRows > 0 ?
        res.status(200).json({ message: "User deleted successfully" }):
        res.status(404).json({ message: "User not found" })
    })
 }
module.exports = {signup , signin , profile , update ,deleted}