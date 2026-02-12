import React, { useState } from 'react';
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
    Avatar,
    Dialog,
    DialogTitle,
    DialogContent,
    Grid,
    Tabs,
    Tab,
    Card,
    CardContent,
    Divider,
} from '@mui/material';
import { DataGrid, GridColDef, GridRenderCellParams, GridValueFormatter } from '@mui/x-data-grid';
import {
    Search,
    Plus,
    ChefHat,
    ClipboardList,
    Layers,
    Clock,
    CheckCircle2,
    Calendar,
    Settings,
    Edit,
    Trash2,
    BookOpen,
    Star
} from 'lucide-react';

const Production = () => {
    const [tab, setTab] = useState(0);
    const [openModal, setOpenModal] = useState(false);
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedProduct, setSelectedProduct] = useState<any>(null);
    const [formData, setFormData] = useState({
        name: '',
        sku: '',
        categoryId: 1,
        price: 0,
        instructions: '',
        productionTime: 0,
        unitsPerBatch: 0,
        qcNotes: '',
        imageUrl: '',
    });

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await fetch('http://localhost:5000/api/products');
            if (!response.ok) throw new Error('Failed to fetch products');
            const data = await response.json();
            setProducts(data);
            setError(null);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    React.useEffect(() => {
        fetchProducts();
    }, []);

    const handleOpenAdd = () => {
        setSelectedProduct(null);
        setFormData({
            name: '',
            sku: '',
            categoryId: 1,
            price: 0,
            instructions: '',
            productionTime: 0,
            unitsPerBatch: 0,
            qcNotes: '',
            imageUrl: '',
        });
        setOpenModal(true);
    };

    const handleOpenEdit = (product: any) => {
        setSelectedProduct(product);
        setFormData({
            name: product.name || '',
            sku: product.sku || '',
            categoryId: product.categoryId || 1,
            price: product.price || 0,
            instructions: product.instructions || '',
            productionTime: product.productionTime || 0,
            unitsPerBatch: product.unitsPerBatch || 0,
            qcNotes: product.qcNotes || '',
            imageUrl: product.imageUrl || '',
        });
        setOpenModal(true);
    };

    const handleDelete = async (id: number) => {
        if (!window.confirm('Are you sure you want to delete this product?')) return;
        try {
            const response = await fetch(`http://localhost:5000/api/products/${id}`, { method: 'DELETE' });
            if (!response.ok) throw new Error('Failed to delete product');
            fetchProducts();
        } catch (err: any) {
            alert(err.message);
        }
    };

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, imageUrl: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async () => {
        try {
            const url = selectedProduct
                ? `http://localhost:5000/api/products/${selectedProduct.id}`
                : 'http://localhost:5000/api/products';
            const method = selectedProduct ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (!response.ok) throw new Error('Failed to save product');
            setOpenModal(false);
            fetchProducts();
        } catch (err: any) {
            alert(err.message);
        }
    };

    const productColumns: GridColDef[] = [
        {
            field: 'name',
            headerName: 'Product Name',
            flex: 1,
            renderCell: (params: GridRenderCellParams) => (
                <Stack direction="row" spacing={1.5} alignItems="center">
                    <Avatar
                        variant="rounded"
                        src={params.row.imageUrl}
                        sx={{ bgcolor: '#f1f5f9', color: '#7c2d12' }}
                    >
                        {!params.row.imageUrl && <ChefHat size={20} />}
                    </Avatar>
                    <Typography variant="body2" fontWeight={600}>{params.value}</Typography>
                </Stack>
            )
        },
        { field: 'sku', headerName: 'SKU', width: 120 },
        { field: 'Category', headerName: 'Category', width: 130, valueGetter: (params: any) => params?.name || 'Uncategorized' },
        { field: 'price', headerName: 'Price', width: 110, valueFormatter: ({ value }: { value: any }) => `$${value}` },
        {
            field: 'actions',
            headerName: '',
            width: 100,
            renderCell: (params: GridRenderCellParams) => (
                <Stack direction="row">
                    <IconButton size="small" onClick={() => handleOpenEdit(params.row)}><Edit size={16} /></IconButton>
                    <IconButton size="small" color="error" onClick={() => handleDelete(params.row.id)}><Trash2 size={16} /></IconButton>
                </Stack>
            )
        },
    ];

    const planningColumns: GridColDef[] = [
        { field: 'batch', headerName: 'Batch #', width: 120 },
        { field: 'product', headerName: 'Product', flex: 1 },
        { field: 'quantity', headerName: 'Qty', width: 100 },
        {
            field: 'status',
            headerName: 'Status',
            width: 150,
            renderCell: (params: GridRenderCellParams) => {
                const colors: any = { completed: 'success', in_progress: 'warning', pending: 'info' };
                return <Chip label={params.value.toUpperCase()} size="small" color={colors[params.value]} />;
            }
        },
        { field: 'time', headerName: 'Start Time', width: 150 },
    ];

    const planningRows = [
        { id: 1, batch: 'B-1001', product: 'Sourdough Bread', quantity: 50, status: 'in_progress', time: '06:00 AM' },
        { id: 2, batch: 'B-1002', product: 'French Baguette', quantity: 30, status: 'pending', time: '07:30 AM' },
    ];

    return (
        <Box>
            <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e293b' }}>
                        Production & Kitchen Management
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#64748b' }}>
                        Manage your recipe library, daily production schedules, and batches.
                    </Typography>
                </Box>
                <Stack direction="row" spacing={2}>
                    <Button variant="outlined" startIcon={<BookOpen size={20} />}>Recipe Library</Button>
                    <Button
                        variant="contained"
                        startIcon={<Plus size={20} />}
                        onClick={handleOpenAdd}
                    >
                        New Product
                    </Button>
                </Stack>
            </Box>

            <Tabs value={tab} onChange={(_: React.SyntheticEvent, v: number) => setTab(v)} sx={{ mb: 3 }}>
                <Tab icon={<Layers size={18} />} label="Products & Variants" iconPosition="start" />
                <Tab icon={<ClipboardList size={18} />} label="Production Planning" iconPosition="start" />
                <Tab icon={<Star size={18} />} label="Custom Orders" iconPosition="start" />
            </Tabs>

            {tab === 0 && (
                <Box>
                    <Paper sx={{ p: 2, mb: 3 }}>
                        <TextField
                            fullWidth
                            placeholder="Search products by SKU or name..."
                            size="small"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search size={18} />
                                    </InputAdornment>
                                ),
                            }}
                        />
                    </Paper>
                    <Paper sx={{ height: 500 }}>
                        <DataGrid rows={products} columns={productColumns} disableRowSelectionOnClick loading={loading} />
                    </Paper>
                </Box>
            )}

            {/* Production planning and Custom order sections remain same... */}
            {tab === 1 && (
                <Grid container spacing={3}>
                    <Grid size={{ xs: 12, md: 8 }}>
                        <Paper sx={{ p: 3, mb: 3 }}>
                            <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between' }}>
                                <Typography variant="h6" fontWeight={700}>Daily Production Queue</Typography>
                                <Button size="small" startIcon={<Calendar size={16} />}>View Calendar</Button>
                            </Box>
                            <Paper variant="outlined" sx={{ height: 400 }}>
                                <DataGrid rows={planningRows} columns={planningColumns} hideFooter />
                            </Paper>
                        </Paper>
                    </Grid>
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Stack spacing={3}>
                            <Card sx={{ bgcolor: '#7c2d12', color: 'white' }}>
                                <CardContent>
                                    <Typography variant="subtitle2" sx={{ opacity: 0.8 }}>ACTIVE BATCHES</Typography>
                                    <Typography variant="h3" fontWeight={800}>12</Typography>
                                    <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                                        <Clock size={16} />
                                        <Typography variant="caption">4 batches finishing in less than 30m</Typography>
                                    </Stack>
                                </CardContent>
                            </Card>
                            <Paper sx={{ p: 3 }}>
                                <Typography variant="h6" fontWeight={700} gutterBottom>Quick Actions</Typography>
                                <Stack spacing={1}>
                                    <Button fullWidth variant="outlined" startIcon={<CheckCircle2 size={18} />}>Quality Checkpoint</Button>
                                    <Button fullWidth variant="outlined" startIcon={<Layers size={18} />}>Print Batch Labels</Button>
                                    <Button fullWidth variant="outlined" startIcon={<Settings size={18} />}>Adjust Recipe Scale</Button>
                                </Stack>
                            </Paper>
                        </Stack>
                    </Grid>
                </Grid>
            )}

            {tab === 2 && (
                <Box sx={{ p: 4, textAlign: 'center', border: '2px dashed #e2e8f0', borderRadius: 4 }}>
                    <Star size={48} color="#94a3b8" />
                    <Typography variant="h6" sx={{ mt: 2, fontWeight: 700 }}>Custom Order Designer</Typography>
                    <Typography color="text.secondary" sx={{ mb: 3 }}>Capture detailed specs for custom cakes and special event orders.</Typography>
                    <Button variant="contained">Create Custom Order</Button>
                </Box>
            )}

            {/* Add/Edit Product Modal */}
            <Dialog open={openModal} onClose={() => setOpenModal(false)} maxWidth="md" fullWidth>
                <DialogTitle>{selectedProduct ? 'Edit Product' : 'Add New Bakery Product'}</DialogTitle>
                <DialogContent dividers>
                    <Grid container spacing={3}>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Typography variant="subtitle2" gutterBottom color="text.secondary">BASIC INFORMATION</Typography>
                            <Stack spacing={2}>
                                <TextField fullWidth label="Product Name" name="name" value={formData.name} onChange={handleFormChange} />
                                <TextField fullWidth label="SKU / Internal Code" name="sku" value={formData.sku} onChange={handleFormChange} />
                                <TextField fullWidth label="Category" name="categoryId" value={formData.categoryId} onChange={handleFormChange} select SelectProps={{ native: true }}>
                                    <option value={1}>Bread</option>
                                    <option value={2}>Pastry</option>
                                    <option value={3}>Cake</option>
                                    <option value={4}>Savory</option>
                                </TextField>
                                <TextField fullWidth label="Price ($)" name="price" type="number" value={formData.price} onChange={handleFormChange} />
                                <Box>
                                    <Typography variant="subtitle2" gutterBottom color="text.secondary">PRODUCT IMAGE</Typography>
                                    <Stack direction="row" spacing={2} alignItems="center">
                                        <Avatar
                                            variant="rounded"
                                            src={formData.imageUrl}
                                            sx={{ width: 80, height: 80, border: '1px solid #e2e8f0' }}
                                        >
                                            <Plus size={24} />
                                        </Avatar>
                                        <Button variant="outlined" component="label" size="small">
                                            Upload Image
                                            <input type="file" hidden accept="image/*" onChange={handleImageChange} />
                                        </Button>
                                    </Stack>
                                </Box>
                            </Stack>
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Typography variant="subtitle2" gutterBottom color="text.secondary">RECIPE & PRODUCTION</Typography>
                            <Stack spacing={2}>
                                <TextField fullWidth multiline rows={4} label="Brief Instructions" name="instructions" value={formData.instructions} onChange={handleFormChange} />
                                <TextField fullWidth label="Production Time (Mins)" name="productionTime" type="number" value={formData.productionTime} onChange={handleFormChange} />
                                <TextField fullWidth label="Units per Batch" name="unitsPerBatch" type="number" value={formData.unitsPerBatch} onChange={handleFormChange} />
                                <TextField fullWidth label="Quality Control Notes" name="qcNotes" placeholder="e.g. Check crust color" value={formData.qcNotes} onChange={handleFormChange} />
                            </Stack>
                        </Grid>
                    </Grid>
                    <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                        <Button onClick={() => setOpenModal(false)}>Cancel</Button>
                        <Button variant="contained" onClick={handleSubmit}>Save Product</Button>
                    </Box>
                </DialogContent>
            </Dialog>
        </Box>
    );
};

export default Production;
