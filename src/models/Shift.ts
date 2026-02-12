import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';
import User from './User';

class Shift extends Model {
    declare id: number;
    declare userId: number;
    declare startTime: Date;
    declare endTime: Date;
    declare role: string;
    declare status: 'scheduled' | 'cancelled' | 'completed';
}

Shift.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: User,
                key: 'id',
            },
        },
        startTime: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        endTime: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        role: {
            type: DataTypes.STRING,
        },
        status: {
            type: DataTypes.ENUM('scheduled', 'cancelled', 'completed'),
            defaultValue: 'scheduled',
        },
    },
    {
        sequelize,
        tableName: 'shifts',
    }
);


export default Shift;
