import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';

class Category extends Model {
    declare id: number;
    declare name: string;
    declare description: string;
}

Category.init(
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
        description: {
            type: DataTypes.TEXT,
        },
    },
    {
        sequelize,
        tableName: 'categories',
    }
);

export default Category;
