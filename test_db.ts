import { Category, Product, Customer, Order, OrderItem, sequelize } from './src/models';

async function testDB() {
    try {
        await sequelize.authenticate();
        console.log('Database connected.');

        // 1. Create Category
        const category = await Category.create({
            name: 'Test Category',
            description: 'Test Description'
        });
        console.log('Category created:', category.name);

        // 2. Create Product
        const product = await Product.create({
            name: 'Test Product',
            price: 10.50,
            categoryId: category.id,
            sku: 'TEST-SKU-' + Date.now()
        });
        console.log('Product created:', product.name);

        // 3. Create Customer
        const customer = await Customer.create({
            name: 'Test Customer',
            email: 'test' + Date.now() + '@example.com'
        });
        console.log('Customer created:', customer.name);

        // 4. Create Order
        const order = await Order.create({
            totalAmount: 10.50,
            status: 'completed',
            customerId: customer.id,
            orderType: 'retail'
        });
        console.log('Order created:', order.id);

        // 5. Create OrderItem
        const orderItem = await OrderItem.create({
            orderId: order.id,
            productId: product.id,
            quantity: 1,
            price: 10.50
        });
        console.log('OrderItem created:', orderItem.id);

        // 6. Select with include
        const fullOrder = await Order.findByPk(order.id, {
            include: [
                { model: Customer },
                { model: OrderItem, include: [Product] }
            ]
        });

        if (fullOrder) {
            console.log('Order fetch successful with includes.');
            console.log('Customer name:', (fullOrder as any).Customer?.name);
            console.log('Item count:', (fullOrder as any).OrderItems?.length);
            console.log('First item product:', (fullOrder as any).OrderItems?.[0]?.Product?.name);
        } else {
            console.log('Order fetch failed.');
        }

        // Cleanup
        await orderItem.destroy();
        await order.destroy();
        await customer.destroy();
        await product.destroy();
        await category.destroy();
        console.log('Cleanup successful.');

    } catch (error) {
        console.error('Test failed:', error);
    } finally {
        await sequelize.close();
    }
}

testDB();
