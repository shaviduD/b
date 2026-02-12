import { Request, Response } from 'express';
import { Product, Category, Recipe, ProductionOrder } from '../models';

export const getAllProductsFull = async (req: Request, res: Response) => {
    try {
        const products = await Product.findAll({
            include: [Category, Recipe]
        });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching products', error });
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
        res.json({ message: 'Product deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting product', error });
    }
};

// Production Controllers
export const createProductionOrder = async (req: Request, res: Response) => {
    try {
        const batchNumber = `BN-${Date.now()}`;
        const order = await ProductionOrder.create({ ...req.body, batchNumber });
        res.status(201).json(order);
    } catch (error) {
        res.status(500).json({ message: 'Error creating production order', error });
    }
};

export const getProductionOrders = async (req: Request, res: Response) => {
    try {
        const orders = await ProductionOrder.findAll({
            include: [Product]
        });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching production orders', error });
    }
};
