import { Request, Response } from 'express';
import { User, Order } from '../models';
import Attendance from '../models/Attendance';
import sequelize from '../config/database';

export const getAllEmployees = async (req: Request, res: Response) => {
    try {
        const employees = await User.findAll({
            attributes: { exclude: ['password', 'pin'] },
            order: [['name', 'ASC']]
        });
        res.json(employees);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching employees', error });
    }
};

export const createEmployee = async (req: Request, res: Response) => {
    try {
        const employee = await User.create(req.body);
        const { password, pin, ...result } = employee.get({ plain: true });
        res.status(201).json(result);
    } catch (error) {
        res.status(500).json({ message: 'Error creating employee', error });
    }
};

export const updateEmployee = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const employee = await User.findByPk(id);
        if (!employee) return res.status(404).json({ message: 'Employee not found' });

        await employee.update(req.body);
        const { password, pin, ...result } = employee.get({ plain: true });
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: 'Error updating employee', error });
    }
};

export const deleteEmployee = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const employee = await User.findByPk(id);
        if (!employee) return res.status(404).json({ message: 'Employee not found' });

        await employee.destroy();
        res.json({ message: 'Employee deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting employee', error });
    }
};

export const clockIn = async (req: Request, res: Response) => {
    try {
        const { userId } = req.body;
        const attendance = await Attendance.create({
            userId,
            clockIn: new Date(),
            status: 'present'
        });
        res.json(attendance);
    } catch (error) {
        res.status(500).json({ message: 'Clock in failed', error });
    }
};

export const clockOut = async (req: Request, res: Response) => {
    try {
        const { userId } = req.body;
        const attendance = await Attendance.findOne({
            where: { userId, clockOut: null },
            order: [['clockIn', 'DESC']]
        });

        if (!attendance) return res.status(404).json({ message: 'Active session not found' });

        const now = new Date();
        const diffMs = now.getTime() - attendance.clockIn.getTime();
        const hours = diffMs / (1000 * 60 * 60);

        await attendance.update({
            clockOut: now,
            totalHours: hours.toFixed(2),
            status: 'present'
        });

        res.json(attendance);
    } catch (error) {
        res.status(500).json({ message: 'Clock out failed', error });
    }
};

export const getEmployeePerformance = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const stats = await Order.findAll({
            attributes: [
                [sequelize.fn('COUNT', sequelize.col('id')), 'transactionCount'],
                [sequelize.fn('SUM', sequelize.col('totalAmount')), 'totalSales']
            ],
            where: { userId: id }
        });
        res.json(stats[0]);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching performance', error });
    }
};
