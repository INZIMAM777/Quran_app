import React, { useState, useEffect, useMemo, useRef, memo, useCallback } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity, Modal, FlatList, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { PinchGestureHandler, State, GestureHandlerRootView } from 'react-native-gesture-handler';
import { useTheme } from '../../contexts/ThemeContext';
import { useSettings } from '../../contexts/SettingsContext';
import { useLastRead } from '../../contexts/LastReadContext';
import { useAudio } from '../../contexts/AudioContext';
import { getSurahWithTranslation, getAllSurahs } from '../../services/api';
import { Spacing } from '../../constants/Layout';
import { FontSizes, QURAN_FONTS } from '../../constants/Fonts';

// Component to render a single Surah block within the list
// Use memo to prevent re-renders of inactive Surahs during audio playback
const SurahBlock = memo(({ item, fontSize, arabicFont, onAyahPress, currentAyahNumber }) => {
    const { colors, isDark } = useTheme();

    // Determine if this Surah contains the currently playing Ayah
    const isSurahActive = currentAyahNumber && item.ayahs && item.ayahs.some(a => a.number === currentAyahNumber);

    // Dynamic Colors
    const bannerBg = isDark ? colors.surfaceVariant : '#e8f5e9';
    const bannerBorder = isDark ? colors.primary : '#1b4332';
    const bannerText = isDark ? colors.primary : '#1b4332';
    const markerColor = isDark ? colors.accent : '#1b4332';

    return (
        <View style={styles.surahBlock}>
            {/* Surah Header / Banner */}
            <View style={styles.headerSection}>
                <View style={[styles.surahBanner, { backgroundColor: bannerBg, borderColor: bannerBorder }]}>
                    <View style={[styles.surahBannerInner, { borderColor: bannerBorder }]}>
                        <Text style={[styles.surahBannerText, { color: bannerText, fontFamily: arabicFont }]}>
                            سُورَةُ {item.name.replace('سُورَةُ ', '')}
                        </Text>
                        <Text style={[styles.surahBannerSub, { color: isDark ? colors.textSecondary : '#2d6a4f' }]}>
                            {item.englishName} • {item.ayahs.length} Ayahs
                        </Text>
                    </View>
                </View>

                {/* Bismillah (skip for Surah 1 Al-Fatiha and Surah 9 At-Tawbah) */}
                {item.number !== 1 && item.number !== 9 && (
                    <Text style={[styles.bismillahText, { fontSize: fontSize * 0.9, color: colors.textPrimary, fontFamily: arabicFont }]}>
                        بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                    </Text>
                )}
            </View>

            {/* Ayahs Text Paragraph */}
            <View style={styles.textContainer}>
                {/* Use a single Text node for continuous flow */}
                <Text style={[styles.arabicText, {
                    fontSize,
                    lineHeight: fontSize * ((QURAN_FONTS.find(f => f.id === arabicFont) || QURAN_FONTS[0]).lineHeightMultiplier),
                    textAlign: 'justify',
                    fontFamily: arabicFont,
                    color: colors.textPrimary
                }]}>
                    {item.ayahs.map((ayah) => {
                        const isPlaying = isSurahActive && currentAyahNumber === ayah.number;

                        return (
                            <Text
                                key={ayah.number.toString()}
                                style={{
                                    color: isPlaying ? colors.primary : colors.textPrimary,
                                }}
                                onPress={() => onAyahPress(ayah)}
                            >
                                {ayah.text}
                                <Text style={{ color: markerColor, fontSize: fontSize * 0.75 }}>
                                    {/* Small marker with extra spacing */}
                                    {'\u00A0'}{'\u06DD'}{ayah.numberInSurah.toLocaleString('ar-EG')}{' '}{'\u00A0'}
                                </Text>
                            </Text>
                        );
                    })}
                </Text>
            </View>

            {/* Separator spacing */}
            <View style={{ height: 30 }} />
        </View>
    );
}, (prevProps, nextProps) => {
    // Custom comparison for React.memo
    if (prevProps.fontSize !== nextProps.fontSize) return false;
    if (prevProps.arabicFont !== nextProps.arabicFont) return false;
    if (prevProps.item.number !== nextProps.item.number) return false;

    // Audio Highlighting Optimization
    const wasActive = prevProps.currentAyahNumber && prevProps.item.ayahs.some(a => a.number === prevProps.currentAyahNumber);
    const isActive = nextProps.currentAyahNumber && nextProps.item.ayahs.some(a => a.number === nextProps.currentAyahNumber);

    if (!wasActive && !isActive) return true;
    if (wasActive !== isActive) return false;
    if (wasActive && isActive && prevProps.currentAyahNumber !== nextProps.currentAyahNumber) return false;

    return true;
});

