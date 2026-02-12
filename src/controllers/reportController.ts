import { Request, Response } from 'express';
import { Order, OrderItem, Product, Category, User } from '../models';
import sequelize from '../config/database';
import { Op } from 'sequelize';

export const getSalesSummary = async (req: Request, res: Response) => {
    try {
        const { range } = req.query; // 'day', 'week', 'month'

        const sales = await Order.findAll({
            attributes: [
                [sequelize.fn('DATE', sequelize.col('createdAt')), 'period'],
                [sequelize.fn('SUM', sequelize.col('totalAmount')), 'totalSales'],
                [sequelize.fn('COUNT', sequelize.col('id')), 'orderCount']
            ],
            group: ['period'],
            order: [[sequelize.col('period'), 'DESC']]
        });

        res.json(sales);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching sales summary', error });
    }
};

export const getTopPerformers = async (req: Request, res: Response) => {
    try {
        const topProducts = await OrderItem.findAll({
            attributes: [
                'productId',
                [sequelize.fn('SUM', sequelize.col('quantity')), 'totalQty'],
                [sequelize.literal('SUM(quantity * price)'), 'revenue']
            ],
            include: [{ model: Product, attributes: ['name'] }],
            group: ['productId', 'Product.id', 'Product.name'],
            order: [[sequelize.literal('revenue'), 'DESC']],
            limit: 5
        });

        res.json(topProducts);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching performers', error });
    }
};

export const getFinancialReport = async (req: Request, res: Response) => {
    try {
        // Basic P&L Simulation
        const sales = await Order.sum('totalAmount');
        // Calculate COGS (Cost * Quantity)
        const orderItems = await OrderItem.findAll({
            include: [{ model: Product, attributes: ['cost'] }]
        });

        const cogs = orderItems.reduce((acc, item: any) => {
            return acc + (item.quantity * (item.Product?.cost || 0));
        }, 0);

        const grossProfit = sales - cogs;
        const tax = sales * 0.1; // Simulated 10% tax

        res.json({
            revenue: sales,
            cogs,
            grossProfit,
            tax,
            netProfit: grossProfit - tax
        });
    } catch (error) {
        res.status(500).json({ message: 'Error generating financial report', error });
    }
};

export const getInventoryReport = async (req: Request, res: Response) => {
    try {
        const products = await Product.findAll({
            include: [{ model: Category, attributes: ['name'] }]
        });

        const valuation = products.reduce((acc, p: any) => acc + (p.stockLevel * (p.cost || 0)), 0);
        const lowStock = products.filter((p: any) => p.stockLevel <= p.minStockLevel);
        const expired = products.filter((p: any) => p.expiryDate && new Date(p.expiryDate) < new Date());

        res.json({
            totalValuation: valuation,
            totalItems: products.length,
            lowStockCount: lowStock.length,
            expiredCount: expired.length,
            items: products
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching inventory report', error });
    }
};
