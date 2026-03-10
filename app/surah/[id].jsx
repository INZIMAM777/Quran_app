import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { useState, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';
import { useSettings } from '../../contexts/SettingsContext';
import { useAudio } from '../../contexts/AudioContext';
import { useBookmarks } from '../../contexts/BookmarkContext';
import { useLastRead } from '../../contexts/LastReadContext';
import { getSurahWithTranslation } from '../../services/api';
import AyahCard from '../../components/reading/AyahCard';
import BismillahHeader from '../../components/reading/BismillahHeader';
import { Spacing } from '../../constants/Layout';
import { FontSizes } from '../../constants/Fonts';
import { useReadingProgress } from '../../hooks/useReadingProgress';
import Logo from '../../components/common/Logo';

export default function SurahReadingScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { colors } = useTheme();
    const { settings } = useSettings();
    const { playAyah, playSurah, currentAyah, isPlaying, stopAudio } = useAudio();
    const { isBookmarked, toggleBookmark, bookmarks } = useBookmarks();
    const { saveLastRead } = useLastRead();
    const [surah, setSurah] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const { flatListRef, onViewableItemsChanged, viewabilityConfig, scrollToAyah } = useReadingProgress(surah);
    const params = useLocalSearchParams();

    useEffect(() => {
        if (id && id !== 'undefined') {
            loadSurah();
        }
    }, [id]);

    useEffect(() => {
        if (surah && params.ayah && !loading) {
            const ayahNum = Number(params.ayah);
            if (!isNaN(ayahNum)) {
                // Short delay to allow render
                const timer = setTimeout(() => {
                    if (flatListRef.current) {
                        scrollToAyah(ayahNum - 1, true);
                    }
                }, 600);
                return () => clearTimeout(timer);
            }
        }
    }, [surah?.number, params.ayah, loading]);

    const loadSurah = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getSurahWithTranslation(id);
            setSurah(data);
            // Progress is now managed by useReadingProgress hook automatically
        } catch (err) {
            setError('Failed to load Surah. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const navigateToNextSurah = () => {
        if (surah && surah.number < 114) {
            router.replace(`/surah/${surah.number + 1}`);
        }
    };

    const renderHeader = () => (
        <View style={[styles.header, { borderBottomColor: colors.border }]}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
            </TouchableOpacity>

            <View style={styles.headerTitleContainer}>
                {surah && (
                    <>
                        <Text style={[styles.headerTitleEnglish, { color: colors.textPrimary }]}>
                            {surah.englishName}
                        </Text>
                        <Text style={[styles.headerTitleArabic, { color: colors.textSecondary }]}>
                            {surah.name}
                        </Text>
                    </>
                )}
            </View>

            <TouchableOpacity
                style={styles.optionsButton}
                disabled={!surah}
                onPress={() => {
                    if (surah) {
                        isPlaying ? stopAudio() : playSurah(surah.ayahs);
                    }
                }}
            >
                <Ionicons
                    name={isPlaying ? "stop-circle" : "play-circle"}
                    size={28}
                    color={colors.primary}
                />
            </TouchableOpacity>
        </View>
    );

    if (loading) {
        return (
            <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
                <Stack.Screen options={{ headerShown: false }} />
                {renderHeader()}
                <View style={styles.centerContent}>
                    <Logo size={100} />
                    <View style={{ height: Spacing.xl }} />
                    <ActivityIndicator size="large" color={colors.primary} />
                </View>
            </SafeAreaView>
        );
    }

    if (error) {
        return (
            <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
                <Stack.Screen options={{ headerShown: false }} />
                {renderHeader()}
                <View style={styles.centerContent}>
                    <Text style={[styles.errorText, { color: colors.error }]}>{error}</Text>
                    <TouchableOpacity onPress={loadSurah} style={styles.retryButton}>
                        <Text style={[styles.retryText, { color: colors.primary }]}>Retry</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
            <Stack.Screen options={{ headerShown: false }} />
            {renderHeader()}

            <FlatList
                ref={flatListRef}
                data={surah?.ayahs}
                renderItem={({ item }) => (
                    <AyahCard
                        ayah={item}
                        showTranslation={settings.showTranslation}
                        fontSize={settings.fontSize}
                        isPlaying={isPlaying && currentAyah?.number === item.number}
                        isBookmarked={isBookmarked(surah.number, item.numberInSurah)}
                        onPlay={() => playAyah(item)}
                        onBookmark={() => toggleBookmark({
                            surahNumber: surah.number,
                            ayahNumber: item.numberInSurah,
                            surahName: surah.englishName,
                            arabicPreview: item.text.substring(0, 50) + '...',
                            text: item.text,
                            translation: item.translation,
                            displayTitle: `Surah ${surah.number}:${item.numberInSurah}`,
                            origin: 'reading',
                            type: 'surah',
                            juz: item.juz,
                            page: item.page,
                            ruku: item.ruku,
                            hizb: Math.ceil(item.hizbQuarter / 4)
                        })}
                    />
                )}
                onViewableItemsChanged={onViewableItemsChanged}
                viewabilityConfig={viewabilityConfig}
                getItemLayout={(data, index) => (
                    { length: 150, offset: 150 * index, index } // Estimate height for faster scrolling
                )}
                ListHeaderComponent={() =>
                    surah && surah.number !== 1 && surah.number !== 9 ? <BismillahHeader /> : null
                }
                ListFooterComponent={() =>
                    surah && surah.number < 114 ? (
                        <TouchableOpacity
                            style={[styles.nextButton, { backgroundColor: colors.primary + '10', borderColor: colors.primary }]}
                            onPress={navigateToNextSurah}
                        >
                            <Text style={[styles.nextButtonText, { color: colors.primary }]}>
                                Next: Surah {surah.number + 1}
                            </Text>
                            <Ionicons name="arrow-forward" size={20} color={colors.primary} />
                        </TouchableOpacity>
                    ) : null
                }
                keyExtractor={(item) => item.number.toString()}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderBottomWidth: 1,
        height: 60,
    },
    backButton: {
        padding: Spacing.sm,
    },
    headerTitleContainer: {
        flex: 1,
        alignItems: 'center',
    },
    headerTitleEnglish: {
        fontSize: FontSizes.heading2,
        fontWeight: '900',
        letterSpacing: -0.5,
    },
    headerTitleArabic: {
        fontSize: FontSizes.body,
        fontWeight: '600',
        opacity: 0.8,
    },
    optionsButton: {
        padding: Spacing.sm,
    },
    centerContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    listContent: {
        paddingBottom: Spacing.xl,
    },
    errorText: {
        marginBottom: Spacing.md,
    },
    retryButton: {
        padding: Spacing.md,
    },
    retryText: {
        fontWeight: 'bold',
    },
    nextButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        margin: Spacing.lg,
        padding: Spacing.md,
        borderRadius: 12,
        borderWidth: 1,
        borderStyle: 'dashed',
    },
    nextButtonText: {
        fontSize: FontSizes.bodyLarge,
        fontWeight: 'bold',
        marginRight: Spacing.sm,
    },
});
