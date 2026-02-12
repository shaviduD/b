import { Request, Response } from 'express';
import { Order, OrderItem, Product, Customer, sequelize } from '../models';

export const createOrder = async (req: Request, res: Response) => {
    const transaction = await sequelize.transaction();
    try {
        const {
            totalAmount,
            paymentMethod,
            orderType,
            customerId,
            userId,
            locationId,
            items
        } = req.body;

        const order = await Order.create({
            totalAmount,
            paymentMethod,
            orderType,
            customerId,
            userId,
            locationId,
            status: 'completed'
        }, { transaction });

        for (const item of items) {
            await OrderItem.create({
                orderId: order.id,
                productId: item.productId,
                quantity: item.quantity,
                price: item.price
            }, { transaction });

            // Deduct stock
            const product = await Product.findByPk(item.productId, { transaction });
            if (product) {
                product.stockLevel = parseFloat(product.stockLevel.toString()) - item.quantity;
                await product.save({ transaction });
            }
        }

        // Update customer total spent
        if (customerId) {
            const customer = await Customer.findByPk(customerId, { transaction });
            if (customer) {
                customer.totalSpent = parseFloat(customer.totalSpent.toString()) + totalAmount;
                customer.lastPurchaseDate = new Date();
                await customer.save({ transaction });
            }
        }

        await transaction.commit();
        res.status(201).json(order);
    } catch (error) {
        await transaction.rollback();
        console.error('Order creation error:', error);
        res.status(500).json({ message: 'Error creating order', error });
    }
};

export const getAllOrders = async (req: Request, res: Response) => {
    try {
        const orders = await Order.findAll({
            include: [
                { model: Customer, attributes: ['name'] },
                { model: OrderItem, include: [Product] }
            ],
            order: [['createdAt', 'DESC']]
        });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching orders', error });
    }
};
