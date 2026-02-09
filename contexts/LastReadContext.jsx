import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LastReadContext = createContext();

export const useLastRead = () => {
    const context = useContext(LastReadContext);
    if (!context) {
        throw new Error('useLastRead must be used within LastReadProvider');
    }
    return context;
};

export const LastReadProvider = ({ children }) => {
    const [lastRead, setLastRead] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadLastRead();
    }, []);

    const loadLastRead = async () => {
        try {
            const saved = await AsyncStorage.getItem('lastReadPosition');
            if (saved) {
                setLastRead(JSON.parse(saved));
            }
        } catch (error) {
            console.error('Error loading last read:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const saveLastRead = async (surahNumber, surahName, ayahNumber = 1) => {
        try {
            const position = {
                surahNumber,
                surahName,
                ayahNumber,
                timestamp: new Date().toISOString(),
            };
            setLastRead(position);
            await AsyncStorage.setItem('lastReadPosition', JSON.stringify(position));
        } catch (error) {
            console.error('Error saving last read:', error);
        }
    };

    return (
        <LastReadContext.Provider value={{ lastRead, saveLastRead, isLoading }}>
            {children}
        </LastReadContext.Provider>
    );
};

export default LastReadContext;
