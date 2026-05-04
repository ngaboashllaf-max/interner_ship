const mysql=require('mysql2/promise');
const con=mysql.createPool({
host:"localhost",
user:"root",
password:"",
database:"shop_mgs"
});
module.exports=con;