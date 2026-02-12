import express, { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { createServer } from 'http';
import { Server } from 'socket.io';
import dotenv from 'dotenv';
import path from 'path';
import sequelize from './config/database';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
    cors: {
        origin: '*',
    },
});

app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

// Routes
import authRoutes from './routes/authRoutes';
import productRoutes from './routes/productRoutes';
import customerRoutes from './routes/customerRoutes';
import employeeRoutes from './routes/employeeRoutes';
import reportRoutes from './routes/reportRoutes';
import productionRoutes from './routes/productionRoutes';
import dashboardRoutes from './routes/dashboardRoutes';
import orderRoutes from './routes/orderRoutes';

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/production', productionRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/orders', orderRoutes);

// Main Root
app.get('/', (req: Request, res: Response) => {
    res.send('Bakery POS API is running');
});

app.get('/api/health', async (req, res) => {
    try {
        await sequelize.authenticate();
        res.json({ status: 'ok', database: 'connected' });
    } catch (error) {
        res.status(503).json({ status: 'error', database: 'disconnected', error });
    }
});

// Serve static files from the React app in production
const clientBuildPath = path.join(__dirname, '../client');
app.use(express.static(clientBuildPath));

// Handle React routing, return all requests to React app (SPA fallback)
app.get('*', (req: Request, res: Response) => {
    res.sendFile(path.join(clientBuildPath, 'index.html'));
});

// Socket.io for real-time updates (Inventory/Production)
io.on('connection', (socket: any) => {
    console.log('Client connected:', socket.id);

    socket.on('disconnect', () => {
        console.log('Client disconnected');
    });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        console.log(`Attempting to connect to database: ${process.env.DB_NAME} on ${process.env.DB_HOST}:${process.env.DB_PORT}...`);
        await sequelize.authenticate();
        console.log('Successfully connected to MySQL database.');

        // Sync models - using force: false for production safety
        await sequelize.sync({ force: false });

        httpServer.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
};

startServer();
