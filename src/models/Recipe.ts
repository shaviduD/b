import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';
import Product from './Product';

class Recipe extends Model {
    declare id: number;
    declare productId: number;
    declare instructions: string;
    declare prepTime: number; // in minutes
    declare cookTime: number; // in minutes
    declare yieldAmount: number;
    declare yieldUnit: string;
    declare version: number;
}

Recipe.init(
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
        instructions: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        prepTime: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },
        cookTime: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },
        yieldAmount: {
            type: DataTypes.DECIMAL(10, 2),
        },
        yieldUnit: {
            type: DataTypes.STRING,
        },
        version: {
            type: DataTypes.INTEGER,
            defaultValue: 1,
        },
    },
    {
        sequelize,
        tableName: 'recipes',
    }
);


export default Recipe;
