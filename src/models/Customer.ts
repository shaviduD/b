import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';

class Customer extends Model {
    declare id: number;
    declare name: string;
    declare email: string;
    declare phone: string;
    declare address: string;
    declare birthday: Date;
    declare dietaryRestrictions: string;
    declare segmentation: 'regular' | 'vip' | 'wholesale' | 'new';
    declare preferences: string;
    declare notes: string;
    declare totalSpent: number;
    declare lastPurchaseDate: Date;
    declare businessTaxId: string;
    declare creditLimit: number;
    declare currentBalance: number;
    declare pricingTier: 'retail' | 'wholesale_l1' | 'wholesale_l2';
}

Customer.init(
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
        email: {
            type: DataTypes.STRING,
            unique: true,
            validate: {
                isEmail: true,
            },
        },
        phone: {
            type: DataTypes.STRING,
        },
        address: {
            type: DataTypes.TEXT,
        },
        birthday: {
            type: DataTypes.DATEONLY,
        },
        dietaryRestrictions: {
            type: DataTypes.TEXT,
        },
        segmentation: {
            type: DataTypes.ENUM('regular', 'vip', 'wholesale', 'new'),
            defaultValue: 'new',
        },
        preferences: {
            type: DataTypes.TEXT,
        },
        notes: {
            type: DataTypes.TEXT,
        },
        totalSpent: {
            type: DataTypes.DECIMAL(10, 2),
            defaultValue: 0,
        },
        lastPurchaseDate: {
            type: DataTypes.DATE,
        },
        businessTaxId: {
            type: DataTypes.STRING,
        },
        creditLimit: {
            type: DataTypes.DECIMAL(10, 2),
            defaultValue: 0,
        },
        currentBalance: {
            type: DataTypes.DECIMAL(10, 2),
            defaultValue: 0,
        },
        pricingTier: {
            type: DataTypes.ENUM('retail', 'wholesale_l1', 'wholesale_l2'),
            defaultValue: 'retail',
        },
    },
    {
        sequelize,
        tableName: 'customers',
    }
);

export default Customer;
