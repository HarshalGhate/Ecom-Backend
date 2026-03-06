import express from 'express';
import { createProduct,getAllProducts,updateProduct,deleteProduct } from '../controllers/product.controller.js';
const productRouter = express.Router();

// create a new product
productRouter.post('/product', createProduct);
// get all products
productRouter.get('/product', getAllProducts);
// get a product by id and update it
productRouter.put('/product/:id', updateProduct);
// delete a product by id
productRouter.delete('/product/:id', deleteProduct);

export default productRouter;