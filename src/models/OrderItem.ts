import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';
import Order from './Order';
import Product from './Product';

class OrderItem extends Model {
    declare id: number;
    declare quantity: number;
    declare price: number;
    declare orderId: number;
    declare productId: number;
}

OrderItem.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        quantity: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
        },
        price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
        },
        orderId: {
            type: DataTypes.INTEGER,
            references: {
                model: Order,
                key: 'id',
            },
        },
        productId: {
            type: DataTypes.INTEGER,
            references: {
                model: Product,
                key: 'id',
            },
        },
    },
    {
        sequelize,
        tableName: 'order_items',
    }
);


export default OrderItem;
