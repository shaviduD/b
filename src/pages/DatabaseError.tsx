import React from 'react';
import { Box, Typography, Button, Paper, Container } from '@mui/material';
import { Database, AlertTriangle, RefreshCcw } from 'lucide-react';

const DatabaseError = () => {
    const handleRetry = () => {
        window.location.href = '/';
    };

    return (
        <Container maxWidth="sm">
            <Box
                sx={{
                    height: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                }}
            >
                <Paper
                    elevation={0}
                    sx={{
                        p: 6,
                        borderRadius: 8,
                        background: 'rgba(239, 68, 68, 0.05)',
                        border: '1px solid rgba(239, 68, 68, 0.1)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                    }}
                >
                    <Box
                        sx={{
                            width: 80,
                            height: 80,
                            borderRadius: '50%',
                            bgcolor: '#fee2e2',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mb: 4,
                            color: '#ef4444'
                        }}
                    >
                        <Database size={40} />
                    </Box>

                    <Typography variant="h4" fontWeight={800} gutterBottom sx={{ color: '#1e293b' }}>
                        Database Connection Failed
                    </Typography>

                    <Typography variant="body1" sx={{ color: '#64748b', mb: 4 }}>
                        We're having trouble connecting to the bakery database. This could be due to a server maintenance or a temporary network issue.
                    </Typography>

                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', bgcolor: '#fff', p: 2, borderRadius: 2, mb: 4, width: '100%' }}>
                        <AlertTriangle size={20} color="#f59e0b" />
                        <Typography variant="caption" sx={{ color: '#92400e', textAlign: 'left' }}>
                            Error: Could not establish a connection to MySQL at localhost:3306.
                        </Typography>
                    </Box>

                    <Button
                        variant="contained"
                        size="large"
                        startIcon={<RefreshCcw size={20} />}
                        onClick={handleRetry}
                        sx={{
                            bgcolor: '#ef4444',
                            '&:hover': { bgcolor: '#dc2626' },
                            py: 1.5,
                            px: 4,
                            borderRadius: 3,
                            boxShadow: '0 10px 15px -3px rgba(239, 68, 68, 0.4)'
                        }}
                    >
                        Retry Connection
                    </Button>
                </Paper>

                <Typography variant="caption" sx={{ mt: 4, color: '#94a3b8' }}>
                    Bakery POS v1.0 • System Health Monitor
                </Typography>
            </Box>
        </Container>
    );
};

export default DatabaseError;
