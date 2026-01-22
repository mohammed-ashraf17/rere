const mysql = require("mysql2")


  const Connection = mysql.createConnection({
    host :"127.0.0.1",
    database : "users_data",
    user: "root",
    password :"root"
 })
 
 const checkCinnectionDB = ()=>{
 Connection.connect((err)=>{
    if(err){
        console.log(err);
    }
    else
    {
        console.log("DB is connected successfully...❤️");
        
    }

 })
 }


 module.exports = {Connection , checkCinnectionDB}