import React, { useState } from 'react';
import {
    Box,
    Typography,
    Paper,
    Grid,
    Stack,
    Switch,
    FormControlLabel,
    Chip,
    Button,
    Divider,
    IconButton,
    TextField,
    Avatar,
} from '@mui/material';
import {
    Moon,
    Sun,
    Palette,
    Upload,
    Image as ImageIcon,
    Save,
    RotateCcw
} from 'lucide-react';
import { useSettings } from '../utils/SettingsContext';

const Settings = () => {
    const { mode, toggleMode, primaryColor, setPrimaryColor, logo, setLogo } = useSettings();
    const [logoPreview, setLogoPreview] = useState(logo);

    const colors = [
        '#7c2d12', // Original Bakery Brown
        '#0f172a', // Slate
        '#1e40af', // Blue
        '#047857', // Emerald
        '#be123c', // Rose
        '#7e22ce', // Violet
    ];

    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result as string;
                setLogoPreview(base64String);
                setLogo(base64String);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <Box sx={{ maxWidth: 800, mx: 'auto' }}>
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" sx={{ fontWeight: 800, color: mode === 'light' ? '#1e293b' : '#f8fafc' }}>
                    System Settings
                </Typography>
                <Typography variant="body1" sx={{ color: '#64748b' }}>
                    Customize your shop's appearance and branding.
                </Typography>
            </Box>

            <Grid container spacing={4}>
                {/* Theme & Appearance */}
                <Grid size={{ xs: 12 }}>
                    <Paper sx={{ p: 3, borderRadius: 4 }}>
                        <Stack spacing={3}>
                            <Box>
                                <Typography variant="h6" fontWeight={700} gutterBottom>
                                    Appearance
                                </Typography>
                                <Divider sx={{ mb: 3 }} />

                                <Grid container spacing={3} alignItems="center">
                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <Typography variant="subtitle1" fontWeight={600}>Dark Mode</Typography>
                                        <Typography variant="body2" color="text.secondary">Toggle between light and dark themes.</Typography>
                                    </Grid>
                                    <Grid size={{ xs: 12, sm: 6 }} sx={{ textAlign: { sm: 'right' } }}>
                                        <FormControlLabel
                                            control={
                                                <Switch
                                                    checked={mode === 'dark'}
                                                    onChange={toggleMode}
                                                    color="primary"
                                                />
                                            }
                                            label={mode === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
                                            labelPlacement="start"
                                        />
                                    </Grid>
                                </Grid>
                            </Box>

                            <Box>
                                <Typography variant="subtitle1" fontWeight={600} gutterBottom>Primary Brand Color</Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>This color will be used for buttons, icons, and highlights.</Typography>
                                <Stack direction="row" spacing={2}>
                                    {colors.map((color) => (
                                        <Box
                                            key={color}
                                            onClick={() => setPrimaryColor(color)}
                                            sx={{
                                                width: 40,
                                                height: 40,
                                                borderRadius: '50%',
                                                bgcolor: color,
                                                cursor: 'pointer',
                                                border: primaryColor === color ? '4px solid #fff' : 'none',
                                                boxShadow: primaryColor === color ? '0 0 10px rgba(0,0,0,0.2)' : 'none',
                                                transition: 'transform 0.2s',
                                                '&:hover': { transform: 'scale(1.1)' }
                                            }}
                                        />
                                    ))}
                                </Stack>
                            </Box>

                            <Box>
                                <Typography variant="subtitle1" fontWeight={600} gutterBottom>Business Model & Features</Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Enable specialized modules based on your business type.</Typography>
                                <Grid container spacing={2}>
                                    {[
                                        { label: 'Retail (Walk-in)', value: 'retail' },
                                        { label: 'Wholesale (B2B)', value: 'wholesale' },
                                        { label: 'Bakery Café', value: 'cafe' },
                                        { label: 'Custom Cake Shop', value: 'custom' },
                                        { label: 'Cloud Kitchen', value: 'production' }
                                    ].map((model) => (
                                        <Grid size={{ xs: 6, md: 4 }} key={model.value}>
                                            <Paper
                                                variant="outlined"
                                                sx={{
                                                    p: 2,
                                                    cursor: 'pointer',
                                                    borderColor: primaryColor === '#10b981' ? '#10b981' : 'divider',
                                                    '&:hover': { bgcolor: '#f1f5f9' }
                                                }}
                                            >
                                                <Stack direction="row" spacing={1} alignItems="center">
                                                    <Switch size="small" defaultChecked={model.value === 'retail'} />
                                                    <Typography variant="body2" fontWeight={600}>{model.label}</Typography>
                                                </Stack>
                                            </Paper>
                                        </Grid>
                                    ))}
                                </Grid>
                            </Box>
                        </Stack>
                    </Paper>
                </Grid>

                {/* Location Management */}
                <Grid size={{ xs: 12 }}>
                    <Paper sx={{ p: 3, borderRadius: 4 }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                            <Typography variant="h6" fontWeight={700}>Branches & Locations</Typography>
                            <Button size="small" variant="contained" startIcon={<RotateCcw size={16} />}>Sync All Branches</Button>
                        </Stack>
                        <Divider sx={{ mb: 3 }} />
                        <Grid container spacing={2}>
                            {[
                                { name: 'Main Street Bakery', type: 'Hybrid', status: 'Online' },
                                { name: 'West End Production Hub', type: 'Production', status: 'Online' },
                                { name: 'Downtown Café', type: 'Café', status: 'Offline' },
                            ].map((loc, idx) => (
                                <Grid size={{ xs: 12, md: 4 }} key={idx}>
                                    <Paper variant="outlined" sx={{ p: 2 }}>
                                        <Typography variant="subtitle2" fontWeight={700}>{loc.name}</Typography>
                                        <Typography variant="caption" color="text.secondary" display="block">{loc.type}</Typography>
                                        <Chip
                                            label={loc.status}
                                            size="small"
                                            color={loc.status === 'Online' ? 'success' : 'default'}
                                            sx={{ mt: 1 }}
                                        />
                                    </Paper>
                                </Grid>
                            ))}
                        </Grid>
                    </Paper>
                </Grid>

                {/* Branding & Logo */}
                <Grid size={{ xs: 12 }}>
                    <Paper sx={{ p: 3, borderRadius: 4 }}>
                        <Typography variant="h6" fontWeight={700} gutterBottom>
                            Branding
                        </Typography>
                        <Divider sx={{ mb: 3 }} />

                        <Grid container spacing={4}>
                            <Grid size={{ xs: 12, sm: 4 }}>
                                <Typography variant="subtitle1" fontWeight={600} gutterBottom>Shop Logo</Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Upload your shop's logo for receipts and the sidebar.</Typography>
                                <Box
                                    sx={{
                                        width: '100%',
                                        height: 150,
                                        borderRadius: 2,
                                        border: '2px dashed #e2e8f0',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        overflow: 'hidden',
                                        bgcolor: '#f8fafc'
                                    }}
                                >
                                    {logoPreview ? (
                                        <img src={logoPreview} alt="Logo Preview" style={{ maxWidth: '100%', maxHeight: '100%' }} />
                                    ) : (
                                        <ImageIcon size={40} color="#94a3b8" />
                                    )}
                                </Box>
                                <Button
                                    variant="outlined"
                                    component="label"
                                    startIcon={<Upload size={18} />}
                                    fullWidth
                                    sx={{ mt: 2 }}
                                >
                                    Upload Logo
                                    <input type="file" hidden accept="image/*" onChange={handleLogoChange} />
                                </Button>
                            </Grid>

                            <Grid size={{ xs: 12, sm: 8 }}>
                                <Stack spacing={3}>
                                    <TextField
                                        fullWidth
                                        label="Shop Name"
                                        defaultValue="Bakery POS"
                                        variant="outlined"
                                    />
                                    <TextField
                                        fullWidth
                                        label="Shop Address"
                                        multiline
                                        rows={3}
                                        defaultValue="123 Bakery Street, Sweets Garden, City"
                                    />
                                    <Stack direction="row" spacing={2} justifyContent="flex-end">
                                        <Button variant="text" startIcon={<RotateCcw size={18} />}>Reset Defaults</Button>
                                        <Button variant="contained" startIcon={<Save size={18} />} sx={{ px: 4 }}>Save Changes</Button>
                                    </Stack>
                                </Stack>
                            </Grid>
                        </Grid>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default Settings;
