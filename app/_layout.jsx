import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ThemeProvider } from '../contexts/ThemeContext';
import { useFonts } from 'expo-font';

import { SettingsProvider } from '../contexts/SettingsContext';

import { AudioProvider } from '../contexts/AudioContext';

import { BookmarkProvider } from '../contexts/BookmarkContext';

import { LastReadProvider } from '../contexts/LastReadContext';

export default function RootLayout() {
    const [fontsLoaded] = useFonts({
        'IndoPak': require('../assets/fonts/pdms-saleem-quranfont.ttf'),
        'NotoNastaliq': require('../assets/fonts/NotoNastaliqUrdu.ttf'),
        'AmiriQuran': require('../assets/fonts/AmiriQuran.ttf'),
        'Amiri': require('../assets/fonts/Amiri-Regular.ttf'),
        'Scheherazade': require('../assets/fonts/ScheherazadeNew-Regular.ttf'),
    });

    if (!fontsLoaded) {
        return null;
    }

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
