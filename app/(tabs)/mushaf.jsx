import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity, Modal, FlatList, TextInput } from 'react-native';
import { useState, useEffect, useMemo } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';
import { useSettings } from '../../contexts/SettingsContext';
import { useLastRead } from '../../contexts/LastReadContext';
import { getSurahWithTranslation, getAllSurahs } from '../../services/api';
import MushafView from '../../components/reading/MushafView';
import { Spacing } from '../../constants/Layout';
import { FontSizes } from '../../constants/Fonts';

export default function MushafScreen() {
    const { colors } = useTheme();
    const { settings, updateSetting } = useSettings();
    const { lastRead, saveLastRead } = useLastRead();
    const [surah, setSurah] = useState(null);
    const [allSurahs, setAllSurahs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showPicker, setShowPicker] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        loadInitialData();
    }, []);

    const loadInitialData = async () => {
        try {
            setLoading(true);
            const list = await getAllSurahs();
            setAllSurahs(list);

            const initialSurahNum = lastRead?.surahNumber || 1;
            await loadSurah(initialSurahNum);
        } catch (err) {
            setError('Failed to load initial data.');
        } finally {
            setLoading(false);
        }
    };

    const filteredSurahs = useMemo(() => {
        return allSurahs.filter(s =>
            s.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.name.includes(searchQuery)
        );
    }, [allSurahs, searchQuery]);

    const loadSurah = async (number) => {
        try {
            setLoading(true);
            setError(null);
            const data = await getSurahWithTranslation(number);
            setSurah(data);
            if (!lastRead || lastRead.surahNumber !== number) {
                saveLastRead(data.number, data.englishName, 1);
            }
        } catch (err) {
            setError('Failed to load Mushaf. Please check your connection.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleNextSurah = () => {
        if (surah && surah.number < 114) {
            loadSurah(surah.number + 1);
        }
    };

    const handlePrevSurah = () => {
        if (surah && surah.number > 1) {
            loadSurah(surah.number - 1);
        }
    };

    const handleAyahPress = (ayah) => {
        saveLastRead(surah.number, surah.englishName, ayah.numberInSurah);
    };

    const renderSurahItem = ({ item }) => (
        <TouchableOpacity
            style={[
                styles.pickerItem,
                {
                    backgroundColor: surah?.number === item.number ? colors.primary + '10' : 'transparent',
                    borderLeftColor: surah?.number === item.number ? colors.primary : 'transparent'
                }
            ]}
            onPress={() => {
                loadSurah(item.number);
                setShowPicker(false);
            }}
        >
            <Text style={[styles.pickerItemNumber, { color: colors.textSecondary }]}>{item.number}</Text>
            <View style={{ flex: 1, marginHorizontal: 12 }}>
                <Text style={[styles.pickerItemName, { color: colors.textPrimary }]}>{item.englishName}</Text>
                <Text style={[styles.pickerItemSub, { color: colors.textTertiary }]}>{item.englishNameTranslation}</Text>
            </View>
            <Text style={[styles.pickerItemArabic, { color: colors.primary }]}>{item.name}</Text>
        </TouchableOpacity>
    );

    if (loading && !surah) {
        return (
            <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
                <View style={styles.centerContent}>
                    <ActivityIndicator size="large" color={colors.primary} />
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
            <View style={[styles.header, { borderBottomColor: colors.border }]}>
                <TouchableOpacity onPress={handlePrevSurah} disabled={surah?.number === 1} style={styles.navIcon}>
                    <Ionicons name="chevron-back" size={24} color={surah?.number === 1 ? colors.textTertiary : colors.primary} />
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.headerTitleContainer}
                    onPress={() => setShowPicker(true)}
                >
                    <View style={styles.headerTitleRow}>
                        <Text style={[styles.headerTitleArabic, { color: colors.textPrimary }]}>
                            {surah?.name}
                        </Text>
                        <Ionicons name="chevron-down" size={16} color={colors.primary} style={{ marginLeft: 4 }} />
                    </View>
                    <Text style={[styles.headerTitleSub, { color: colors.textSecondary }]}>
                        {surah?.englishName} • {surah?.number} of 114
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={handleNextSurah} disabled={surah?.number === 114} style={styles.navIcon}>
                    <Ionicons name="chevron-forward" size={24} color={surah?.number === 114 ? colors.textTertiary : colors.primary} />
                </TouchableOpacity>
            </View>

            {/* Surah Picker Modal */}
            <Modal
                visible={showPicker}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setShowPicker(false)}
            >
                <View style={[styles.modalOverlay, { backgroundColor: colors.textPrimary + '40' }]}>
                    <View style={[styles.modalContent, { backgroundColor: colors.background }]}>
                        <View style={styles.modalHeader}>
                            <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>Read Al-Quran</Text>
                            <TouchableOpacity onPress={() => setShowPicker(false)}>
                                <Ionicons name="close" size={28} color={colors.textPrimary} />
                            </TouchableOpacity>
                        </View>

                        <View style={[styles.searchContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                            <Ionicons name="search" size={20} color={colors.textTertiary} />
                            <TextInput
                                style={[styles.searchInput, { color: colors.textPrimary }]}
                                placeholder="Search Surah..."
                                placeholderTextColor={colors.textTertiary}
                                value={searchQuery}
                                onChangeText={setSearchQuery}
                            />
                        </View>

                        <FlatList
                            data={filteredSurahs}
                            renderItem={renderSurahItem}
                            keyExtractor={item => item.number.toString()}
                            contentContainerStyle={{ paddingBottom: 20 }}
                        />
                    </View>
                </View>
            </Modal>

            {surah && (
                <View style={{ flex: 1 }}>
                    <MushafView
                        surah={surah}
                        onAyahPress={handleAyahPress}
                        currentAyahNumber={lastRead?.surahNumber === surah.number ? lastRead.ayahNumber : -1}
                        fontSize={settings.fontSize}
                        onFontSizeChange={(newSize) => updateSetting('fontSize', newSize)}
                    />
                </View>
            )}

            {error && (
                <View style={styles.errorContainer}>
                    <Text style={{ color: colors.error }}>{error}</Text>
                    <TouchableOpacity onPress={() => loadSurah(surah?.number || 1)} style={styles.retryButton}>
                        <Text style={{ color: colors.primary }}>Retry</Text>
                    </TouchableOpacity>
                </View>
            )}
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
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.sm,
        paddingVertical: Spacing.sm,
        borderBottomWidth: 1,
        height: 75,
    },
    headerTitleContainer: {
        alignItems: 'center',
    },
    headerTitleArabic: {
        fontSize: FontSizes.heading2,
        fontWeight: 'bold',
    },
    headerTitleSub: {
        fontSize: 12,
    },
    headerTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    navIcon: {
        padding: Spacing.sm,
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    modalContent: {
        height: '80%',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: Spacing.lg,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.lg,
    },
    modalTitle: {
        fontSize: FontSizes.heading2,
        fontWeight: 'bold',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: Spacing.md,
        borderRadius: 12,
        borderWidth: 1,
        height: 50,
        marginBottom: Spacing.lg,
    },
    searchInput: {
        flex: 1,
        marginLeft: 10,
        fontSize: FontSizes.body,
    },
    pickerItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Spacing.md,
        paddingHorizontal: Spacing.sm,
        borderLeftWidth: 4,
        marginBottom: 8,
        borderRadius: 8,
    },
    pickerItemNumber: {
        width: 30,
        fontSize: FontSizes.body,
        fontWeight: '600',
    },
    pickerItemName: {
        fontSize: FontSizes.bodyLarge,
        fontWeight: 'bold',
    },
    pickerItemSub: {
        fontSize: FontSizes.caption,
    },
    pickerItemArabic: {
        fontSize: FontSizes.heading3,
        fontWeight: 'bold',
    },
    centerContent: {
        // ... existing centerContent styles ...
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    errorContainer: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
        backgroundColor: 'rgba(255,255,255,0.9)',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        elevation: 5,
    },
    retryButton: {
        marginTop: 10,
    },
});
