import User from './User';
import Category from './Category';
import Product from './Product';
import Order from './Order';
import OrderItem from './OrderItem';
import Customer from './Customer';
import Attendance from './Attendance';
import Shift from './Shift';
import Recipe from './Recipe';
import ProductionOrder from './ProductionOrder';
import sequelize from '../config/database';

// Setup many-to-many through Order
// Product - Category
Product.belongsTo(Category, { foreignKey: 'categoryId' });
Category.hasMany(Product, { foreignKey: 'categoryId' });

// Order - User
Order.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(Order, { foreignKey: 'userId' });

// Order - Customer
Order.belongsTo(Customer, { foreignKey: 'customerId' });
Customer.hasMany(Order, { foreignKey: 'customerId' });

// Order - OrderItem
Order.hasMany(OrderItem, { foreignKey: 'orderId' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId' });

// OrderItem - Product
OrderItem.belongsTo(Product, { foreignKey: 'productId' });
Product.hasMany(OrderItem, { foreignKey: 'productId' });

// Attendance - User
Attendance.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(Attendance, { foreignKey: 'userId' });

// Shift - User
Shift.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(Shift, { foreignKey: 'userId' });

// Recipe - Product
Recipe.belongsTo(Product, { foreignKey: 'productId' });
Product.hasOne(Recipe, { foreignKey: 'productId' });

// ProductionOrder - Product
ProductionOrder.belongsTo(Product, { foreignKey: 'productId' });
Product.hasMany(ProductionOrder, { foreignKey: 'productId' });

// ProductionOrder - User (assignedTo)
ProductionOrder.belongsTo(User, { foreignKey: 'assignedTo', as: 'assignee' });
User.hasMany(ProductionOrder, { foreignKey: 'assignedTo' });

export {
    User,
    Category,
    Product,
    Order,
    OrderItem,
    Customer,
    Attendance,
    Shift,
    Recipe,
    ProductionOrder,
    sequelize,
};
