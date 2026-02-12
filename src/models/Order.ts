import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';
import User from './User';

class Order extends Model {
    declare id: number;
    declare totalAmount: number;
    declare status: 'pending' | 'completed' | 'cancelled';
    declare paymentMethod: string;
    declare orderType: 'retail' | 'wholesale' | 'custom';
    declare depositAmount: number;
    declare approvalStatus: 'none' | 'pending' | 'approved';
    declare userId: number;
    declare customerId: number;
    declare locationId: number;
}

Order.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        totalAmount: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
        },
        status: {
            type: DataTypes.ENUM('pending', 'completed', 'cancelled'),
            defaultValue: 'pending',
        },
        paymentMethod: {
            type: DataTypes.STRING,
        },
        orderType: {
            type: DataTypes.ENUM('retail', 'wholesale', 'custom'),
            defaultValue: 'retail',
        },
        depositAmount: {
            type: DataTypes.DECIMAL(10, 2),
            defaultValue: 0,
        },
        approvalStatus: {
            type: DataTypes.ENUM('none', 'pending', 'approved'),
            defaultValue: 'none',
        },
        userId: {
            type: DataTypes.INTEGER,
            references: {
                model: 'users',
                key: 'id',
            },
        },
        customerId: {
            type: DataTypes.INTEGER,
            references: {
                model: 'customers',
                key: 'id',
            },
            allowNull: true,
        },
        locationId: {
            type: DataTypes.INTEGER,
            references: {
                model: 'locations',
                key: 'id',
            },
            allowNull: true,
        },
    },
    {
        sequelize,
        tableName: 'orders',
    }
);


export default Order;
