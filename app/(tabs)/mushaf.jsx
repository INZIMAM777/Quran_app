import React, { useState, useEffect, useMemo, useRef, memo, useCallback } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity, Modal, FlatList, TextInput, Alert, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { PinchGestureHandler, State, GestureHandlerRootView } from 'react-native-gesture-handler';
import { useTheme } from '../../contexts/ThemeContext';
import { useSettings } from '../../contexts/SettingsContext';
import { useLastRead } from '../../contexts/LastReadContext';
import { useAudio } from '../../contexts/AudioContext';
import { useBookmarks } from '../../contexts/BookmarkContext';
import { getSections, getSectionData } from '../../services/api';
import { Spacing } from '../../constants/Layout';
import { FontSizes, QURAN_FONTS } from '../../constants/Fonts';

// Component to render a block of Ayahs based on preference
const MushafBlock = memo(({ item, fontSize, arabicFont, onAyahPress, onAyahLongPress, currentAyahNumber, isBookmarked, bookmarks }) => {
    const { colors, isDark } = useTheme();

    // Grouping UI Colors
    const bannerBg = isDark ? colors.surfaceVariant : '#e8f5e9';
    const bannerBorder = isDark ? colors.primary : '#1b4332';
    const markerColor = '#D4AF37'; // Gold color for better visibility

    return (
        <View style={styles.surahBlock}>
            {/* Section Header */}
            <View style={styles.headerSection}>
                <View style={[styles.surahBanner, { backgroundColor: bannerBg, borderColor: bannerBorder }]}>
                    <View style={[styles.surahBannerInner, { borderColor: bannerBorder }]}>
                        <Text style={[styles.surahBannerText, { color: colors.primary, fontFamily: arabicFont }]}>
                            {item.title}
                        </Text>
                        {item.firstSurah && (
                            <Text style={[styles.surahBannerSub, { color: colors.textSecondary }]}>
                                {item.firstSurah.englishName} ({item.firstSurah.name})
                            </Text>
                        )}
                    </View>
                </View>

                {/* Bismillah for start of Surah (if applicable) */}
                {item.ayahs[0]?.numberInSurah === 1 && item.ayahs[0]?.surahNumber !== 1 && item.ayahs[0]?.surahNumber !== 9 && (
                    <Text style={[styles.bismillahText, { fontSize: fontSize * 0.9, color: colors.textPrimary, fontFamily: arabicFont }]}>
                        بِسْمِ ٱللَّهِ الرَّحْمَنِ الرَّحِيمِ
                    </Text>
                )}
            </View>

            {/* Ayahs Text Paragraph */}
            <View style={styles.textContainer}>
                <Text style={[styles.arabicText, {
                    fontSize,
                    lineHeight: fontSize * ((QURAN_FONTS.find(f => f.id === arabicFont) || QURAN_FONTS[0]).lineHeightMultiplier),
                    fontFamily: arabicFont,
                    color: colors.textPrimary
                }]}>
                    {item.ayahs.map((ayah) => {
                        const isPlaying = currentAyahNumber === ayah.number;
                        const bookmarked = isBookmarked(ayah.surahNumber, ayah.numberInSurah);

                        return (
                            <Text
                                key={ayah.number.toString()}
                                style={{
                                    color: isPlaying ? colors.primary : (bookmarked ? '#856404' : colors.textPrimary),
                                    backgroundColor: bookmarked ? '#fff3cd' : 'transparent',
                                }}
                                onPress={() => onAyahPress(ayah)}
                                onLongPress={() => onAyahLongPress(ayah, item.firstSurah?.englishName || item.title)}
                            >
                                {ayah.text}
                                <Text style={{
                                    color: markerColor,
                                    fontSize: fontSize * 0.8,
                                    fontWeight: 'bold',
                                    textShadowColor: 'rgba(0,0,0,0.1)',
                                    textShadowOffset: { width: 0, height: 1 },
                                    textShadowRadius: 1
                                }}>
                                    {'\u00A0'}{'\u06DD'}{ayah.numberInSurah.toLocaleString('ar-EG')}{'\u00A0'}
                                </Text>
                            </Text>
                        );
                    })}
                </Text>
            </View>

            <View style={{ height: 20 }} />
        </View>
    );
}, (prev, next) => {
    return prev.fontSize === next.fontSize &&
        prev.currentAyahNumber === next.currentAyahNumber &&
        prev.item.id === next.item.id &&
        prev.item.type === next.item.type &&
        prev.bookmarks === next.bookmarks;
});

