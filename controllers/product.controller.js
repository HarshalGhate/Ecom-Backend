import Product from '../models/product.model.js';

// create a new product
export const createProduct = async (req, res) => {
    try {
        const { name, price, description } = req.body;
        if(!name || !price) {
            return res.status(400).json({ message: 'Name and price are required' });
        }
        const newProduct = await Product.create({ name, price, description });
        res.status(201).json({ message: 'Product created successfully', product: newProduct });
    }
    catch (error) {
        console.log('Error creating product:', error);
        res.status(500).json({ message: 'Error creating product', error });
    }
};

// get all products
export const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json({ message: 'Products fetched successfully', products });
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching products', error });
    }
};

// get a product by id and update it
export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, price, description } = req.body;
        const updatedProduct = await Product.findByIdAndUpdate(id, { name, price, description }, { new: true });
        if (!updatedProduct) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json({ message: 'Product updated successfully', product: updatedProduct });
    }
    catch (error) {
        res.status(500).json({ message: 'Error updating product', error });
    }
};

// delete a product by id
export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedProduct = await Product.findByIdAndDelete(id);
        if (!deletedProduct) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json({ message: 'Product deleted successfully', product: deletedProduct });
    }
    catch (error) {
        res.status(500).json({ message: 'Error deleting product', error });
    }
};
