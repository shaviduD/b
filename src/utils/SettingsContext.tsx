import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';

type ThemeMode = 'light' | 'dark';
type PrimaryColor = string;

interface SettingsContextType {
    mode: ThemeMode;
    primaryColor: PrimaryColor;
    logo: string;
    toggleMode: () => void;
    setPrimaryColor: (color: PrimaryColor) => void;
    setLogo: (logo: string) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const useSettings = () => {
    const context = useContext(SettingsContext);
    if (!context) throw new Error('useSettings must be used within a SettingsProvider');
    return context;
};

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [mode, setMode] = useState<ThemeMode>(() =>
        (localStorage.getItem('themeMode') as ThemeMode) || 'light'
    );
    const [primaryColor, setPrimaryColor] = useState<PrimaryColor>(() =>
        localStorage.getItem('primaryColor') || '#7c2d12'
    );
    const [logo, setLogo] = useState<string>(() =>
        localStorage.getItem('siteLogo') || ''
    );

    useEffect(() => {
        localStorage.setItem('themeMode', mode);
        localStorage.setItem('primaryColor', primaryColor);
        localStorage.setItem('siteLogo', logo);
    }, [mode, primaryColor, logo]);

    const toggleMode = () => setMode(prev => prev === 'light' ? 'dark' : 'light');

    const theme = useMemo(() => createTheme({
        palette: {
            mode,
            primary: {
                main: primaryColor,
            },
            secondary: {
                main: '#f59e0b',
            },
            background: {
                default: mode === 'light' ? '#f8fafc' : '#0f172a',
                paper: mode === 'light' ? '#ffffff' : '#1e293b',
            },
        },
        typography: {
            fontFamily: '"Outfit", "Roboto", "Helvetica", "Arial", sans-serif',
            h1: { fontWeight: 700 },
            h2: { fontWeight: 700 },
            button: { textTransform: 'none', fontWeight: 600 },
        },
        shape: {
            borderRadius: 12,
        },
        components: {
            MuiButton: {
                styleOverrides: {
                    root: {
                        borderRadius: 10,
                        padding: '8px 20px',
                        boxShadow: 'none',
                    },
                },
            },
            MuiPaper: {
                styleOverrides: {
                    root: {
                        backgroundImage: 'none',
                    },
                },
            },
        },
    }), [mode, primaryColor]);

    return (
        <SettingsContext.Provider value={{ mode, primaryColor, logo, toggleMode, setPrimaryColor, setLogo }}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {children}
            </ThemeProvider>
        </SettingsContext.Provider>
    );
};
