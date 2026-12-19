import express from "express"
import { addProduct, getProduct,getSingleItem,deleteProduct,updateProduct } from "../controller/productController.js"

const router = express.Router()
router.post("/add",addProduct)
router.get("/ret",getProduct)
router.get("/single/:id",getSingleItem)
router.delete("/delete/:pid",deleteProduct)
router.put("/update/:uid",updateProduct)
export default router