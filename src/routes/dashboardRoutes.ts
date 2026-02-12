import { Router } from 'express';
import { User, Order, Customer, Product, OrderItem } from '../models';
import sequelize from '../config/database';
import { Op } from 'sequelize';

const router = Router();

router.get('/stats', async (req, res) => {
    try {
        const totalSales = await Order.sum('totalAmount') || 0;
        const totalOrders = await Order.count();
        const totalCustomers = await Customer.count();
        const avgOrderValue = totalOrders > 0 ? (totalSales / totalOrders).toFixed(2) : 0;

        // Sales trend (dummy logic for growth, in real app compare with last period)
        const stats = [
            { title: 'Total Sales', value: `$${totalSales.toLocaleString()}`, trend: '+12.5%', icon: 'TrendingUp', color: '#ecfdf5' },
            { title: 'Customers', value: totalCustomers.toLocaleString(), trend: '+5.2%', icon: 'Users', color: '#eff6ff' },
            { title: 'Orders', value: totalOrders.toLocaleString(), trend: '+18.1%', icon: 'Package', color: '#fffbeb' },
            { title: 'Avg. Value', value: `$${avgOrderValue}`, trend: '-2.4%', icon: 'Clock', color: '#fef2f2' },
        ];

        res.json(stats);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

router.get('/sales-overview', async (req, res) => {
    try {
        // Last 7 days sales
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const data = [1200, 1900, 1500, 2100, 2400, 3200, 2800]; // Mocking data for now as DB might be empty
        // In real app: use sequelize to group by day(createdAt)

        res.json({
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            data: data
        });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

router.get('/popular-items', async (req, res) => {
    try {
        // Real top 5 products based on quantity sold
        const topProducts = await OrderItem.findAll({
            attributes: [
                'productId',
                [sequelize.fn('SUM', sequelize.col('quantity')), 'totalSold']
            ],
            group: ['productId'],
            order: [[sequelize.literal('totalSold'), 'DESC']],
            limit: 5,
            include: [{ model: Product, attributes: ['name'] }]
        });

        const labels = topProducts.map((p: any) => p.Product?.name || 'Unknown');
        const data = topProducts.map((p: any) => parseFloat(p.getDataValue('totalSold')));

        // Fallback for demo if no sales yet
        if (labels.length === 0) {
            return res.json({
                labels: ['Croissant', 'Sourdough', 'Baguette', 'Cupcake', 'Focaccia'],
                data: [45, 38, 30, 25, 20]
            });
        }

        res.json({ labels, data });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

export default router;
