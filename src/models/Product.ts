import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';
import Category from './Category';

class Product extends Model {
    declare id: number;
    declare name: string;
    declare sku: string;
    declare barcode: string;
    declare price: number;
    declare unit: string;
    declare stockLevel: number;
    declare categoryId: number;
    declare imageUrl: string;
}

Product.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        sku: {
            type: DataTypes.STRING,
            unique: true,
        },
        barcode: {
            type: DataTypes.STRING,
            unique: true,
        },
        price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
        },
        unit: {
            type: DataTypes.STRING,
            defaultValue: 'pc',
        },
        stockLevel: {
            type: DataTypes.DECIMAL(10, 2),
            defaultValue: 0,
        },
        minStockLevel: {
            type: DataTypes.DECIMAL(10, 2),
            defaultValue: 0,
        },
        cost: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: true,
        },
        expiryDate: {
            type: DataTypes.DATEONLY,
            allowNull: true,
        },
        categoryId: {
            type: DataTypes.INTEGER,
            references: {
                model: Category,
                key: 'id',
            },
        },
        imageUrl: {
            type: DataTypes.STRING,
        },
    },
    {
        sequelize,
        tableName: 'products',
    }
);


export default Product;
