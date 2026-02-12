import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';
import Product from './Product';
import User from './User';

class ProductionOrder extends Model {
    declare id: number;
    declare productId: number;
    declare batchNumber: string;
    declare targetQuantity: number;
    declare actualQuantity: number;
    declare startTime: Date;
    declare endTime: Date;
    declare status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
    declare assignedTo: number;
    declare qualityGrade: string;
}

ProductionOrder.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        productId: {
            type: DataTypes.INTEGER,
            references: {
                model: Product,
                key: 'id',
            },
        },
        batchNumber: {
            type: DataTypes.STRING,
            unique: true,
        },
        targetQuantity: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
        },
        actualQuantity: {
            type: DataTypes.DECIMAL(10, 2),
        },
        startTime: {
            type: DataTypes.DATE,
        },
        endTime: {
            type: DataTypes.DATE,
        },
        status: {
            type: DataTypes.ENUM('pending', 'in_progress', 'completed', 'cancelled'),
            defaultValue: 'pending',
        },
        assignedTo: {
            type: DataTypes.INTEGER,
            references: {
                model: User,
                key: 'id',
            },
        },
        qualityGrade: {
            type: DataTypes.STRING,
        },
    },
    {
        sequelize,
        tableName: 'production_orders',
    }
);


export default ProductionOrder;
