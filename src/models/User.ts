import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';
import bcrypt from 'bcryptjs';

class User extends Model {
    declare id: number;
    declare name: string;
    declare email: string;
    declare password: string;
    declare role: 'admin' | 'manager' | 'staff';
    declare pin: string;
    declare locationId?: number;
    declare readonly createdAt: Date;
    declare readonly updatedAt: Date;

    public async comparePassword(password: string): Promise<boolean> {
        return bcrypt.compare(password, this.password);
    }

    public async comparePin(pin: string): Promise<boolean> {
        return bcrypt.compare(pin, this.pin);
    }
}

User.init(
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
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true,
            },
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        role: {
            type: DataTypes.ENUM('admin', 'manager', 'staff'),
            defaultValue: 'staff',
        },
        pin: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        phone: {
            type: DataTypes.STRING,
        },
        address: {
            type: DataTypes.TEXT,
        },
        emergencyContact: {
            type: DataTypes.STRING,
        },
        salary: {
            type: DataTypes.DECIMAL(10, 2),
        },
        status: {
            type: DataTypes.ENUM('active', 'inactive', 'on_leave'),
            defaultValue: 'active',
        },
        locationId: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
    },
    {
        sequelize,
        tableName: 'users',
        hooks: {
            beforeSave: async (user: User) => {
                if (user.changed('password')) {
                    user.password = await bcrypt.hash(user.password, 10);
                }
                if (user.changed('pin')) {
                    user.pin = await bcrypt.hash(user.pin, 10);
                }
            },
        },
    }
);

export default User;
