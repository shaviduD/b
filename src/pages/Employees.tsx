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
    Tabs,
    Tab,
    CircularProgress,
    Alert,
} from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import {
    Search,
    Plus,
    UserPlus,
    Clock,
    BarChart3,
    Phone,
    Mail,
    Shield,
    Calendar,
    ArrowUpRight,
    Edit,
    Trash2
} from 'lucide-react';

const Employees = () => {
    const [tab, setTab] = useState(0);
    const [openForm, setOpenForm] = useState(false);
    const [employees, setEmployees] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
    const [currentUser, setCurrentUser] = useState<any>(null); // To be fetched from storage/context

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        role: 'staff',
        pin: '',
        emergencyContact: ''
    });

    useEffect(() => {
        // Mocking current user fetching - in real app, get from AuthContext or LocalStorage
        const user = JSON.parse(localStorage.getItem('user') || '{"role": "admin"}');
        setCurrentUser(user);
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            setLoading(true);
            const response = await fetch('http://localhost:5000/api/employees');
            if (!response.ok) throw new Error('Failed to fetch employees');
            const data = await response.json();
            setEmployees(data);
            setError(null);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenAdd = () => {
        setSelectedEmployee(null);
        setFormData({
            name: '',
            email: '',
            phone: '',
            role: 'staff',
            pin: '',
            emergencyContact: ''
        });
        setOpenForm(true);
    };

    const handleOpenEdit = (emp: any) => {
        setSelectedEmployee(emp);
        setFormData({
            name: emp.name || '',
            email: emp.email || '',
            phone: emp.phone || '',
            role: emp.role || 'staff',
            pin: '', // Pin usually not sent back for security
            emergencyContact: emp.emergencyContact || ''
        });
        setOpenForm(true);
    };

    const handleDelete = async (id: number) => {
        if (!window.confirm('Are you sure you want to delete this employee?')) return;
        try {
            const response = await fetch(`http://localhost:5000/api/employees/${id}`, { method: 'DELETE' });
            if (!response.ok) throw new Error('Failed to delete employee');
            fetchEmployees();
        } catch (err: any) {
            alert(err.message);
        }
    };

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async () => {
        try {
            const url = selectedEmployee
                ? `http://localhost:5000/api/employees/${selectedEmployee.id}`
                : 'http://localhost:5000/api/employees';
            const method = selectedEmployee ? 'PUT' : 'POST';

            // Only include password/pin if it's a new employee or being changed
            const payload: any = { ...formData };
            if (!selectedEmployee || formData.pin) {
                payload.password = formData.pin;
            } else {
                delete payload.pin;
            }

            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) throw new Error('Failed to save employee');

            setOpenForm(false);
            fetchEmployees();
        } catch (err: any) {
            alert(err.message);
        }
    };

    const isAuthorized = currentUser?.role === 'admin' || currentUser?.role === 'manager';

    const columns: GridColDef[] = [
        {
            field: 'name',
            headerName: 'Staff Member',
            flex: 1,
            renderCell: (params) => (
                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ py: 1 }}>
                    <Avatar sx={{ bgcolor: params.row.role === 'admin' ? '#ef4444' : '#3b82f6' }}>
                        {params.value ? params.value.charAt(0) : '?'}
                    </Avatar>
                    <Box>
                        <Typography variant="body2" fontWeight={600}>{params.value}</Typography>
                        <Typography variant="caption" color="text.secondary">{params.row.role?.toUpperCase()}</Typography>
                    </Box>
                </Stack>
            )
        },
        {
            field: 'status',
            headerName: 'Status',
            width: 120,
            renderCell: (params) => {
                const colors: any = { active: 'success', on_leave: 'warning', inactive: 'error' };
                const val = params.value || 'active';
                return <Chip label={val.toUpperCase()} size="small" color={colors[val]} />;
            }
        },
        { field: 'phone', headerName: 'Contact', width: 150 },
        {
            field: 'actions',
            headerName: '',
            width: 100,
            renderCell: (params) => (
                <Stack direction="row">
                    <IconButton size="small" disabled={!isAuthorized} onClick={() => handleOpenEdit(params.row)}><Edit size={16} /></IconButton>
                    <IconButton size="small" color="error" disabled={!isAuthorized} onClick={() => handleDelete(params.row.id)}><Trash2 size={16} /></IconButton>
                </Stack>
            )
        },
    ];

    return (
        <Box>
            <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e293b' }}>
                        Staff Management
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#64748b' }}>
                        Manage employee profiles, attendance, and performance.
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<UserPlus size={20} />}
                    onClick={handleOpenAdd}
                    disabled={!isAuthorized}
                    sx={{ py: 1.5, px: 3 }}
                >
                    Add Employee
                </Button>
            </Box>

            <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3 }}>
                <Tab icon={<Shield size={18} />} label="Profiles & Roles" iconPosition="start" />
                <Tab icon={<Clock size={18} />} label="Attendance & Shifts" iconPosition="start" />
                <Tab icon={<BarChart3 size={18} />} label="Performance" iconPosition="start" />
            </Tabs>

            {tab === 0 && (
                <Box>
                    <Paper sx={{ p: 2, mb: 3 }}>
                        <TextField
                            fullWidth
                            placeholder="Search employees..."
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
                    <Paper sx={{ height: 400, width: '100%', position: 'relative' }}>
                        {loading && (
                            <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1, bgcolor: 'rgba(255,255,255,0.7)' }}>
                                <CircularProgress />
                            </Box>
                        )}
                        {error && (
                            <Box sx={{ p: 2 }}>
                                <Alert severity="error">{error}</Alert>
                            </Box>
                        )}
                        <DataGrid rows={employees} columns={columns} disableRowSelectionOnClick />
                    </Paper>
                </Box>
            )}

            {tab === 1 && (
                <Grid container spacing={3}>
                    <Grid size={{ xs: 12, md: 8 }}>
                        <Paper sx={{ p: 3 }}>
                            <Typography variant="h6" fontWeight={700} gutterBottom>Weekly Schedule</Typography>
                            <Box sx={{ p: 4, textAlign: 'center', border: '2px dashed #e2e8f0', borderRadius: 4 }}>
                                <Calendar size={48} color="#94a3b8" />
                                <Typography sx={{ mt: 2, color: '#64748b' }}>Shift scheduling calendar coming soon</Typography>
                                <Button variant="outlined" sx={{ mt: 2 }}>Create New Shift</Button>
                            </Box>
                        </Paper>
                    </Grid>
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Paper sx={{ p: 3 }}>
                            <Typography variant="h6" fontWeight={700} gutterBottom>Live Attendance</Typography>
                            <Stack spacing={2}>
                                {employees.length === 0 && !loading && <Typography variant="body2" color="text.secondary">No employees found.</Typography>}
                                {employees.map(emp => (
                                    <Paper key={emp.id} variant="outlined" sx={{ p: 1.5 }}>
                                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                                            <Stack direction="row" spacing={1} alignItems="center">
                                                <Avatar sx={{ width: 24, height: 24, fontSize: '0.75rem' }}>{emp.name?.charAt(0)}</Avatar>
                                                <Typography variant="body2" fontWeight={600}>{emp.name}</Typography>
                                            </Stack>
                                            <Chip
                                                label={emp.status === 'active' ? 'Clocked In' : 'Away'}
                                                size="small"
                                                color={emp.status === 'active' ? 'success' : 'default'}
                                                variant="outlined"
                                            />
                                        </Stack>
                                    </Paper>
                                ))}
                            </Stack>
                        </Paper>
                    </Grid>
                </Grid>
            )}

            {tab === 2 && (
                <Box>
                    <Grid container spacing={3}>
                        <Grid size={{ xs: 12, md: 4 }}>
                            {employees.length > 0 ? (
                                <Paper sx={{ p: 3, bgcolor: '#f8fafc' }}>
                                    <Typography color="text.secondary" variant="caption" fontWeight={700}>TOP PERFORMER</Typography>
                                    <Stack direction="row" spacing={2} sx={{ mt: 1 }} alignItems="center">
                                        <Avatar sx={{ width: 56, height: 56, bgcolor: '#f59e0b' }}>
                                            {employees[0].name?.charAt(0)}
                                        </Avatar>
                                        <Box>
                                            <Typography variant="h6" fontWeight={800}>{employees[0].name}</Typography>
                                            <Typography variant="body2" color="#10b981">Active Staff</Typography>
                                        </Box>
                                    </Stack>
                                </Paper>
                            ) : (
                                <Paper sx={{ p: 3, bgcolor: '#f8fafc' }}>
                                    <Typography color="text.secondary">No data available</Typography>
                                </Paper>
                            )}
                        </Grid>
                    </Grid>
                    <Paper sx={{ mt: 3, p: 3 }}>
                        <Typography variant="h6" fontWeight={700} gutterBottom>Sales Metrics</Typography>
                        <Box sx={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#f1f5f9', borderRadius: 2 }}>
                            <Typography color="text.secondary">Performance charts loading...</Typography>
                        </Box>
                    </Paper>
                </Box>
            )}

            {/* Add Employee Dialog */}
            <Dialog open={openForm} onClose={() => setOpenForm(false)} maxWidth="sm" fullWidth>
                <DialogTitle>{selectedEmployee ? 'Edit Employee' : 'Add New Employee'}</DialogTitle>
                <DialogContent dividers>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12 }}>
                            <TextField fullWidth label="Full Name" name="name" value={formData.name} onChange={handleFormChange} />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <TextField fullWidth label="Email" name="email" value={formData.email} onChange={handleFormChange} />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <TextField fullWidth label="Phone" name="phone" value={formData.phone} onChange={handleFormChange} />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <TextField fullWidth select label="Role" name="role" value={formData.role} onChange={handleFormChange} SelectProps={{ native: true }}>
                                <option value="staff">Staff</option>
                                <option value="manager">Manager</option>
                                <option value="admin">Admin</option>
                            </TextField>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <TextField fullWidth label="PIN (for Clock-in)" name="pin" type="password" value={formData.pin} onChange={handleFormChange} />
                        </Grid>
                        <Grid size={{ xs: 12 }}>
                            <TextField fullWidth label="Emergency Contact Info" name="emergencyContact" multiline rows={2} value={formData.emergencyContact} onChange={handleFormChange} />
                        </Grid>
                    </Grid>
                    <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                        <Button onClick={() => setOpenForm(false)}>Cancel</Button>
                        <Button variant="contained" onClick={handleSubmit}>Save Employee</Button>
                    </Box>
                </DialogContent>
            </Dialog>
        </Box>
    );
};

export default Employees;
