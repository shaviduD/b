import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
    Box,
    Drawer,
    AppBar,
    Toolbar,
    List,
    Typography,
    Divider,
    IconButton,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Avatar,
    Menu,
    MenuItem,
    Stack,
    Paper,
} from '@mui/material';
import { useSettings } from '../../utils/SettingsContext';
import {
    Menu as MenuIcon,
    LayoutDashboard,
    ShoppingCart,
    Package,
    Users,
    UserCheck,
    BarChart3,
    Settings,
    LogOut,
    ChevronLeft,
    ChefHat,
} from 'lucide-react';

const drawerWidth = 260;

const MainLayout = () => {
    const { mode, logo } = useSettings();
    const [open, setOpen] = useState(true);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const navigate = useNavigate();
    const location = useLocation();

    const handleDrawerToggle = () => {
        setOpen(!open);
    };

    const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleProfileMenuClose = () => {
        setAnchorEl(null);
    };

    const menuItems = [
        { text: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
        { text: 'Point of Sale', icon: <ShoppingCart size={20} />, path: '/pos' },
        { text: 'Production', icon: <ChefHat size={20} />, path: '/production' },
        { text: 'Inventory', icon: <Package size={20} />, path: '/inventory' },
        { text: 'Customers', icon: <Users size={20} />, path: '/customers' },
        { text: 'Employees', icon: <UserCheck size={20} />, path: '/employees' },
        { text: 'Reports', icon: <BarChart3 size={20} />, path: '/reports' },
        { text: 'Settings', icon: <Settings size={20} />, path: '/settings' },
    ];

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh' }}>
            <AppBar
                position="fixed"
                sx={{
                    zIndex: (theme) => theme.zIndex.drawer + 1,
                    backgroundColor: mode === 'light' ? '#fff' : '#1e293b',
                    color: mode === 'light' ? '#334155' : '#fff',
                    boxShadow: 'none',
                    borderBottom: `1px solid ${mode === 'light' ? '#f1f5f9' : '#334155'}`,
                    width: open ? `calc(100% - ${drawerWidth}px)` : '100%',
                    ml: open ? `${drawerWidth}px` : 0,
                    transition: (theme) =>
                        theme.transitions.create(['width', 'margin'], {
                            easing: theme.transitions.easing.sharp,
                            duration: theme.transitions.duration.leavingScreen,
                        }),
                }}
            >
                <Toolbar>
                    <IconButton
                        color="inherit"
                        aria-label="open drawer"
                        onClick={handleDrawerToggle}
                        edge="start"
                        sx={{ mr: 2 }}
                    >
                        {open ? <ChevronLeft /> : <MenuIcon size={24} />}
                    </IconButton>

                    <Stack direction="row" spacing={2} alignItems="center">
                        <Paper
                            variant="outlined"
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                px: 1.5,
                                py: 0.5,
                                borderRadius: 10,
                                bgcolor: mode === 'light' ? '#f8fafc' : '#0f172a',
                                borderColor: 'divider'
                            }}
                        >
                            <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#10b981', mr: 1 }} />
                            <Typography variant="caption" fontWeight={700}>Main Street Branch</Typography>
                        </Paper>
                        <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 700 }}>
                            {menuItems.find(item => item.path === location.pathname)?.text || 'Bakery POS'}
                        </Typography>
                    </Stack>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Typography variant="body2" sx={{ color: '#64748b' }}>
                            Admin User
                        </Typography>
                        <IconButton onClick={handleProfileMenuOpen} sx={{ p: 0 }}>
                            <Avatar sx={{ bgcolor: '#7c2d12', width: 35, height: 35 }}>A</Avatar>
                        </IconButton>
                    </Box>
                    <Menu
                        anchorEl={anchorEl}
                        open={Boolean(anchorEl)}
                        onClose={handleProfileMenuClose}
                        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                    >
                        <MenuItem onClick={handleProfileMenuClose}>Profile</MenuItem>
                        <MenuItem onClick={handleProfileMenuClose}>Account Settings</MenuItem>
                        <Divider />
                        <MenuItem onClick={() => navigate('/login')} sx={{ color: 'error.main' }}>
                            <ListItemIcon>
                                <LogOut size={18} color="#ef4444" />
                            </ListItemIcon>
                            Logout
                        </MenuItem>
                    </Menu>
                </Toolbar>
            </AppBar>

            <Drawer
                variant="permanent"
                open={open}
                sx={{
                    width: open ? drawerWidth : 0,
                    flexShrink: 0,
                    '& .MuiDrawer-paper': {
                        width: drawerWidth,
                        boxSizing: 'border-box',
                        backgroundColor: mode === 'light' ? '#fff' : '#0f172a',
                        borderRight: `1px solid ${mode === 'light' ? '#f1f5f9' : '#1e293b'}`,
                        transition: (theme) =>
                            theme.transitions.create('width', {
                                easing: theme.transitions.easing.sharp,
                                duration: theme.transitions.duration.enteringScreen,
                            }),
                        overflowX: 'hidden',
                        ...(!open && {
                            width: 0,
                        }),
                    },
                }}
            >
                <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    {logo ? (
                        <Box component="img" src={logo} sx={{ width: 32, height: 32, objectFit: 'contain' }} />
                    ) : (
                        <Box
                            sx={{
                                width: 32,
                                height: 32,
                                borderRadius: 1,
                                bgcolor: 'primary.main',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <ShoppingCart size={20} color="#fff" />
                        </Box>
                    )}
                    <Typography variant="h6" sx={{ fontWeight: 800, color: mode === 'light' ? '#1e293b' : '#fff', letterSpacing: -0.5 }}>
                        BAKERY <span style={{ color: 'primary.main' }}>POS</span>
                    </Typography>
                </Box>
                <Divider sx={{ mx: 2, mb: 2 }} />
                <List sx={{ px: 2 }}>
                    {menuItems.map((item) => (
                        <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
                            <ListItemButton
                                onClick={() => navigate(item.path)}
                                selected={location.pathname === item.path}
                                sx={{
                                    borderRadius: 2,
                                    '&.Mui-selected': {
                                        bgcolor: `${mode === 'light' ? '#7c2d1210' : '#ffffff10'}`,
                                        color: mode === 'light' ? 'primary.main' : '#fff',
                                        '&:hover': { bgcolor: `${mode === 'light' ? '#7c2d1215' : '#ffffff15'}` },
                                        '& .MuiListItemIcon-root': { color: mode === 'light' ? 'primary.main' : '#fff' },
                                    },
                                }}
                            >
                                <ListItemIcon sx={{ minWidth: 40, color: mode === 'light' ? '#64748b' : '#94a3b8' }}>
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText
                                    primary={item.text}
                                    primaryTypographyProps={{ fontSize: 14, fontWeight: 500 }}
                                />
                            </ListItemButton>
                        </ListItem>
                    ))}
                </List>
            </Drawer>

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    mt: 8,
                    backgroundColor: '#f8fafc',
                    minHeight: '100vh',
                }}
            >
                <Outlet />
            </Box>
        </Box>
    );
};

export default MainLayout;
