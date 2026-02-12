import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';
import User from './User';

class Attendance extends Model {
    declare id: number;
    declare userId: number;
    declare clockIn: Date;
    declare clockOut: Date;
    declare breakStart: Date;
    declare breakEnd: Date;
    declare totalHours: number;
    declare status: 'present' | 'absent' | 'late' | 'on_break';
    declare notes: string;
}

Attendance.init(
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
        clockIn: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        clockOut: {
            type: DataTypes.DATE,
        },
        breakStart: {
            type: DataTypes.DATE,
        },
        breakEnd: {
            type: DataTypes.DATE,
        },
        totalHours: {
            type: DataTypes.DECIMAL(5, 2),
            defaultValue: 0,
        },
        status: {
            type: DataTypes.ENUM('present', 'absent', 'late', 'on_break'),
            defaultValue: 'present',
        },
        notes: {
            type: DataTypes.TEXT,
        },
    },
    {
        sequelize,
        tableName: 'attendance',
    }
);


export default Attendance;
