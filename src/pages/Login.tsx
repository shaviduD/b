import React, { useState } from 'react';
import {
    Box,
    Typography,
    TextField,
    Button,
    Paper,
    Stack,
    IconButton,
    InputAdornment,
    Divider,
} from '@mui/material';
import { Eye, EyeOff, Lock, Mail, ShoppingCart } from 'lucide-react';

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <Box
            sx={{
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #7c2d12 0%, #44403c 100%)',
            }}
        >
            <Paper
                sx={{
                    p: 5,
                    width: '100%',
                    maxWidth: 450,
                    borderRadius: 4,
                    boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                }}
            >
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                    <Box
                        sx={{
                            display: 'inline-flex',
                            p: 2,
                            borderRadius: 3,
                            bgcolor: '#7c2d1210',
                            color: '#7c2d12',
                            mb: 2,
                        }}
                    >
                        <ShoppingCart size={32} />
                    </Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e293b', mb: 1 }}>
                        Bakery POS
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Sign in to your account to continue
                    </Typography>
                </Box>

                <Stack spacing={3}>
                    <TextField
                        fullWidth
                        label="Email Address"
                        placeholder="admin@bakery.com"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Mail size={18} color="#64748b" />
                                </InputAdornment>
                            ),
                        }}
                    />
                    <TextField
                        fullWidth
                        label="Password"
                        type={showPassword ? 'text' : 'password'}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Lock size={18} color="#64748b" />
                                </InputAdornment>
                            ),
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                    />

                    <Box sx={{ textAlign: 'right' }}>
                        <Typography variant="body2" color="primary" sx={{ cursor: 'pointer', fontWeight: 600 }}>
                            Forgot password?
                        </Typography>
                    </Box>

                    <Button
                        variant="contained"
                        size="large"
                        sx={{
                            py: 2,
                            fontSize: 16,
                            fontWeight: 800,
                            bgcolor: '#7c2d12',
                            '&:hover': { bgcolor: '#5f210b' },
                        }}
                        onClick={() => window.location.href = '/'}
                    >
                        Sign In
                    </Button>
                </Stack>

                <Box sx={{ mt: 4 }}>
                    <Divider>
                        <Typography variant="caption" color="text.secondary">OR USE PIN</Typography>
                    </Divider>
                    <Button
                        fullWidth
                        variant="outlined"
                        size="large"
                        sx={{ mt: 2, py: 1.5, fontWeight: 700 }}
                    >
                        Terminal Login (PIN)
                    </Button>
                </Box>
            </Paper>
        </Box>
    );
};

export default Login;
