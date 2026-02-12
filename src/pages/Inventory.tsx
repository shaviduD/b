import React, { useState, useEffect } from 'react';
import {
    Box,
    Typography,
    Paper,
    Button,
    Stack,
    TextField,
    InputAdornment,
    Chip,
    IconButton,
    CircularProgress,
} from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Search, Plus, Filter, Download, Edit, Trash2 } from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api';

const Inventory = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await fetch(`${API_BASE_URL}/products`);
            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.error('Error fetching inventory:', error);
            window.location.href = '/database-error';
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const columns: GridColDef[] = [
        { field: 'sku', headerName: 'SKU', width: 120 },
        {
            field: 'name', headerName: 'Product Name', flex: 1, renderCell: (params) => (
                <Box sx={{ py: 1 }}>
                    <Typography variant="body2" fontWeight={600}>{params.value}</Typography>
                    <Typography variant="caption" color="text.secondary">{params.row.Category?.name || 'Uncategorized'}</Typography>
                </Box>
            )
        },
        { field: 'price', headerName: 'Price', width: 100, valueFormatter: ({ value }) => `$${parseFloat(value).toFixed(2)}` },
        {
            field: 'stockLevel', headerName: 'Stock', width: 120, renderCell: (params) => {
                const stock = parseFloat(params.value);
                const min = parseFloat(params.row.minStockLevel || 0);
                let color: 'error' | 'warning' | 'success' = 'success';
                if (stock <= 0) color = 'error';
                else if (stock <= min) color = 'warning';

                return (
                    <Chip
                        label={`${stock} ${params.row.unit || 'pc'}`}
                        color={color}
                        size="small"
                        variant="outlined"
                    />
                );
            }
        },
        {
            field: 'unit', headerName: 'Unit', width: 80
        },
        {
            field: 'actions', headerName: '', width: 100, sortable: false, renderCell: (params) => (
                <Stack direction="row">
                    <IconButton size="small"><Edit size={16} /></IconButton>
                    <IconButton size="small" color="error"><Trash2 size={16} /></IconButton>
                </Stack>
            )
        },
    ];

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (p.sku && p.sku.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <Box>
            <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e293b' }}>
                        Inventory Management
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#64748b' }}>
                        Track and manage your bakery products and stocks.
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<Plus size={20} />}
                    sx={{ py: 1.5, px: 3 }}
                >
                    Add New Product
                </Button>
            </Box>

            <Paper sx={{ p: 2, mb: 3 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                    <TextField
                        placeholder="Search inventory..."
                        size="small"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        sx={{ flexGrow: 1 }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search size={18} color="#64748b" />
                                </InputAdornment>
                            ),
                        }}
                    />
                    <Button variant="outlined" startIcon={<Filter size={18} />}>Filter</Button>
                    <Button variant="outlined" startIcon={<Download size={18} />}>Export</Button>
                </Stack>
            </Paper>

            <Paper sx={{ height: 600, width: '100%', position: 'relative' }}>
                {loading ? (
                    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                        <CircularProgress />
                    </Box>
                ) : (
                    <DataGrid
                        rows={filteredProducts}
                        columns={columns}
                        initialState={{
                            pagination: { paginationModel: { pageSize: 10 } },
                        }}
                        pageSizeOptions={[10, 25, 50]}
                        checkboxSelection
                        disableRowSelectionOnClick
                        sx={{
                            border: 'none',
                            '& .MuiDataGrid-columnHeaders': {
                                bgcolor: '#f8fafc',
                                borderBottom: '1px solid #f1f5f9',
                            },
                        }}
                    />
                )}
            </Paper>
        </Box>
    );
};

export default Inventory;
