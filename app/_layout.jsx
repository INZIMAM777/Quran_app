import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ThemeProvider } from '../contexts/ThemeContext';

import { SettingsProvider } from '../contexts/SettingsContext';

import { AudioProvider } from '../contexts/AudioContext';

import { BookmarkProvider } from '../contexts/BookmarkContext';

import { LastReadProvider } from '../contexts/LastReadContext';

export default function RootLayout() {
    return (
        <SettingsProvider>
            <ThemeProvider>
                <BookmarkProvider>
                    <LastReadProvider>
                        <AudioProvider>
                            <StatusBar style="auto" />
                            <Stack screenOptions={{ headerShown: false }}>
                                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                            </Stack>
                        </AudioProvider>
                    </LastReadProvider>
                </BookmarkProvider>
            </ThemeProvider>
        </SettingsProvider>
    );
}
