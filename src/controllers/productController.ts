import { Request, Response } from 'express';
import { Product, Category } from '../models';

export const getAllProducts = async (req: Request, res: Response) => {
    try {
        const products = await Product.findAll({
            include: [{ model: Category }],
        });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching products', error });
    }
};

export const getProductByBarcode = async (req: Request, res: Response) => {
    try {
        const { barcode } = req.params;
        const product = await Product.findOne({
            where: { barcode },
            include: [{ model: Category }],
        });
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching product', error });
    }
};

export const createProduct = async (req: Request, res: Response) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ message: 'Error creating product', error });
    }
};

export const updateProduct = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        await product.update(req.body);
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Error updating product', error });
    }
};

export const deleteProduct = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        await product.destroy();
        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting product', error });
    }
};

export const updateStock = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { amount } = req.body; // positive to add, negative to subtract
        const product = await Product.findByPk(id);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        product.stockLevel = Number(product.stockLevel) + Number(amount);
        await product.save();

        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Error updating stock', error });
    }
};
