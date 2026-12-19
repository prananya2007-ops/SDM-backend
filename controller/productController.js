import student from "../models/student.js";
import product from "../models/product.js";

export const addProduct = async(req,res)=>{
    try {
        const {pname, pprice, pimage} = req.body;
        const newProduct = await product.create({
          pname: pname,
          pprice: pprice,
          pimage: pimage  
        })
        res.json({
            message:"data added",
            success:true
        })
    } catch (error) {
        console.log(error)
        res.json({
            message:"failed to add",
            success:false
        })     
    }
}

export const getProduct=async(req,res)=>{
try {
    const products = await product.find()
    res.json({
        message:"data retrived",
        success:true,
        data:products
    })
} catch (error) {
    console.log(error)
    res.json({
        message:"failed to retrive",
        success:false
    })
}
}

export const getSingleItem=async(req,res)=>{
    try {
        const prodId=req.params.id;
        const prodData=await product.findById(prodId)
        res.json({
            message:"i got data",
            success:true,
            data:prodData
        })   
    } catch (error) {
        console.log(error)
    res.json({
        message:"i didn't got data",
        success:false
    })
    }
}

export const deleteProduct=async(req,res)=>{
    try {
        const prodId=req.params.pid;
        const delProd=await product.findByIdAndDelete(prodId)
         res.json({
            message:"data deleted",
            success:true
         })
    } catch (error) {
        console.log(error)
         res.json({
            message:"data is not deleted",
            success:false
         })
    }
}

export const updateProduct=async(req,res)=>{
    try {
        const prodId=req.params.uid;
        const { pname, pprice, pimage} =req.body;
        const upProd=await product.findByIdAndUpdate(prodId,{pname:pname,pprice:pprice,pimage:pimage},{new:true})
         res.json({
            message:"data updated",
            success:true,
            data:upProd
         })
    } catch (error) {
        console.log(error)
         res.json({
            message:"failed to update data",
            success:false
         })
    }
}

