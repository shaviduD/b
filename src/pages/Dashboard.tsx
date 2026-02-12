import React, { useEffect, useState } from 'react';
import {
    Grid,
    Paper,
    Typography,
    Box,
    Card,
    CardContent,
    Stack,
    IconButton,
    CircularProgress,
    Button,
    Avatar,
} from '@mui/material';
import {
    TrendingUp,
    Users,
    Package,
    Clock,
    ChevronRight,
} from 'lucide-react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const Dashboard = () => {
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState<any[]>([]);
    const [salesOverview, setSalesOverview] = useState<any>(null);
    const [popularItems, setPopularItems] = useState<any>(null);
    const [recentCustomers, setRecentCustomers] = useState<any[]>([]);

    const fetchData = async () => {
        try {
            const [statsRes, salesRes, popularRes, customersRes] = await Promise.all([
                fetch('http://localhost:5000/api/dashboard/stats'),
                fetch('http://localhost:5000/api/dashboard/sales-overview'),
                fetch('http://localhost:5000/api/dashboard/popular-items'),
                fetch('http://localhost:5000/api/customers?limit=5')
            ]);

            const statsData = await statsRes.json();
            const salesData = await salesRes.json();
            const popularData = await popularRes.json();
            const customersData = await customersRes.json();

            setStats(statsData);
            setRecentCustomers(customersData.slice(0, 5));

            setSalesOverview({
                labels: salesData.labels,
                datasets: [{
                    label: 'Sales ($)',
                    data: salesData.data,
                    borderColor: '#7c2d12',
                    backgroundColor: 'rgba(124, 45, 18, 0.1)',
                    fill: true,
                    tension: 0.4,
                }]
            });

            setPopularItems({
                labels: popularData.labels,
                datasets: [{
                    label: 'Units Sold',
                    data: popularData.data,
                    backgroundColor: '#f59e0b',
                    borderRadius: 8,
                }]
            });

            setLoading(false);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            window.location.href = '/database-error';
        }
    };

    useEffect(() => {
        fetchData();
        // Live update interval every 10 seconds
        const interval = setInterval(fetchData, 10000);
        return () => clearInterval(interval);
    }, []);

    const getIcon = (iconName: string) => {
        switch (iconName) {
            case 'TrendingUp': return <TrendingUp color="#10b981" />;
            case 'Users': return <Users color="#3b82f6" />;
            case 'Package': return <Package color="#f59e0b" />;
            case 'Clock': return <Clock color="#ef4444" />;
            default: return <TrendingUp />;
        }
    };

    if (loading && stats.length === 0) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box>
            <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800 }}>
                        Dashboard Overview
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#64748b' }}>
                        Live updates from your bakery's performance.
                    </Typography>
                </Box>
            </Box>

            <Grid container spacing={3} sx={{ mb: 4 }}>
                {stats.map((stat, index) => (
                    <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                        <Card sx={{ height: '100%', transition: 'all 0.3s ease', '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 } }}>
                            <CardContent>
                                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}>
                                    <Box>
                                        <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500, mb: 1 }}>
                                            {stat.title}
                                        </Typography>
                                        <Typography variant="h4" sx={{ fontWeight: 700 }}>
                                            {stat.value}
                                        </Typography>
                                    </Box>
                                    <Box sx={{ p: 1, borderRadius: 2, bgcolor: stat.color }}>
                                        {getIcon(stat.icon)}
                                    </Box>
                                </Stack>
                                <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                    <Typography
                                        variant="caption"
                                        sx={{
                                            color: stat.trend.startsWith('+') ? '#10b981' : '#ef4444',
                                            fontWeight: 600,
                                            bgcolor: stat.trend.startsWith('+') ? '#ecfdf5' : '#fef2f2',
                                            px: 1,
                                            py: 0.25,
                                            borderRadius: 1,
                                        }}
                                    >
                                        {stat.trend}
                                    </Typography>
                                    <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                                        vs last week
                                    </Typography>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 8 }}>
                    <Paper sx={{ p: 3, height: '100%', borderRadius: 4 }}>
                        <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>Sales Overview (Last 7 Days)</Typography>
                            <IconButton size="small"><ChevronRight size={20} /></IconButton>
                        </Box>
                        <Box sx={{ height: 300 }}>
                            {salesOverview && <Line data={salesOverview} options={{
                                maintainAspectRatio: false,
                                plugins: { legend: { display: false } },
                                scales: { y: { beginAtZero: true } }
                            }} />}
                        </Box>
                    </Paper>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <Paper sx={{ p: 3, height: '100%', borderRadius: 4 }}>
                        <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>Top Selling Items</Typography>
                            <IconButton size="small"><ChevronRight size={20} /></IconButton>
                        </Box>
                        <Box sx={{ height: 300 }}>
                            {popularItems && <Bar data={popularItems} options={{
                                maintainAspectRatio: false,
                                indexAxis: 'y',
                                plugins: { legend: { display: false } }
                            }} />}
                        </Box>
                    </Paper>
                </Grid>

                <Grid size={{ xs: 12 }}>
                    <Paper sx={{ p: 3, borderRadius: 4 }}>
                        <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>Recent Customers</Typography>
                            <Button size="small" endIcon={<ChevronRight size={16} />}>View All CRM</Button>
                        </Box>
                        <Grid container spacing={2}>
                            {recentCustomers.map((customer, idx) => (
                                <Grid size={{ xs: 12, sm: 6, md: 2.4 }} key={idx}>
                                    <Paper variant="outlined" sx={{ p: 2, textAlign: 'center', borderRadius: 3 }}>
                                        <Avatar sx={{ mx: 'auto', mb: 1, bgcolor: 'primary.main' }}>{customer.name.charAt(0)}</Avatar>
                                        <Typography variant="body2" fontWeight={700} noWrap>{customer.name}</Typography>
                                        <Typography variant="caption" color="text.secondary">{customer.segmentation?.toUpperCase() || 'NEW'}</Typography>
                                        <Typography variant="body2" sx={{ mt: 1, fontWeight: 800, color: 'primary.main' }}>
                                            ${parseFloat(customer.totalSpent || 0).toFixed(2)}
                                        </Typography>
                                    </Paper>
                                </Grid>
                            ))}
                            {recentCustomers.length === 0 && (
                                <Grid size={{ xs: 12 }}>
                                    <Box sx={{ py: 4, textAlign: 'center', color: 'text.secondary' }}>
                                        <Typography variant="body2">No customer data available yet.</Typography>
                                    </Box>
                                </Grid>
                            )}
                        </Grid>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default Dashboard;
