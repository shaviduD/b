import React, { useState } from 'react';
import {
    Box,
    Typography,
    Paper,
    Grid,
    Stack,
    Tabs,
    Tab,
    Card,
    CardContent,
    Button,
    Divider,
} from '@mui/material';
import { DataGrid, GridColDef, GridValueFormatter, GridRenderCellParams } from '@mui/x-data-grid';
import {
    LineChart,
    BarChart,
    PieChart,
    Calendar,
    DollarSign,
    Package,
    TrendingUp,
    Download,
    Filter,
    AlertCircle
} from 'lucide-react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import { Line, Bar, Pie } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const Reports = () => {
    const [tab, setTab] = useState(0);

    const salesData = {
        labels: ['Feb 1', 'Feb 2', 'Feb 3', 'Feb 4', 'Feb 5', 'Feb 6', 'Feb 7'],
        datasets: [
            {
                label: 'Revenue',
                data: [1200, 1900, 1500, 2100, 2400, 3200, 2800],
                borderColor: '#7c2d12',
                backgroundColor: 'rgba(124, 45, 18, 0.1)',
                fill: true,
                tension: 0.4,
            },
        ],
    };

    const categoryData = {
        labels: ['Bread', 'Pastries', 'Cakes', 'Beverages', 'Other'],
        datasets: [
            {
                data: [40, 30, 15, 10, 5],
                backgroundColor: [
                    '#7c2d12',
                    '#d97706',
                    '#f59e0b',
                    '#fbbf24',
                    '#fef3c7',
                ],
            },
        ],
    };

    const inventoryColumns: GridColDef[] = [
        { field: 'name', headerName: 'Product', flex: 1 },
        { field: 'stock', headerName: 'Current Stock', width: 120 },
        { field: 'value', headerName: 'Valuation', width: 120, valueFormatter: ({ value }: { value: number }) => `$${value.toFixed(2)}` },
        {
            field: 'status', headerName: 'Status', width: 130, renderCell: (params: GridRenderCellParams) => (
                <Box sx={{ color: params.value === 'Low Stock' ? '#ef4444' : '#10b981', fontWeight: 600 }}>
                    {params.value}
                </Box>
            )
        },
    ];

    const inventoryRows = [
        { id: 1, name: 'Sourdough Bread', stock: 12, value: 60.00, status: 'Low Stock' },
        { id: 2, name: 'Butter Croissant', stock: 45, value: 112.50, status: 'Healthy' },
        { id: 3, name: 'Chocolate Muffin', stock: 8, value: 24.00, status: 'Low Stock' },
        { id: 4, name: 'Baguette', stock: 30, value: 75.00, status: 'Healthy' },
    ];

    return (
        <Box>
            <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e293b' }}>
                        Business Intelligence & Reports
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#64748b' }}>
                        Detailed insights into your bakery's sales, financial health, and inventory.
                    </Typography>
                </Box>
                <Stack direction="row" spacing={2}>
                    <Button variant="outlined" startIcon={<Filter size={18} />}>Filter</Button>
                    <Button variant="contained" startIcon={<Download size={18} />} sx={{ px: 3 }}>Export Report</Button>
                </Stack>
            </Box>

            <Tabs value={tab} onChange={(_: React.SyntheticEvent, v: number) => setTab(v)} sx={{ mb: 3 }}>
                <Tab icon={<TrendingUp size={18} />} label="Sales Analysis" iconPosition="start" />
                <Tab icon={<DollarSign size={18} />} label="Financial Statements" iconPosition="start" />
                <Tab icon={<Package size={18} />} label="Inventory Insights" iconPosition="start" />
            </Tabs>

            {tab === 0 && (
                <Grid container spacing={3}>
                    <Grid size={{ xs: 12, md: 8 }}>
                        <Paper sx={{ p: 3 }}>
                            <Typography variant="h6" fontWeight={700} gutterBottom>Revenue Trends (Daily)</Typography>
                            <Box sx={{ height: 350 }}>
                                <Line data={salesData} options={{ maintainAspectRatio: false }} />
                            </Box>
                        </Paper>
                    </Grid>
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Paper sx={{ p: 3 }}>
                            <Typography variant="h6" fontWeight={700} gutterBottom>Sales by Category</Typography>
                            <Box sx={{ height: 350, display: 'flex', justifyContent: 'center' }}>
                                <Pie data={categoryData} />
                            </Box>
                        </Paper>
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                        <Paper sx={{ p: 3 }}>
                            <Typography variant="h6" fontWeight={700} gutterBottom>Top Performing Products</Typography>
                            <Grid container spacing={2}>
                                {['Baguette', 'Croissant', 'Muffin'].map((item, idx) => (
                                    <Grid size={{ xs: 12, md: 4 }} key={idx}>
                                        <Card variant="outlined">
                                            <CardContent>
                                                <Typography variant="subtitle2" color="text.secondary">#{idx + 1} BESTSELLER</Typography>
                                                <Typography variant="h5" fontWeight={700}>{item}</Typography>
                                                <Box sx={{ mt: 1, display: 'flex', justifyContent: 'space-between' }}>
                                                    <Typography variant="body2">Units Sold: 450</Typography>
                                                    <Typography variant="body2" color="success.main">+$1,200</Typography>
                                                </Box>
                                            </CardContent>
                                        </Card>
                                    </Grid>
                                ))}
                            </Grid>
                        </Paper>
                    </Grid>
                </Grid>
            )}

            {tab === 1 && (
                <Grid container spacing={3}>
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Card sx={{ bgcolor: '#eff6ff' }}>
                            <CardContent>
                                <Typography variant="subtitle2" color="#1e40af">TOTAL REVENUE</Typography>
                                <Typography variant="h4" fontWeight={800} color="#1e3a8a">$45,280.00</Typography>
                                <Typography variant="caption" color="#60a5fa">Current fiscal month</Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Card sx={{ bgcolor: '#fef2f2' }}>
                            <CardContent>
                                <Typography variant="subtitle2" color="#991b1b">TOTAL COGS</Typography>
                                <Typography variant="h4" fontWeight={800} color="#7f1d1d">$12,450.00</Typography>
                                <Typography variant="caption" color="#f87171">Cost of Goods Sold</Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Card sx={{ bgcolor: '#ecfdf5' }}>
                            <CardContent>
                                <Typography variant="subtitle2" color="#065f46">NET PROFIT</Typography>
                                <Typography variant="h4" fontWeight={800} color="#064e3b">$32,830.00</Typography>
                                <Typography variant="caption" color="#34d399">72.5% Margin</Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                        <Paper sx={{ p: 3 }}>
                            <Typography variant="h6" fontWeight={700} gutterBottom>Profit & Loss Summary</Typography>
                            <Box sx={{ py: 2 }}>
                                {[
                                    { label: 'Total Sales', amount: '$45,280.00', color: 'inherit' },
                                    { label: 'Direct Material Costs', amount: '-$8,200.00', color: 'error.main' },
                                    { label: 'Labor Costs', amount: '-$4,250.00', color: 'error.main' },
                                    { label: 'Operating Expenses', amount: '-$2,100.00', color: 'error.main' },
                                    { label: 'Taxes (Simulated)', amount: '-$4,528.00', color: 'error.main' },
                                ].map((item, idx) => (
                                    <Box key={idx} sx={{ display: 'flex', justifyContent: 'space-between', py: 1.5, borderBottom: '1px solid #f1f5f9' }}>
                                        <Typography variant="body1">{item.label}</Typography>
                                        <Typography variant="body1" fontWeight={600} sx={{ color: item.color }}>{item.amount}</Typography>
                                    </Box>
                                ))}
                            </Box>
                        </Paper>
                    </Grid>
                </Grid>
            )}

            {tab === 2 && (
                <Grid container spacing={3}>
                    <Grid size={{ xs: 12, md: 8 }}>
                        <Paper sx={{ height: 450 }}>
                            <DataGrid rows={inventoryRows} columns={inventoryColumns} disableRowSelectionOnClick />
                        </Paper>
                    </Grid>
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Stack spacing={3}>
                            <Paper sx={{ p: 3, bgcolor: '#fefce8' }}>
                                <Stack direction="row" spacing={2} alignItems="center">
                                    <AlertCircle color="#854d0e" />
                                    <Box>
                                        <Typography variant="subtitle2" color="#854d0e">LOW STOCK ALERT</Typography>
                                        <Typography variant="body2">15 items are below minimum stock level.</Typography>
                                    </Box>
                                </Stack>
                            </Paper>
                            <Paper sx={{ p: 3 }}>
                                <Typography variant="subtitle2" color="text.secondary" gutterBottom>INVENTORY VALUATION</Typography>
                                <Typography variant="h4" fontWeight={800}>$8,640.25</Typography>
                                <Typography variant="caption">Total capital tied in current stock</Typography>
                            </Paper>
                            <Paper sx={{ p: 3 }}>
                                <Typography variant="subtitle2" color="text.secondary" gutterBottom>WASTE & SHRINKAGE</Typography>
                                <Typography variant="h4" fontWeight={800} color="error.main">$420.50</Typography>
                                <Typography variant="caption">Lost this week due to waste/expiry</Typography>
                            </Paper>
                        </Stack>
                    </Grid>
                </Grid>
            )}
        </Box>
    );
};

export default Reports;
