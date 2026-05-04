const con = require('../config/connect');

exports.getproduct=async(req,res)=>{
    try {
        const[rows]=await con.execute("SELECT * FROM product");
        if(rows.length){
            return res.status(404).json({message:"get successfull"})
        }
        return res.status(200).json(rows);
    } catch (error) {
        return res.status(500).json({error: error.message});
    }
}
exports.getproductId=async(req,res)=>{
    try {
        const {id}=req.params;
        const{p_name,description,price}=await con.execute("SELECT * FROM product WHERE id=?",[id])
        if(rows.length){
            return res.status(404).json({message:"not found"})

        }
        return res.status(200).json(rows[0]);
    } catch (error) {
        return res.status(500).json({error: error.message});
    }
}
exports.deleteproduct=async(req,res)=>{
    try {
        const{id}=req.params;
        const[rows]= await con.execute("delete FROM product WHERE id=?",[id])
        if(rows.affectrows){
            return res.status(404).json({message:"not found"})

        }
        return res.status(200).json({message:"delete successfull"});
    } catch (error) {
        return res.status(500).json({error: error.message});
    }
}
exports.updateproduct=async(req,res)=>{
    try {
        const{id}=req.params
        const{p_name,decription,price}=req.body;
        const[rows]=await con.execute("UPDATE  product `SET`name=?,decription=?,price=?",[p_name,decription,price]);
        return res.status(200).json({message:successfull});
    } catch (error) {
       return res.status({error: error.message}) 
    }
}