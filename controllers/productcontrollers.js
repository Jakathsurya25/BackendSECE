const product = require('../models/productmodels')

let bulkproducts = async(req,res)=>{
    try {
        await product.insertMany(req.body)
        res.status(201).json({msg:"product saved"})
    } catch (error) {
        res.json({msg:error.message})
    }
}


let createproduct= async (req,res)=>{
try {
  await product.create(req.body)
  res.status(200).json({msg:"product saved"})
} catch (error) {
    res.json({msg:error.message})
}
}

let getproducts = async(req,res)=>{
    try {
        let productsLimit = req.query.maxLimit
        let fetchedproducts = await product.find().limit(productsLimit);
        res.status(200).json(fetchedproducts)
      
    } catch (error) {
        res.json({msg:error.message})
    }
}


let fetchproduct = async (req,res)=>{
try {
   let productid = req.query.pid
  await product.findOne({ _id:productid})

} catch (error) {
    res.json({msg:error.message})
}
}
 

let deleteproduct = async (req,res)=>{
try {
  let proid= req.params.id
 await  product.findByIdAndDelete(proid)
  res.json({msg:"product is deleted sucessfully"})
} catch (error) {
    res.json({msg:error.message})
}
}

let updateproduct = async(req,res)=>{
    try {
        let prodid= req.params.id
        await product.findByIdAndUpdate(prodid.req.body)
        res.json({msg:"product is updated successfully"})
    } catch (error) {
        res.json({msg: error.message})
    }
}

module.exports = {bulkproducts,createproduct,getproducts,fetchproduct,deleteproduct,updateproduct}