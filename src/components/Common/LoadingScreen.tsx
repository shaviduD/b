import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

const LoadingScreen = () => {
    return (
        <Box
            sx={{
                height: '100vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
            }}
        >
            <CircularProgress size={60} thickness={4} sx={{ color: '#7c2d12', mb: 2 }} />
            <Typography variant="h6" color="primary" fontWeight={600} sx={{ mt: 1 }}>
                Loading Bakery POS...
            </Typography>
            <Typography variant="body2" color="text.secondary">
                Please wait while we prepare your dashboard
            </Typography>
        </Box>
    );
};

export default LoadingScreen;
