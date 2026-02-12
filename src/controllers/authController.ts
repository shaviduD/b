import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models';
import dotenv from 'dotenv';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ where: { email } });

        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, {
            expiresIn: '24h',
        });

        res.json({
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        res.status(500).json({ message: 'Login failed', error });
    }
};

export const loginWithPin = async (req: Request, res: Response) => {
    try {
        const { pin } = req.body;
        // For PIN login, we usually have a selected user or search all (not recommended for large systems)
        // Here we'll assume the email is also provided or it's a kiosk mode
        const { email } = req.body;
        const user = await User.findOne({ where: { email } });

        if (!user || !(await user.comparePin(pin))) {
            return res.status(401).json({ message: 'Invalid PIN' });
        }

        const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, {
            expiresIn: '24h',
        });

        res.json({
            token,
            user: {
                id: user.id,
                name: user.name,
                role: user.role,
            },
        });
    } catch (error) {
        res.status(500).json({ message: 'PIN Login failed', error });
    }
};

export const register = async (req: Request, res: Response) => {
    try {
        const { name, email, password, role, pin } = req.body;
        const existingUser = await User.findOne({ where: { email } });

        if (existingUser) {
            return res.status(400).json({ message: 'Email already registered' });
        }

        const user = await User.create({ name, email, password, role, pin });
        res.status(201).json({ message: 'User created successfully', userId: user.id });
    } catch (error) {
        res.status(500).json({ message: 'Registration failed', error });
    }
};
