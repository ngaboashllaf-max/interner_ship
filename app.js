/*const express=require('express');
const mysql=require('mysql2/promise');
const bcrypt=require('bcrypt');
const session=require('express-session');
const middleware =require('./authoMiddleware')
const app=express();
const port=process.env.port,
app.use(express.json());
app.use(session({
    secret:"qwer123@",
    resave:false,
    saveUninitialized:false,
    cookie:{secure:false}
}));
const con=mysql.createPool({
    host:"localhost",
    user:"root",
    password:"",
    database:"shop_mgs"
});
app.post('/add_product',async(req,res)=>{
    try {
        const{p_name,description,price}=req.body;
        const query="INSERT INTO `product`(p_name,description,price) values(?,?,?)";
        await con.execute[p_name``,description,price];
        res.status(201).json({message:" successfully"});
    } catch (error) {
        res.status(401).json({error: error.message})
    }
});

app.get('/view_product',async(req,res)=>{
    try {
        const[rows]= await con.execute('SELECT * FROM product');
        if(rows.length===0){
            return res.status(404).json({message: "not found"});
        }
        return res.status(200).json(rows);
    } catch (error) {
      return res.status(500).json({error: error.message});  
   }
})
app.get('/view_product/:id',async(req,res)=>{
    try {
        const{id}=req.params;
        const[rows]= await con.execute('SELECT *  FROM product WHERE id=?',[id]);
        if(rows.length===0){
            return res.status(404).json({message:"not found"});
        }
        return res.status(200).json(rows[0]);

    } catch (error) {
      return res.status(500).json({error: error.message});  
    }
});

//----------------------------DELETE PRODUCT----------------------------

app.delete('/:id',async(req,res)=>{
try {
    const{id}=req.params;
    const[rows]= await con.execute('DELETE FROM product WHERE id=?',[id]);

    if(rows.affectedRows ===0){
        return res.status(404).json({message:" product not found"})
    }
    res.status(200).json({message:"product  removed"});
} catch (error) {
 return res.status(500).json({error: error.message});   
}
})

//--------------------- UPDATE PRODUCT-------------------

app.put('/edit/:id',async(req,res)=>{
    try {
        const{id}=req.params
        const{p_name,description,price}=req.body;
        const[rows]=await con.execute("UPDATE `product` SET `p_name`=?,`description`=?,`price`=? WHERE id=?",[p_name,description,price,id]);
        if(rows.affectedRows===0){
            return res.status(404).json({message:"product not found"});
        }
        res.status(200).json({message:"product update"});
        
    } catch (error) {
       return res.status(500).json({error: error.message}) 
    }
});

///----------- clients----------------HASHED password

app.post('/signup',async(req,res)=>{
    try {
       const {names,email,password,role}=req.body;
       const [existing_email]=await con.execute('SELECT * FROM `clients` WHERE email=?',[email]);
       if(existing_email.length>0){
        //403 unautirized
        return res.status(403).json({message:"email arlread taken please"})
       }
       const hashedpassword= await bcrypt.hash(password,10);
       const query="INSERT INTO `clients`(`names`,`email`,`password`,`role`)values(?,?,?,?)";
       await con.execute(query,[names,email,hashedpassword,role]);
       res.status(201).json({message:"create account successfully"});
    } catch (error) {
      return res.status(400).json({error: error.message});  
    }
});




//----------------------LOGIN---------------------

app.post('/',async(req,res)=>{
    try {
        const {email,password}=req.body;
        const[exist_email]=await con.execute('select * from  `clients` WHERE email=?',[email]);
        if(exist_email.length===0){
            return res.status(401).json({message:"email incorect email or password"});
        }
        const clients=exist_email[0];
        const isMatchPassword= await bcrypt.compare(password,clients.password);
if(!isMatchPassword){
    return res.status(400).json({message:"incorrect or password"});
}
// SAVE SESSION
req.session.client={
id:clients.id,
names:clients.name,
email:clients.email
}
res.status(200).json({message:"login successfull",client: req.session.client});
    } catch (error) {
       return res.status(500).json({error: error.message}); 
    }
});

//----------------LOG OUT-----------
app.post('/logout',async(req,res)=>{
    req.session.destroy((err)=>{
        if(err){
            return res.status(500).json({message:" logut failed"});
        }
      // -----------clear  cook-------------
      res.clearCookie('connect.sid');
      return res.status(200).json({message:"logout successfull"})
    })
});

app.get('/home',middleware,async(req,res)=>{
    try {
        res.send("welcome to home page");
    } catch (error) {
       return res.status(500).json({error: error.message}); 
    }
});

app.listen(port,()=>{
    console.log(`app is running on port:7000`);
});
*/



const express=require('express');
const app=express();
const productRoute= require('./routes/productRoute');
app.use(express.json());
app.use('/api/product',productRoute );

const port=8000
app.listen(port,()=>{
    console.log(`app is running on port:8000`);
    
});






