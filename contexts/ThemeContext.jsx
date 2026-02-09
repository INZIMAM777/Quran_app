import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LightColors, DarkColors } from '../constants/Colors';

const ThemeContext = createContext();

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider');
    }
    return context;
};

export const ThemeProvider = ({ children }) => {
    const systemColorScheme = useColorScheme();
    const [themeMode, setThemeMode] = useState('auto'); // 'light', 'dark', 'auto'
    const [isLoading, setIsLoading] = useState(true);

    // Determine actual theme based on mode
    const getActiveTheme = () => {
        if (themeMode === 'auto') {
            return systemColorScheme === 'dark' ? 'dark' : 'light';
        }
        return themeMode;
    };

    const activeTheme = getActiveTheme();
    const colors = activeTheme === 'dark' ? DarkColors : LightColors;

    // Load saved theme preference
    useEffect(() => {
        loadThemePreference();
    }, []);

    const loadThemePreference = async () => {
        try {
            const savedTheme = await AsyncStorage.getItem('themeMode');
            if (savedTheme) {
                setThemeMode(savedTheme);
            }
        } catch (error) {
            console.error('Error loading theme preference:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const setTheme = async (mode) => {
        try {
            setThemeMode(mode);
            await AsyncStorage.setItem('themeMode', mode);
        } catch (error) {
            console.error('Error saving theme preference:', error);
        }
    };

    const value = {
        themeMode,
        activeTheme,
        colors,
        isDark: activeTheme === 'dark',
        isLight: activeTheme === 'light',
        setTheme,
        isLoading,
    };

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
};

export default ThemeContext;
