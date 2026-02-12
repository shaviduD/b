import React, { useState } from 'react';
import {
    Grid,
    Box,
    Typography,
    Card,
    CardContent,
    CardMedia,
    Button,
    IconButton,
    TextField,
    InputAdornment,
    Divider,
    Stack,
    Chip,
    Paper,
    Tabs,
    Tab,
    Dialog,
    DialogTitle,
    DialogContent,
    Avatar,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
} from '@mui/material';
import {
    Search,
    Plus,
    Minus,
    Trash2,
    CreditCard,
    Banknote,
    Receipt,
    RotateCcw,
    User,
    Tag,
    Pause,
    Play,
    Split,
    Printer,
    Mail,
    FileText,
    Percent,
    ShoppingCart,
    Smartphone,
    Wallet
} from 'lucide-react';

const POS = () => {
    const [tabValue, setTabValue] = useState(0);
    const [cart, setCart] = useState<any[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [parkedOrders, setParkedOrders] = useState<any[]>([]);
    const [selectedCustomer, setSelectedCustomer] = useState<any>(null);
    const [discount, setDiscount] = useState<{ type: 'fixed' | 'percent', value: number } | null>(null);
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const [isParkedOrdersOpen, setIsParkedOrdersOpen] = useState(false);
    const [isCustomerSearchOpen, setIsCustomerSearchOpen] = useState(false);
    const [orderType, setOrderType] = useState<'retail' | 'wholesale' | 'custom'>('retail');

    const categories = ['All', 'Bread', 'Pastries', 'Cakes', 'Beverages', 'Savory'];

    const products = [
        { id: 1, name: 'Sourdough Bread', price: 6.50, category: 'Bread', unit: 'pcs', image: 'https://images.unsplash.com/photo-1585478259715-876a6a81fc08?w=200' },
        { id: 2, name: 'Butter Croissant', price: 3.25, category: 'Pastries', unit: 'pcs', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=200' },
        { id: 3, name: 'Artisan Flour', price: 2.50, category: 'Savory', unit: 'kg', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200' },
        { id: 4, name: 'Chocolate Cake', price: 25.00, category: 'Cakes', unit: 'pcs', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200' },
    ];

    const customers = [
        { id: 1, name: 'John Doe', phone: '555-0101', email: 'john@example.com', credit: 150 },
        { id: 2, name: 'Jane Smith', phone: '555-0102', email: 'jane@example.com', credit: 0 },
    ];

    const addToCart = (product: any) => {
        const existing = cart.find(item => item.id === product.id);
        if (existing) {
            setCart(cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + (product.unit === 'kg' ? 0.25 : 1) } : item));
        } else {
            setCart([...cart, { ...product, quantity: product.unit === 'kg' ? 0.25 : 1 }]);
        }
    };

    const removeFromCart = (id: number) => {
        setCart(cart.filter(item => item.id !== id));
    };

    const updateQuantity = (id: number, delta: number) => {
        setCart(cart.map(item => {
            if (item.id === id) {
                const newQty = Math.max(0, item.quantity + delta);
                if (newQty === 0) return null;
                return { ...item, quantity: newQty };
            }
            return item;
        }).filter(Boolean));
    };

    const parkOrder = () => {
        if (cart.length === 0) return;
        setParkedOrders([...parkedOrders, { id: Date.now(), items: cart, customer: selectedCustomer, time: new Date().toLocaleTimeString() }]);
        setCart([]);
        setSelectedCustomer(null);
    };

    const restoreParkedOrder = (order: any) => {
        setCart(order.items);
        setSelectedCustomer(order.customer);
        setParkedOrders(parkedOrders.filter(o => o.id !== order.id));
        setIsParkedOrdersOpen(false);
    };

    const calculateSubtotal = () => cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const calculateDiscount = () => {
        if (!discount) return 0;
        const sub = calculateSubtotal();
        return discount.type === 'percent' ? (sub * discount.value / 100) : discount.value;
    };

    const subtotal = calculateSubtotal();
    const discountAmount = calculateDiscount();
    const tax = (subtotal - discountAmount) * 0.08;
    const total = subtotal - discountAmount + tax;

    return (
        <Box sx={{ height: 'calc(100vh - 120px)', overflow: 'hidden' }}>
            <Grid container spacing={3} sx={{ height: '100%' }}>
                {/* Product Selection Area */}
                <Grid size={{ xs: 12, md: 7, lg: 8 }} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                        <TextField
                            fullWidth
                            variant="outlined"
                            placeholder="Search products or scan barcode..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search size={20} color="#64748b" />
                                    </InputAdornment>
                                ),
                                sx: { borderRadius: 3, bgcolor: '#fff' }
                            }}
                        />
                        <Paper variant="outlined" sx={{ display: 'flex', borderRadius: 3, overflow: 'hidden' }}>
                            {['retail', 'wholesale', 'custom'].map((type) => (
                                <Button
                                    key={type}
                                    onClick={() => setOrderType(type as any)}
                                    variant={orderType === type ? 'contained' : 'text'}
                                    sx={{ borderRadius: 0, px: 2, fontSize: '0.75rem' }}
                                >
                                    {type.toUpperCase()}
                                </Button>
                            ))}
                        </Paper>
                        <Button
                            variant="outlined"
                            startIcon={<Pause size={18} />}
                            onClick={() => setIsParkedOrdersOpen(true)}
                            sx={{ borderRadius: 3, px: 3 }}
                        >
                            Parked ({parkedOrders.length})
                        </Button>
                    </Stack>

                    <Box sx={{ mb: 2, borderBottom: 1, borderColor: 'divider' }}>
                        <Tabs
                            value={tabValue}
                            onChange={(_, v) => setTabValue(v)}
                            variant="scrollable"
                            scrollButtons="auto"
                            sx={{ '& .MuiTab-root': { fontWeight: 600, minWidth: 100 } }}
                        >
                            {categories.map((cat, i) => <Tab key={i} label={cat} />)}
                        </Tabs>
                    </Box>

                    <Box sx={{ flexGrow: 1, overflowY: 'auto', pr: 1 }}>
                        <Grid container spacing={2}>
                            {products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())).map((product) => (
                                <Grid size={{ xs: 6, sm: 4, lg: 3 }} key={product.id}>
                                    <Card
                                        sx={{
                                            cursor: 'pointer',
                                            transition: 'transform 0.2s',
                                            '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 }
                                        }}
                                        onClick={() => addToCart(product)}
                                    >
                                        <CardMedia
                                            component="img"
                                            height="120"
                                            image={product.image}
                                            alt={product.name}
                                        />
                                        <CardContent sx={{ p: 1.5 }}>
                                            <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5, height: 40, overflow: 'hidden' }}>
                                                {product.name}
                                            </Typography>
                                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                                <Typography variant="h6" color="primary" sx={{ fontWeight: 700 }}>
                                                    ${product.price.toFixed(2)}
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    per {product.unit}
                                                </Typography>
                                            </Stack>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>
                </Grid>

                {/* Cart Area */}
                <Grid size={{ xs: 12, md: 5, lg: 4 }} sx={{ height: '100%' }}>
                    <Paper sx={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden', borderRadius: 4, boxShadow: 3 }}>
                        {/* Customer Section */}
                        <Box sx={{ p: 2, bgcolor: selectedCustomer ? '#f0fdf4' : '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                            {selectedCustomer ? (
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Stack direction="row" spacing={1.5} alignItems="center">
                                        <Avatar sx={{ width: 32, height: 32, bgcolor: '#10b981' }}><User size={16} /></Avatar>
                                        <Box>
                                            <Typography variant="body2" fontWeight={700}>{selectedCustomer.name}</Typography>
                                            <Typography variant="caption" color="text.secondary">{selectedCustomer.phone}</Typography>
                                        </Box>
                                    </Stack>
                                    <IconButton size="small" onClick={() => setSelectedCustomer(null)}><RotateCcw size={16} /></IconButton>
                                </Stack>
                            ) : (
                                <Button
                                    fullWidth
                                    startIcon={<User size={18} />}
                                    onClick={() => setIsCustomerSearchOpen(true)}
                                    sx={{ justifyContent: 'flex-start', color: '#64748b' }}
                                >
                                    Select Customer (Optional)
                                </Button>
                            )}
                        </Box>

                        {/* Cart Items */}
                        <Box sx={{ flexGrow: 1, overflowY: 'auto', p: 2 }}>
                            {cart.length === 0 ? (
                                <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: 0.3 }}>
                                    <ShoppingCart size={64} />
                                    <Typography sx={{ mt: 2, fontWeight: 600 }}>Empty Cart</Typography>
                                </Box>
                            ) : (
                                <Stack spacing={2}>
                                    {cart.map((item) => (
                                        <Box key={item.id}>
                                            <Grid container spacing={1} alignItems="center">
                                                <Grid size={{ xs: 6 }}>
                                                    <Typography variant="body2" fontWeight={700}>{item.name}</Typography>
                                                    <Typography variant="caption" color="text.secondary">${item.price.toFixed(2)} / {item.unit}</Typography>
                                                </Grid>
                                                <Grid size={{ xs: 4 }}>
                                                    <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: '#f1f5f9', borderRadius: 2, justifyContent: 'center' }}>
                                                        <IconButton size="small" onClick={() => updateQuantity(item.id, -0.25)}><Minus size={14} /></IconButton>
                                                        <Typography sx={{ mx: 1, fontWeight: 800, minWidth: 20, textAlign: 'center' }}>{item.quantity}</Typography>
                                                        <IconButton size="small" onClick={() => updateQuantity(item.id, 0.25)}><Plus size={14} /></IconButton>
                                                    </Box>
                                                </Grid>
                                                <Grid size={{ xs: 2 }} sx={{ textAlign: 'right' }}>
                                                    <Typography variant="body2" fontWeight={800}>${(item.price * item.quantity).toFixed(2)}</Typography>
                                                </Grid>
                                            </Grid>
                                        </Box>
                                    ))}
                                </Stack>
                            )}
                        </Box>

                        {/* Summary Section */}
                        <Box sx={{ p: 2, bgcolor: '#fff', borderTop: '1px solid #e2e8f0' }}>
                            <Stack spacing={1} sx={{ mb: 2 }}>
                                <Stack direction="row" justifyContent="space-between">
                                    <Typography variant="body2" color="text.secondary">Subtotal</Typography>
                                    <Typography variant="body2" fontWeight={600}>${subtotal.toFixed(2)}</Typography>
                                </Stack>
                                {discount && (
                                    <Stack direction="row" justifyContent="space-between" sx={{ color: '#ef4444' }}>
                                        <Typography variant="body2">Discount ({discount.value}{discount.type === 'percent' ? '%' : ''})</Typography>
                                        <Typography variant="body2" fontWeight={600}>-${discountAmount.toFixed(2)}</Typography>
                                    </Stack>
                                )}
                                <Stack direction="row" justifyContent="space-between">
                                    <Typography variant="body2" color="text.secondary">Tax (8%)</Typography>
                                    <Typography variant="body2" fontWeight={600}>${tax.toFixed(2)}</Typography>
                                </Stack>
                                <Divider />
                                <Stack direction="row" justifyContent="space-between">
                                    <Typography variant="h5" fontWeight={900}>Total</Typography>
                                    <Typography variant="h5" fontWeight={900} color="primary">${total.toFixed(2)}</Typography>
                                </Stack>
                            </Stack>

                            <Grid container spacing={1}>
                                <Grid size={{ xs: 4 }}>
                                    <Button fullWidth variant="outlined" onClick={parkOrder} startIcon={<Pause size={18} />}>Park</Button>
                                </Grid>
                                <Grid size={{ xs: 4 }}>
                                    <Button fullWidth variant="outlined" onClick={() => setDiscount({ type: 'percent', value: 10 })} startIcon={<Tag size={18} />}>Disc.</Button>
                                </Grid>
                                <Grid size={{ xs: 4 }}>
                                    <Button fullWidth variant="outlined" startIcon={<Split size={18} />}>Split</Button>
                                </Grid>
                                <Grid size={{ xs: 12 }}>
                                    <Button
                                        fullWidth
                                        variant="contained"
                                        size="large"
                                        startIcon={<CreditCard size={20} />}
                                        onClick={() => setIsCheckoutOpen(true)}
                                        sx={{ py: 2, mt: 1, fontWeight: 900, borderRadius: 3 }}
                                        disabled={cart.length === 0}
                                    >
                                        Proceed to Payment
                                    </Button>
                                </Grid>
                            </Grid>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>

            {/* Checkout Dialog */}
            <Dialog open={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} maxWidth="sm" fullWidth>
                <DialogTitle sx={{ fontWeight: 800 }}>Complete Payment</DialogTitle>
                <DialogContent>
                    <Box sx={{ mb: 3, p: 2, bgcolor: '#f8fafc', borderRadius: 2 }}>
                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Typography color="text.secondary">Payable Amount:</Typography>
                            <Typography variant="h5" fontWeight={900}>${total.toFixed(2)}</Typography>
                        </Stack>
                        {selectedCustomer && (
                            <Typography variant="caption" color="success.main">Customer: {selectedCustomer.name}</Typography>
                        )}
                    </Box>

                    <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700 }}>Select Payment Method</Typography>
                    <Grid container spacing={2}>
                        {[
                            { label: 'Cash', icon: <Banknote size={24} />, color: '#10b981' },
                            { label: 'Credit Card', icon: <CreditCard size={24} />, color: '#3b82f6' },
                            { label: 'Mobile Wallet', icon: <Smartphone size={24} />, color: '#8b5cf6' },
                            { label: 'On Account (B2B)', icon: <FileText size={24} />, color: '#64748b', disabled: orderType !== 'wholesale' },
                            { label: 'Gift Card', icon: <Wallet size={24} />, color: '#f59e0b' },
                        ].map((m) => (
                            <Grid size={{ xs: 6 }} key={m.label}>
                                <Paper
                                    variant="outlined"
                                    sx={{
                                        p: 2,
                                        textAlign: 'center',
                                        cursor: m.disabled ? 'not-allowed' : 'pointer',
                                        opacity: m.disabled ? 0.5 : 1,
                                        '&:hover': { bgcolor: m.disabled ? '#fff' : '#f1f5f9', borderColor: m.disabled ? 'divider' : m.color },
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        gap: 1
                                    }}
                                    onClick={async () => {
                                        if (m.disabled) return;

                                        try {
                                            const orderData = {
                                                totalAmount: total,
                                                paymentMethod: m.label,
                                                orderType: orderType,
                                                customerId: selectedCustomer?.id || null,
                                                userId: 1, // Placeholder for logged in user
                                                locationId: 1, // Placeholder for current branch
                                                items: cart.map(item => ({
                                                    productId: item.id,
                                                    quantity: item.quantity,
                                                    price: item.price
                                                }))
                                            };

                                            const response = await fetch('http://localhost:5000/api/orders', {
                                                method: 'POST',
                                                headers: { 'Content-Type': 'application/json' },
                                                body: JSON.stringify(orderData)
                                            });

                                            if (response.ok) {
                                                alert(`${m.label} Payment Successful! Printing Receipt...`);
                                                setIsCheckoutOpen(false);
                                                setCart([]);
                                                setSelectedCustomer(null);
                                                setDiscount(null);
                                            } else {
                                                alert('Failed to process order. Please check inventory.');
                                            }
                                        } catch (error) {
                                            console.error('Checkout error:', error);
                                            alert('Server error during checkout.');
                                        }
                                    }}
                                >
                                    <Box sx={{ color: m.color }}>{m.icon}</Box>
                                    <Typography variant="caption" fontWeight={700}>{m.label}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>

                    <Box sx={{ mt: 4 }}>
                        <Button fullWidth variant="contained" color="secondary" startIcon={<Printer size={18} />}>
                            Print Template Receipt
                        </Button>
                    </Box>
                </DialogContent>
            </Dialog>

            {/* Parked Orders Dialog */}
            <Dialog open={isParkedOrdersOpen} onClose={() => setIsParkedOrdersOpen(false)}>
                <DialogTitle>Parked Transactions</DialogTitle>
                <DialogContent dividers>
                    {parkedOrders.length === 0 ? (
                        <Typography>No parked orders.</Typography>
                    ) : (
                        <List>
                            {parkedOrders.map((order) => (
                                <ListItem key={order.id} disablePadding sx={{ mb: 1 }}>
                                    <ListItemButton onClick={() => restoreParkedOrder(order)} sx={{ borderRadius: 2, border: '1px solid #e2e8f0' }}>
                                        <ListItemIcon><Play size={20} /></ListItemIcon>
                                        <ListItemText
                                            primary={`Order #${order.id.toString().slice(-4)} - ${order.time}`}
                                            secondary={`${order.items.length} items - ${order.customer?.name || 'Guest'}`}
                                        />
                                    </ListItemButton>
                                </ListItem>
                            ))}
                        </List>
                    )}
                </DialogContent>
            </Dialog>

            {/* Customer Search Dialog */}
            <Dialog open={isCustomerSearchOpen} onClose={() => setIsCustomerSearchOpen(false)} maxWidth="xs" fullWidth>
                <DialogTitle>Select Customer</DialogTitle>
                <DialogContent>
                    <TextField fullWidth placeholder="Search by name or phone..." size="small" sx={{ mb: 2, mt: 1 }} />
                    <List>
                        {customers.map((c) => (
                            <ListItem key={c.id} disablePadding>
                                <ListItemButton onClick={() => { setSelectedCustomer(c); setIsCustomerSearchOpen(false); }}>
                                    <ListItemText primary={c.name} secondary={c.phone} />
                                    {c.credit > 0 && <Chip label={`Credit: $${c.credit}`} size="small" color="info" />}
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>
                </DialogContent>
            </Dialog>
        </Box>
    );
};

export default POS;
