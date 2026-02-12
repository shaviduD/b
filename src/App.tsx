import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/Layout/MainLayout';
import LoadingScreen from './components/Common/LoadingScreen';

// Lazy load pages for better performance
const Dashboard = lazy(() => import('./pages/Dashboard'));
const POS = lazy(() => import('./pages/POS'));
const Inventory = lazy(() => import('./pages/Inventory'));
const Customers = lazy(() => import('./pages/Customers'));
const Employees = lazy(() => import('./pages/Employees'));
const Reports = lazy(() => import('./pages/Reports'));
const Production = lazy(() => import('./pages/Production'));
const Settings = lazy(() => import('./pages/Settings'));
const Login = lazy(() => import('./pages/Login'));
const DatabaseError = lazy(() => import('./pages/DatabaseError'));

function App() {
    const isAuthenticated = true; // Placeholder for auth logic

    React.useEffect(() => {
        const checkHealth = async () => {
            try {
                const response = await fetch('/api/health');
                if (!response.ok) {
                    throw new Error('Database disconnected');
                }
            } catch (err) {
                // console.error('Health check failed:', err.message);

                if (window.location.pathname !== '/database-error') {
                    window.location.href = '/database-error';
                }
            }
        };

        checkHealth();
        const interval = setInterval(checkHealth, 30000); // Check every 30s
        return () => clearInterval(interval);
    }, []);

    return (
        <Suspense fallback={<LoadingScreen />}>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/database-error" element={<DatabaseError />} />

                <Route
                    path="/"
                    element={isAuthenticated ? <MainLayout /> : <Navigate to="/login" />}
                >
                    <Route index element={<Dashboard />} />
                    <Route path="pos" element={<POS />} />
                    <Route path="production" element={<Production />} />
                    <Route path="inventory" element={<Inventory />} />
                    <Route path="customers" element={<Customers />} />
                    <Route path="employees" element={<Employees />} />
                    <Route path="reports" element={<Reports />} />
                    <Route path="settings" element={<Settings />} />
                </Route>
            </Routes>
        </Suspense>
    );
}

export default App;