export default function MushafScreen() {
    const { colors, isDark } = useTheme();
    const { settings, updateSetting } = useSettings();
    const { lastRead, saveLastRead } = useLastRead();
    const { playAyah, stopAudio, isPlaying, currentAyah } = useAudio();

    // Data State
    const [surahList, setSurahList] = useState([]); // List of Surah Objects
    const [allSurahs, setAllSurahs] = useState([]); // For picker
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [showPicker, setShowPicker] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [error, setError] = useState(null);

    // Zoom State
    const baseFontSize = useRef(settings.fontSize || 32);
    const [localFontSize, setLocalFontSize] = useState(settings.fontSize || 32);

    // Refs
    const highestLoadedSurah = useRef(0);
    const flatListRef = useRef(null);

    useEffect(() => {
        loadInitialData();
    }, []);

    const loadInitialData = async () => {
        try {
            setLoading(true);
            const list = await getAllSurahs();
            setAllSurahs(list);

            const initialSurahNum = lastRead?.surahNumber || 1;
            await loadSurah(initialSurahNum, true);
        } catch (err) {
            setError('Failed to load initial data.');
        } finally {
            setLoading(false);
        }
    };

    const loadSurah = async (number, reset = false) => {
        try {
            if (reset) {
                setLoading(true);
            }
            setError(null);

            const data = await getSurahWithTranslation(number);

            if (reset) {
                setSurahList([data]);
                highestLoadedSurah.current = data.number;
            } else {
                setSurahList(prev => [...prev, data]);
                highestLoadedSurah.current = data.number;
            }

            if (reset && (!lastRead || lastRead.surahNumber !== number)) {
                saveLastRead(data.number, data.englishName, 1);
            }
        } catch (err) {
            setError('Failed to load Surah.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const loadNextSurah = async () => {
        if (loadingMore || highestLoadedSurah.current >= 114) return;

        try {
            setLoadingMore(true);
            const nextId = highestLoadedSurah.current + 1;
            const data = await getSurahWithTranslation(nextId);

            setSurahList(prev => [...prev, data]);
            highestLoadedSurah.current = nextId;
        } catch (err) {
            console.error("Error loading next surah:", err);
        } finally {
            setLoadingMore(false);
        }
    };

    const handleJumpToSurah = (surahNumber) => {
        loadSurah(surahNumber, true);
        setShowPicker(false);
    }

    const onPinchGestureEvent = (event) => {
        const scale = event.nativeEvent.scale;
        let newSize = baseFontSize.current * scale;
        if (newSize < 20) newSize = 20;
        if (newSize > 80) newSize = 80;
        setLocalFontSize(newSize);
    };

    const onPinchHandlerStateChange = (event) => {
        if (event.nativeEvent.oldState === State.ACTIVE) {
            baseFontSize.current = localFontSize;
            updateSetting('fontSize', localFontSize);
        }
    };

    // Tap Logic: Tap to Play, Tap again to Stop (Cancel)
    const handleAyahPress = useCallback((ayah) => {
        if (currentAyah && currentAyah.number === ayah.number) {
            stopAudio();
        } else {
            saveLastRead(ayah.surahNumber || highestLoadedSurah.current, 'Quran', ayah.numberInSurah);
            playAyah(ayah);
        }
    }, [saveLastRead, playAyah, stopAudio, currentAyah]);

    const filteredSurahs = useMemo(() => {
        return allSurahs.filter(s =>
            s.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.name.includes(searchQuery)
        );
    }, [allSurahs, searchQuery]);

    const renderPickerItem = ({ item }) => (
        <TouchableOpacity
            style={[
                styles.pickerItem,
                {
                    backgroundColor: surahList[0]?.number === item.number ? colors.primary + '10' : 'transparent',
                    borderLeftColor: surahList[0]?.number === item.number ? colors.primary : 'transparent'
                }
            ]}
            onPress={() => handleJumpToSurah(item.number)}
        >
            <Text style={[styles.pickerItemNumber, { color: colors.textSecondary }]}>{item.number}</Text>
            <View style={{ flex: 1, marginHorizontal: 12 }}>
                <Text style={[styles.pickerItemName, { color: colors.textPrimary }]}>{item.englishName}</Text>
                <Text style={[styles.pickerItemSub, { color: colors.textTertiary }]}>{item.englishNameTranslation}</Text>
            </View>
            <Text style={[styles.pickerItemArabic, { color: colors.primary, fontFamily: settings.arabicFont }]}>{item.name}</Text>
        </TouchableOpacity>
    );

    if (loading && surahList.length === 0) {
        return (
            <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
                <View style={styles.centerContent}>
                    <ActivityIndicator size="large" color={colors.primary} />
                </View>
            </SafeAreaView>
        );
    }

    // Dynamic Frame Colors
    const frameOuterBg = isDark ? colors.background : '#f1f8e9';
    const frameOuterBorder = isDark ? colors.primaryDark : '#1b4332';
    const frameInnerBorder = isDark ? colors.primary : '#2d6a4f';
    const frameInnerBg = isDark ? colors.surface : '#fff'; // Inner content background

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
                {/* Header Bar */}
                <View style={[styles.header, { borderBottomColor: colors.border, backgroundColor: colors.surface }]}>
                    <TouchableOpacity
                        style={styles.headerTitleContainer}
                        onPress={() => setShowPicker(true)}
                    >
                        <View style={styles.headerTitleRow}>
                            <Text style={[styles.headerTitleArabic, { color: colors.textPrimary, fontFamily: settings.arabicFont }]}>
                                {surahList[0]?.name || 'Al-Quran'}
                            </Text>
                            <Ionicons name="caret-down" size={16} color={colors.primary} style={{ marginLeft: 6 }} />
                        </View>
                        {surahList[0] && (
                            <Text style={[styles.headerTitleSub, { color: colors.textSecondary }]}>
                                {surahList[0].englishName} • Continuous Reading
                            </Text>
                        )}
                    </TouchableOpacity>
                </View>

                {/* Content Area with Madani Frame */}
                <PinchGestureHandler
                    onGestureEvent={onPinchGestureEvent}
                    onHandlerStateChange={onPinchHandlerStateChange}
                >
                    <View style={{ flex: 1, padding: 4 }}>
                        {/* Madani Green Frame Wrapper */}
                        <View style={[styles.frameOuter, { backgroundColor: frameOuterBg, borderColor: frameOuterBorder }]}>
                            <View style={[styles.frameInner, { backgroundColor: frameInnerBg, borderColor: frameInnerBorder }]}>
                                <View style={styles.contentArea}>
                                    {/* Corners - Tinted with Border Color */}
                                    <View style={[styles.cornerDecor, styles.cornerTL, { borderColor: frameOuterBorder }]} />
                                    <View style={[styles.cornerDecor, styles.cornerTR, { borderColor: frameOuterBorder }]} />
                                    <View style={[styles.cornerDecor, styles.cornerBL, { borderColor: frameOuterBorder }]} />
                                    <View style={[styles.cornerDecor, styles.cornerBR, { borderColor: frameOuterBorder }]} />

                                    <FlatList
                                        ref={flatListRef}
                                        data={surahList}
                                        renderItem={({ item }) => (
                                            <SurahBlock
                                                item={item}
                                                fontSize={localFontSize}
                                                arabicFont={settings.arabicFont}
                                                onAyahPress={handleAyahPress}
                                                currentAyahNumber={currentAyah?.number}
                                            />
                                        )}
                                        keyExtractor={item => item.number.toString()}
                                        contentContainerStyle={styles.listContent}
                                        showsVerticalScrollIndicator={false}
                                        onEndReached={loadNextSurah}
                                        onEndReachedThreshold={0.5}
                                        initialNumToRender={2}
                                        maxToRenderPerBatch={2}
                                        windowSize={3}
                                        removeClippedSubviews={true}
                                        ListFooterComponent={() => loadingMore ? (
                                            <ActivityIndicator color={colors.primary} style={{ padding: 20 }} />
                                        ) : <View style={{ height: 40 }} />}
                                    />
                                </View>
                            </View>
                        </View>
                    </View>
                </PinchGestureHandler>

                {/* Surah Picker Modal */}
                <Modal
                    visible={showPicker}
                    animationType="slide"
                    transparent={true}
                    onRequestClose={() => setShowPicker(false)}
                >
                    <View style={[styles.modalOverlay, { backgroundColor: 'rgba(0,0,0,0.7)' }]}>
                        <View style={[styles.modalContent, { backgroundColor: colors.background }]}>
                            <View style={styles.modalHeader}>
                                <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>Select Surah</Text>
                                <TouchableOpacity onPress={() => setShowPicker(false)}>
                                    <Ionicons name="close" size={28} color={colors.textPrimary} />
                                </TouchableOpacity>
                            </View>

                            <View style={[styles.searchContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                                <Ionicons name="search" size={20} color={colors.textTertiary} />
                                <TextInput
                                    style={[styles.searchInput, { color: colors.textPrimary }]}
                                    placeholder="Search by name..."
                                    placeholderTextColor={colors.textTertiary}
                                    value={searchQuery}
                                    onChangeText={setSearchQuery}
                                />
                            </View>

                            <FlatList
                                data={filteredSurahs}
                                renderItem={renderPickerItem}
                                keyExtractor={item => item.number.toString()}
                                contentContainerStyle={{ paddingBottom: 20 }}
                                showsVerticalScrollIndicator={false}
                            />
                        </View>
                    </View>
                </Modal>

            </SafeAreaView>
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        height: 60,
        justifyContent: 'center',
        alignItems: 'center',
        borderBottomWidth: 1,
    },
    headerTitleContainer: {
        alignItems: 'center',
    },
    headerTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    headerTitleArabic: {
        fontSize: 22,
        fontFamily: 'IndoPak',
    },
    headerTitleSub: {
        fontSize: 12,
    },
    frameOuter: {
        flex: 1,
        borderWidth: 6,
        borderRadius: 4,
        padding: 3,
    },
    frameInner: {
        flex: 1,
        borderWidth: 2,
        borderStyle: 'dashed',
        borderRadius: 2,
    },
    contentArea: {
        flex: 1,
        paddingHorizontal: 2,
        paddingTop: 10,
        position: 'relative',
    },
    cornerDecor: {
        position: 'absolute',
        width: 25,
        height: 25,
        borderWidth: 4,
        zIndex: 10,
    },
    cornerTL: { top: -2, left: -2, borderRightWidth: 0, borderBottomWidth: 0 },
    cornerTR: { top: -2, right: -2, borderLeftWidth: 0, borderBottomWidth: 0 },
    cornerBL: { bottom: -2, left: -2, borderRightWidth: 0, borderTopWidth: 0 },
    cornerBR: { bottom: -2, right: -2, borderLeftWidth: 0, borderTopWidth: 0 },

    surahBlock: {
        marginBottom: 20,
    },
    headerSection: {
        marginBottom: 15,
        marginTop: 5,
        alignItems: 'center',
        paddingHorizontal: 10,
    },
    surahBanner: {
        width: '100%',
        borderWidth: 1,
        marginBottom: 10,
        padding: 3,
    },
    surahBannerInner: {
        borderWidth: 1,
        borderStyle: 'dashed',
        paddingVertical: 8,
        alignItems: 'center',
        // backgroundColor matches frameInner usually, or transparent
    },
    surahBannerText: {
        fontFamily: 'IndoPak',
        fontSize: 22,
    },
    surahBannerSub: {
        fontSize: 12,
        marginTop: 2,
        fontWeight: '600',
    },
    bismillahText: {
        fontFamily: 'IndoPak',
        textAlign: 'center',
        marginTop: 5,
        marginBottom: 5,
    },
    textContainer: {
        paddingHorizontal: 12,
        direction: 'rtl',
    },
    arabicText: {
        textAlign: 'center',
        writingDirection: 'rtl',
        fontFamily: 'IndoPak',
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    modalContent: {
        height: '75%',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: Spacing.lg,
        elevation: 20,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.md,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: Spacing.md,
        borderRadius: 12,
        borderWidth: 1,
        height: 48,
        marginBottom: Spacing.md,
    },
    searchInput: {
        flex: 1,
        marginLeft: 10,
        fontSize: 16,
    },
    pickerItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 8,
        borderLeftWidth: 4,
        marginBottom: 6,
        borderRadius: 6,
    },
    pickerItemNumber: {
        width: 30,
        fontWeight: '600',
    },
    pickerItemName: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    pickerItemSub: {
        fontSize: 12,
    },
    pickerItemArabic: {
        fontSize: 20,
        fontFamily: 'IndoPak',
    },
    centerContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    listContent: {
        paddingBottom: 40,
    },
});
