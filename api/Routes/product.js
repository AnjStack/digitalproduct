import express from 'express'
import { addProduct, deleteProductById, getProducts, getProductsById, updateProductById } from '../Controllers/product.js';

const router = express.Router();
//add product
router.post('/add',addProduct)
//get products
router.get('/all',getProducts)
//get Product By Id
router.get('/:id',getProductsById)
//update product By Id
router.put('/:id',updateProductById)
//delete product by id
router.delete('/:id',deleteProductById)

export default router