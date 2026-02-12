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
    Avatar,
    Dialog,
    DialogTitle,
    DialogContent,
    Grid,
    Divider,
    CircularProgress,
    Snackbar,
    Alert,
} from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import {
    Search,
    Plus,
    Filter,
    Mail,
    Phone,
    MapPin,
    Cake,
    Heart,
    ShoppingBag,
    AlertTriangle,
    Eye,
    Edit,
    Trash2
} from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api';

const Customers = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [customers, setCustomers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedCustomer, setSelectedCustomer] = useState<any>(null);
    const [openModal, setOpenModal] = useState(false);
    const [openForm, setOpenForm] = useState(false);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        segmentation: 'new',
        birthday: '',
        dietaryRestrictions: '',
        preferences: '',
        notes: '',
        businessTaxId: '',
        creditLimit: 0,
    });

    const fetchCustomers = async () => {
        try {
            setLoading(true);
            const response = await fetch(`${API_BASE_URL}/customers`);
            const data = await response.json();
            setCustomers(data);
        } catch (error) {
            console.error('Error fetching customers:', error);
            window.location.href = '/database-error';
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    const handleViewCustomer = (customer: any) => {
        setSelectedCustomer(customer);
        setOpenModal(true);
    };

    const handleOpenAddForm = () => {
        setFormData({
            name: '',
            email: '',
            phone: '',
            address: '',
            segmentation: 'new',
            birthday: '',
            dietaryRestrictions: '',
            preferences: '',
            notes: '',
            businessTaxId: '',
            creditLimit: 0,
        });
        setSelectedCustomer(null);
        setOpenForm(true);
    };

    const handleOpenEditForm = (customer: any) => {
        setFormData({
            ...customer,
            segmentation: customer.segmentation || 'new',
            birthday: customer.birthday ? customer.birthday.split('T')[0] : ''
        });
        setSelectedCustomer(customer);
        setOpenForm(true);
    };

    const handleDeleteCustomer = async (id: number) => {
        if (window.confirm('Are you sure you want to delete this customer?')) {
            try {
                const response = await fetch(`${API_BASE_URL}/customers/${id}`, {
                    method: 'DELETE'
                });
                if (response.ok) {
                    fetchCustomers();
                }
            } catch (error) {
                console.error('Error deleting customer:', error);
            }
        }
    };

    const handleFormSubmit = async () => {
        try {
            const url = selectedCustomer
                ? `${API_BASE_URL}/customers/${selectedCustomer.id}`
                : `${API_BASE_URL}/customers`;
            const method = selectedCustomer ? 'PUT' : 'POST';

            const payload = {
                ...formData,
                birthday: formData.birthday || null,
            };

            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                setOpenForm(false);
                setSnackbar({ open: true, message: `Customer ${selectedCustomer ? 'updated' : 'added'} successfully!`, severity: 'success' });
                fetchCustomers();
            } else {
                setSnackbar({ open: true, message: 'Failed to save customer.', severity: 'error' });
            }
        } catch (error) {
            console.error('Error saving customer:', error);
            setSnackbar({ open: true, message: 'Error connecting to server.', severity: 'error' });
            window.location.href = '/database-error';
        }
    };

    const columns: GridColDef[] = [
        {
            field: 'name',
            headerName: 'Customer',
            flex: 1,
            renderCell: (params) => (
                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ py: 1 }}>
                    <Avatar sx={{ bgcolor: params.row.segmentation === 'vip' ? '#f59e0b' : '#7c2d12' }}>
                        {params.value.charAt(0)}
                    </Avatar>
                    <Box>
                        <Typography variant="body2" fontWeight={600}>{params.value}</Typography>
                        <Typography variant="caption" color="text.secondary">{params.row.email}</Typography>
                    </Box>
                </Stack>
            )
        },
        {
            field: 'segmentation',
            headerName: 'Segment',
            width: 120,
            renderCell: (params) => {
                const colors: any = { vip: 'warning', wholesale: 'secondary', regular: 'primary', new: 'success' };
                return <Chip label={(params.value || 'NEW').toUpperCase()} size="small" color={colors[params.value] || 'default'} />;
            }
        },
        {
            field: 'totalSpent',
            headerName: 'Total Spent',
            width: 130,
            valueFormatter: ({ value }) => `$${parseFloat(value || 0).toFixed(2)}`
        },
        {
            field: 'lastPurchaseDate',
            headerName: 'Last Purchase',
            width: 150,
            valueFormatter: ({ value }) => value ? new Date(value).toLocaleDateString() : 'Never'
        },
        {
            field: 'actions',
            headerName: '',
            width: 150,
            sortable: false,
            renderCell: (params) => (
                <Stack direction="row" spacing={1}>
                    <IconButton size="small" onClick={() => handleViewCustomer(params.row)} title="View"><Eye size={16} /></IconButton>
                    <IconButton size="small" color="primary" onClick={() => handleOpenEditForm(params.row)} title="Edit"><Edit size={16} /></IconButton>
                    <IconButton size="small" color="error" onClick={() => handleDeleteCustomer(params.row.id)} title="Delete"><Trash2 size={16} /></IconButton>
                </Stack>
            )
        },
    ];

    const filteredCustomers = customers.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (c.email && c.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (c.phone && c.phone.includes(searchTerm))
    );

    return (
        <Box>
            <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e293b' }}>
                        Customer CRM
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#64748b' }}>
                        Manage relationships, preferences, and purchase history.
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<Plus size={20} />}
                    sx={{ py: 1.5, px: 3 }}
                    onClick={handleOpenAddForm}
                >
                    Add New Customer
                </Button>
            </Box>

            <Paper sx={{ p: 2, mb: 3 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                    <TextField
                        placeholder="Search by name, email, or phone..."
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
                    <Button variant="outlined" startIcon={<Filter size={18} />}>Segments</Button>
                </Stack>
            </Paper>

            <Paper sx={{ height: 600, width: '100%', position: 'relative' }}>
                {loading ? (
                    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                        <CircularProgress />
                    </Box>
                ) : (
                    <DataGrid
                        rows={filteredCustomers}
                        columns={columns}
                        initialState={{
                            pagination: { paginationModel: { pageSize: 10 } },
                        }}
                        pageSizeOptions={[10, 25]}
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

            {/* Customer Profile Dialog */}
            <Dialog
                open={openModal}
                onClose={() => setOpenModal(false)}
                maxWidth="md"
                fullWidth
            >
                {selectedCustomer && (
                    <>
                        <DialogTitle>
                            <Stack direction="row" spacing={2} alignItems="center">
                                <Avatar sx={{ width: 56, height: 56, bgcolor: '#7c2d12', fontSize: 24 }}>
                                    {selectedCustomer.name.charAt(0)}
                                </Avatar>
                                <Box>
                                    <Typography variant="h5" fontWeight={800}>{selectedCustomer.name}</Typography>
                                    <Chip
                                        label={(selectedCustomer.segmentation || 'new').toUpperCase()}
                                        size="small"
                                        color={selectedCustomer.segmentation === 'vip' ? 'warning' : 'primary'}
                                    />
                                </Box>
                            </Stack>
                        </DialogTitle>
                        <DialogContent dividers>
                            <Box sx={{ py: 2 }}>
                                <Grid container spacing={3}>
                                    <Grid size={{ xs: 12, md: 6 }}>
                                        <Typography variant="subtitle2" color="text.secondary" gutterBottom>CONTACT INFORMATION</Typography>
                                        <Stack spacing={1.5}>
                                            <Stack direction="row" spacing={1} alignItems="center">
                                                <Mail size={16} color="#64748b" />
                                                <Typography variant="body2">{selectedCustomer.email || 'N/A'}</Typography>
                                            </Stack>
                                            <Stack direction="row" spacing={1} alignItems="center">
                                                <Phone size={16} color="#64748b" />
                                                <Typography variant="body2">{selectedCustomer.phone || 'N/A'}</Typography>
                                            </Stack>
                                            <Stack direction="row" spacing={1} alignItems="center">
                                                <MapPin size={16} color="#64748b" />
                                                <Typography variant="body2">{selectedCustomer.address || 'N/A'}</Typography>
                                            </Stack>
                                        </Stack>

                                        <Divider sx={{ my: 3 }} />

                                        <Typography variant="subtitle2" color="text.secondary" gutterBottom>IMPORTANT DATES</Typography>
                                        <Stack spacing={1.5}>
                                            <Stack direction="row" spacing={1} alignItems="center">
                                                <Cake size={16} color="#64748b" />
                                                <Typography variant="body2">Birthday: {selectedCustomer.birthday ? new Date(selectedCustomer.birthday).toLocaleDateString() : 'Not set'}</Typography>
                                            </Stack>
                                        </Stack>

                                        <Divider sx={{ my: 3 }} />

                                        <Typography variant="subtitle2" color="error.main" gutterBottom>DIETARY RESTRICTIONS</Typography>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <AlertTriangle size={16} color="#ef4444" />
                                            <Typography variant="body2" sx={{ fontWeight: 600, color: '#ef4444' }}>
                                                {selectedCustomer.dietaryRestrictions || 'None'}
                                            </Typography>
                                        </Stack>
                                    </Grid>

                                    <Grid size={{ xs: 12, md: 6 }}>
                                        <Typography variant="subtitle2" color="text.secondary" gutterBottom>PREFERENCES & NOTES</Typography>
                                        <Paper variant="outlined" sx={{ p: 2, bgcolor: '#f8fafc', mb: 2 }}>
                                            <Typography variant="body2">{selectedCustomer.preferences || 'No preferences noted.'}</Typography>
                                        </Paper>
                                        <Paper variant="outlined" sx={{ p: 2, bgcolor: '#fffbeb', borderColor: '#fef3c7' }}>
                                            <Typography variant="body2" fontStyle="italic">"{selectedCustomer.notes || 'No notes available.'}"</Typography>
                                        </Paper>

                                        <Divider sx={{ my: 3 }} />

                                        <Typography variant="subtitle2" color="text.secondary" gutterBottom>PURCHASE HISTORY SUMMARY</Typography>
                                        <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
                                            <Box sx={{ textAlign: 'center', flex: 1, p: 1, borderRadius: 2, bgcolor: '#f1f5f9' }}>
                                                <Typography variant="h6" fontWeight={700}>${parseFloat(selectedCustomer.totalSpent || 0).toFixed(2)}</Typography>
                                                <Typography variant="caption">Total Spent</Typography>
                                            </Box>
                                            <Box sx={{ textAlign: 'center', flex: 1, p: 1, borderRadius: 2, bgcolor: '#f1f5f9' }}>
                                                <Typography variant="h6" fontWeight={700}>{selectedCustomer.Orders?.length || 0}</Typography>
                                                <Typography variant="caption">Recent Orders</Typography>
                                            </Box>
                                        </Stack>

                                        <Button
                                            fullWidth
                                            variant="outlined"
                                            startIcon={<ShoppingBag size={18} />}
                                            sx={{ mt: 2 }}
                                        >
                                            View Full History
                                        </Button>
                                    </Grid>
                                </Grid>
                            </Box>
                        </DialogContent>
                    </>
                )}
            </Dialog>

            {/* Add/Edit Customer Form */}
            <Dialog open={openForm} onClose={() => setOpenForm(false)} maxWidth="sm" fullWidth>
                <DialogTitle>{selectedCustomer ? 'Edit Customer' : 'Add New Customer'}</DialogTitle>
                <DialogContent dividers>
                    <Box sx={{ pt: 1 }}>
                        <Grid container spacing={2}>
                            <Grid size={{ xs: 12 }}>
                                <TextField
                                    fullWidth
                                    label="Full Name"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <TextField
                                    fullWidth
                                    label="Email"
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <TextField
                                    fullWidth
                                    label="Phone"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </Grid>
                            <Grid size={{ xs: 12 }}>
                                <TextField
                                    fullWidth
                                    label="Address"
                                    value={formData.address}
                                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <TextField
                                    fullWidth
                                    select
                                    label="Segment"
                                    value={formData.segmentation}
                                    onChange={(e) => setFormData({ ...formData, segmentation: e.target.value })}
                                    SelectProps={{ native: true }}
                                >
                                    <option value="new">New</option>
                                    <option value="regular">Regular</option>
                                    <option value="vip">VIP</option>
                                    <option value="wholesale">Wholesale</option>
                                </TextField>
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <TextField
                                    fullWidth
                                    type="date"
                                    label="Birthday"
                                    value={formData.birthday}
                                    onChange={(e) => setFormData({ ...formData, birthday: e.target.value })}
                                    InputLabelProps={{ shrink: true }}
                                />
                            </Grid>
                            <Grid size={{ xs: 12 }}>
                                <TextField
                                    fullWidth
                                    label="Dietary Restrictions"
                                    placeholder="e.g. Gluten Free, Nut Allergy"
                                    value={formData.dietaryRestrictions}
                                    onChange={(e) => setFormData({ ...formData, dietaryRestrictions: e.target.value })}
                                />
                            </Grid>
                            <Grid size={{ xs: 12 }}>
                                <TextField
                                    fullWidth
                                    label="Preferences"
                                    placeholder="e.g. Likes morning pickups, prefers dark chocolate"
                                    value={formData.preferences}
                                    onChange={(e) => setFormData({ ...formData, preferences: e.target.value })}
                                />
                            </Grid>

                            {formData.segmentation === 'wholesale' && (
                                <>
                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <TextField
                                            fullWidth
                                            label="Business Tax ID"
                                            value={formData.businessTaxId}
                                            onChange={(e) => setFormData({ ...formData, businessTaxId: e.target.value })}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <TextField
                                            fullWidth
                                            type="number"
                                            label="Credit Limit ($)"
                                            value={formData.creditLimit}
                                            onChange={(e) => setFormData({ ...formData, creditLimit: parseFloat(e.target.value) || 0 })}
                                        />
                                    </Grid>
                                </>
                            )}

                            <Grid size={{ xs: 12 }}>
                                <TextField
                                    fullWidth
                                    multiline
                                    rows={2}
                                    label="Notes"
                                    value={formData.notes}
                                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                />
                            </Grid>
                        </Grid>
                        <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ mt: 3 }}>
                            <Button onClick={() => setOpenForm(false)}>Cancel</Button>
                            <Button
                                variant="contained"
                                onClick={handleFormSubmit}
                                disabled={!formData.name}
                            >
                                {selectedCustomer ? 'Update' : 'Save'}
                            </Button>
                        </Stack>
                    </Box>
                </DialogContent>
            </Dialog>

            <Snackbar
                open={snackbar.open}
                autoHideDuration={4000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            >
                <Alert severity={snackbar.severity} sx={{ width: '100%' }} variant="filled">
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default Customers;