const PREFERENCE_OPTIONS = [
    { label: 'Surah', value: 'surah', icon: 'book-outline' },
    { label: 'Juz', value: 'juz', icon: 'grid-outline' },
    { label: 'Page', value: 'page', icon: 'document-text-outline' },
    { label: 'Ruku', value: 'ruku', icon: 'list-outline' },
    { label: 'Hizb', value: 'hizb', icon: 'layers-outline' },
];

export default function MushafScreen() {
    const { colors, isDark } = useTheme();
    const { settings, updateSetting } = useSettings();
    const { lastRead, saveLastRead } = useLastRead();
    const { playAyah, stopAudio, currentAyah } = useAudio();
    const { isBookmarked, toggleBookmark, bookmarks } = useBookmarks();
    const params = useLocalSearchParams();

    // State
    const [viewType, setViewType] = useState('surah');
    const [sections, setSections] = useState([]);
    const [allSections, setAllSections] = useState([]); // For picker
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [showPicker, setShowPicker] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [error, setError] = useState(null);

    // Zoom State
    const baseFontSize = useRef(settings.fontSize || 32);
    const [localFontSize, setLocalFontSize] = useState(settings.fontSize || 32);

    // Refs
    const currentSectionId = useRef(0);
    const flatListRef = useRef(null);

    useEffect(() => {
        loadInitialData();
    }, [viewType]);

    // React to deep link changes while tab is active
    useEffect(() => {
        if (params.surah && !loading) {
            const requestedId = Number(params.surah);
            if (requestedId !== currentSectionId.current) {
                loadSection(requestedId, true);
            } else if (params.ayah && flatListRef.current) {
                // Already on correct surah, just scroll
                flatListRef.current.scrollToOffset({ offset: 0, animated: true });
            }
        }
    }, [params.surah, params.ayah, loading]);

    const loadInitialData = async () => {
        try {
            setLoading(true);
            const list = await getSections(viewType);
            setAllSections(list);

            // Determine initial ID (try last read or default to 1)
            let initialId = 1;

            // Check if we have params from deep link (e.g. bookmarks)
            if (params.surah) {
                initialId = Number(params.surah);
                const requestedType = (params.type || 'surah').toLowerCase();

                // Switch viewType if necessary to match the bookmark's context
                if (viewType !== requestedType) {
                    setViewType(requestedType);
                    return; // Re-trigger via useEffect
                }
            } else if (viewType === 'surah' && lastRead?.surahNumber) {
                initialId = lastRead.surahNumber;
            } else if (viewType === 'juz') {
                initialId = 1;
            }

            await loadSection(initialId, true);
        } catch (err) {
            setError('Failed to load data.');
        } finally {
            setLoading(false);
        }
    };

    const loadSection = async (id, reset = false) => {
        try {
            if (reset) setLoading(true);
            const data = await getSectionData(viewType, id);

            if (reset) {
                setSections([data]);
                currentSectionId.current = id;
            } else {
                setSections(prev => [...prev, data]);
                currentSectionId.current = id;
            }

            if (reset && viewType === 'surah') {
                saveLastRead(data.id, data.title, 1);
            }
        } catch (err) {
            console.error(err);
            setError(`Failed to load ${type} content.`);
        } finally {
            setLoading(false);
        }
    };

    const loadNextSection = async () => {
        if (loadingMore || currentSectionId.current >= allSections.length) return;

        try {
            setLoadingMore(true);
            const nextId = currentSectionId.current + 1;
            const data = await getSectionData(viewType, nextId);
            setSections(prev => [...prev, data]);
            currentSectionId.current = nextId;
        } catch (err) {
            console.error("Error loading next:", err);
            // Don't set global error for "load more" failure, just log it
        } finally {
            setLoadingMore(false);
        }
    };

    const handleAyahPress = useCallback((ayah) => {
        if (currentAyah && currentAyah.number === ayah.number) {
            stopAudio();
        } else {
            saveLastRead(ayah.surahNumber, 'Quran', ayah.numberInSurah);
            playAyah(ayah);
        }
    }, [currentAyah, playAyah, stopAudio, saveLastRead]);

    const handleAyahLongPress = useCallback((ayah, sectionName) => {
        const bookmarked = isBookmarked(ayah.surahNumber, ayah.numberInSurah);
        Alert.alert(
            bookmarked ? 'Remove Bookmark' : 'Add Bookmark',
            `Ayah ${ayah.numberInSurah} of Surah ${ayah.surahNumber}`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: bookmarked ? 'Remove' : 'Add',
                    onPress: () => toggleBookmark({
                        surahNumber: ayah.surahNumber,
                        ayahNumber: ayah.numberInSurah,
                        surahName: sectionName || `Surah ${ayah.surahNumber}`,
                        arabicPreview: ayah.text.substring(0, 50) + '...',
                        text: ayah.text,
                        translation: ayah.translation,
                        displayTitle: `Surah ${ayah.surahNumber}:${ayah.numberInSurah}`,
                        origin: 'mushaf',
                        juz: ayah.juz,
                        page: ayah.page,
                        ruku: ayah.ruku,
                        hizb: Math.ceil(ayah.hizbQuarter / 4),
                        viewType: viewType,
                        sectionId: currentSectionId.current
                    })
                }
            ]
        );
    }, [isBookmarked, toggleBookmark]);

    const onPinchGestureEvent = (event) => {
        const scale = event.nativeEvent.scale;
        let newSize = baseFontSize.current * scale;
        if (newSize < 24) newSize = 24;
        if (newSize > 80) newSize = 80;
        setLocalFontSize(newSize);
    };

    const onPinchHandlerStateChange = (event) => {
        if (event.nativeEvent.oldState === State.ACTIVE) {
            baseFontSize.current = localFontSize;
            updateSetting('fontSize', localFontSize);
        }
    };

    const filteredSections = useMemo(() => {
        return allSections.filter(s =>
            s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.subtitle.includes(searchQuery)
        );
    }, [allSections, searchQuery]);

    const renderPickerItem = ({ item }) => (
        <TouchableOpacity
            style={[
                styles.pickerItem,
                {
                    backgroundColor: sections[0]?.id === item.id ? colors.primary + '10' : 'transparent',
                    borderLeftColor: sections[0]?.id === item.id ? colors.primary : 'transparent'
                }
            ]}
            onPress={() => {
                loadSection(item.id, true);
                setShowPicker(false);
            }}
        >
            <Text style={[styles.pickerItemNumber, { color: colors.textSecondary }]}>{item.id}</Text>
            <View style={{ flex: 1, marginHorizontal: 12 }}>
                <Text style={[styles.pickerItemName, { color: colors.textPrimary }]}>{item.title}</Text>
                <Text style={[styles.pickerItemSub, { color: colors.textTertiary }]}>{item.meta}</Text>
            </View>
            <Text style={[styles.pickerItemArabic, { color: colors.primary, fontFamily: settings.arabicFont }]}>{item.subtitle}</Text>
        </TouchableOpacity>
    );

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
                {/* Header with Type Selector */}
                <View style={[styles.header, { borderBottomColor: colors.border, backgroundColor: colors.surface }]}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.prefScroll}>
                        {PREFERENCE_OPTIONS.map((opt) => (
                            <TouchableOpacity
                                key={opt.value}
                                style={[
                                    styles.prefTab,
                                    viewType === opt.value && { backgroundColor: colors.primary, borderColor: colors.primary }
                                ]}
                                onPress={() => setViewType(opt.value)}
                            >
                                <Ionicons
                                    name={opt.icon}
                                    size={16}
                                    color={viewType === opt.value ? '#fff' : colors.textSecondary}
                                />
                                <Text style={[
                                    styles.prefTabText,
                                    { color: viewType === opt.value ? '#fff' : colors.textSecondary }
                                ]}>
                                    {opt.label}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>

                    <TouchableOpacity style={styles.headerSelection} onPress={() => setShowPicker(true)}>
                        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>
                            {sections[0]?.title || 'Select'}
                        </Text>
                        <Ionicons name="chevron-down" size={18} color={colors.primary} />
                    </TouchableOpacity>
                </View>

                {/* Mushaf View with Pinch Support */}
                <PinchGestureHandler
                    onGestureEvent={onPinchGestureEvent}
                    onHandlerStateChange={onPinchHandlerStateChange}
                >
                    <View style={styles.mushafContainer}>
                        <View style={[styles.frameOuter, { borderColor: isDark ? colors.primaryDark : '#1b4332', backgroundColor: isDark ? colors.background : '#f1f8e9' }]}>
                            <View style={[styles.frameInner, { borderColor: isDark ? colors.primary : '#2d6a4f' }]}>
                                <FlatList
                                    ref={flatListRef}
                                    data={sections}
                                    keyExtractor={(item) => `${viewType}-${item.id}`}
                                    renderItem={({ item }) => (
                                        <MushafBlock
                                            item={item}
                                            fontSize={localFontSize}
                                            arabicFont={settings.arabicFont}
                                            onAyahPress={handleAyahPress}
                                            onAyahLongPress={handleAyahLongPress}
                                            currentAyahNumber={currentAyah?.number}
                                            isBookmarked={isBookmarked}
                                            bookmarks={bookmarks}
                                        />
                                    )}
                                    onEndReached={loadNextSection}
                                    onEndReachedThreshold={0.5}
                                    ListFooterComponent={() => loadingMore ? <ActivityIndicator color={colors.primary} /> : <View style={{ height: 40 }} />}
                                    contentContainerStyle={styles.listContent}
                                    showsVerticalScrollIndicator={false}
                                />
                            </View>
                        </View>
                    </View>
                </PinchGestureHandler>

                {/* Section Picker Modal */}
                <Modal visible={showPicker} animationType="slide" transparent={true}>
                    <View style={styles.modalOverlay}>
                        <View style={[styles.modalContent, { backgroundColor: colors.background }]}>
                            <View style={styles.modalHeader}>
                                <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>Select {viewType}</Text>
                                <TouchableOpacity onPress={() => setShowPicker(false)}>
                                    <Ionicons name="close" size={28} color={colors.textPrimary} />
                                </TouchableOpacity>
                            </View>
                            <TextInput
                                style={[styles.searchInput, { color: colors.textPrimary, borderColor: colors.border }]}
                                placeholder="Search..."
                                value={searchQuery}
                                onChangeText={setSearchQuery}
                                placeholderTextColor={colors.textTertiary}
                            />
                            <FlatList
                                data={filteredSections}
                                renderItem={renderPickerItem}
                                keyExtractor={item => item.id.toString()}
                            />
                        </View>
                    </View>
                </Modal>
            </SafeAreaView>
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { paddingVertical: 8, elevation: 2 },
    prefScroll: { paddingHorizontal: 12, marginBottom: 8 },
    prefTab: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#ccc',
        marginRight: 8,
    },
    prefTabText: { marginLeft: 4, fontSize: 12, fontWeight: '600' },
    headerSelection: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 4,
    },
    headerTitle: { fontSize: 18, fontWeight: 'bold', marginRight: 6 },
    mushafContainer: { flex: 1, padding: 4 },
    frameOuter: { flex: 1, borderWidth: 8, borderRadius: 10, padding: 4 },
    frameInner: { flex: 1, borderWidth: 1, borderStyle: 'dashed' },
    listContent: { paddingHorizontal: 4, paddingTop: 10 },
    surahBlock: { marginBottom: 20 },
    headerSection: { alignItems: 'center', marginBottom: 15 },
    surahBanner: {
        width: '94%',
        backgroundColor: '#1b433220', // Subtle Islamic Green tint
        borderColor: '#D4AF37', // Gold border
        borderWidth: 2,
        padding: 5,
        borderRadius: 20,
    },
    surahBannerInner: {
        borderWidth: 1.5,
        borderColor: '#D4AF3760',
        borderStyle: 'dashed',
        paddingVertical: 12,
        paddingHorizontal: 15,
        alignItems: 'center',
        borderRadius: 15,
    },
    surahBannerText: {
        fontSize: 26,
        fontWeight: '900',
        color: '#1b4332',
        letterSpacing: 0.5,
    },
    surahBannerSub: {
        fontSize: 14,
        marginTop: 4,
        fontWeight: '700',
        color: '#1b433299',
    },
    bismillahText: {
        textAlign: 'center',
        marginVertical: 20,
        color: '#1b4332',
        fontWeight: 'bold',
        fontSize: 34,
    },
    textContainer: { paddingHorizontal: 10 },
    arabicText: { textAlign: 'center', writingDirection: 'rtl' },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
    modalContent: { height: '80%', borderTopLeftRadius: 25, borderTopRightRadius: 25, padding: 20 },
    modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
    modalTitle: { fontSize: 20, fontWeight: 'bold' },
    searchInput: { height: 45, borderWidth: 1, borderRadius: 10, paddingHorizontal: 15, marginBottom: 15 },
    pickerItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderLeftWidth: 4, marginBottom: 4 },
    pickerItemNumber: { width: 30, textAlign: 'center' },
    pickerItemName: { fontWeight: 'bold' },
    pickerItemSub: { fontSize: 10 },
    pickerItemArabic: { fontSize: 18 },
});

