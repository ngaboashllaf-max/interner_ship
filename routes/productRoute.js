const express= require("express");
const router= express.Router();
const productcontroller=require('../controller/productController');
  
router.get('/view_product', productcontroller.getproduct);
router.delete('/:id',productcontroller.deleteproduct);
router.put('/edit/:id', productcontroller.updateproduct)

module.exports=router;
