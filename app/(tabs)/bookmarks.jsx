import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';
import { useBookmarks } from '../../contexts/BookmarkContext';
import { useSettings } from '../../contexts/SettingsContext';
import { Spacing } from '../../constants/Layout';
import { FontSizes } from '../../constants/Fonts';

export default function BookmarksScreen() {
    const { colors } = useTheme();
    const { bookmarks, toggleBookmark } = useBookmarks();
    const { settings } = useSettings();
    const router = useRouter();

    const renderBookmark = ({ item }) => (
        <TouchableOpacity
            style={[styles.bookmarkCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
            onPress={() => {
                const isMushaf = item.origin === 'mushaf';
                const targetPath = isMushaf ? '/mushaf' : `/surah/${item.surahNumber}`;

                router.push({
                    pathname: targetPath,
                    params: {
                        surah: isMushaf ? (item.sectionId || item.surahNumber) : item.surahNumber,
                        ayah: item.ayahNumber,
                        type: item.viewType || item.type || 'surah'
                    }
                });
            }}
            onLongPress={() => {
                Alert.alert(
                    "Remove Bookmark",
                    "Are you sure you want to remove this bookmark?",
                    [
                        { text: "Cancel", style: "cancel" },
                        { text: "Remove", onPress: () => toggleBookmark(item), style: "destructive" }
                    ]
                );
            }}
        >
            <View style={styles.cardHeader}>
                <View style={styles.titleColumn}>
                    <Text style={[styles.surahNameLarge, { color: colors.primary }]}>
                        {item.surahName}
                    </Text>
                    <Text style={[styles.displayTitle, { color: colors.textTertiary }]}>
                        {item.displayTitle}
                    </Text>
                </View>
                <View style={[styles.ayahBadge, { backgroundColor: colors.accent }]}>
                    <Text style={styles.ayahBadgeText}>{item.ayahNumber}</Text>
                </View>
            </View>

            {/* Meta Row (Juz, Page, etc) */}
            <View style={styles.metaRow}>
                {item.juz && <Text style={[styles.metaBadge, { backgroundColor: colors.surfaceVariant, color: colors.textSecondary }]}>Juz {item.juz}</Text>}
                {item.page && <Text style={[styles.metaBadge, { backgroundColor: colors.surfaceVariant, color: colors.textSecondary }]}>Page {item.page}</Text>}
                {item.ruku && <Text style={[styles.metaBadge, { backgroundColor: colors.surfaceVariant, color: colors.textSecondary }]}>Ruku {item.ruku}</Text>}
                {item.hizb && <Text style={[styles.metaBadge, { backgroundColor: colors.surfaceVariant, color: colors.textSecondary }]}>Hizb {item.hizb}</Text>}
            </View>

            <Text
                style={[styles.arabicPreview, { color: colors.textPrimary, fontFamily: settings.arabicFont || 'IndoPak' }]}
                numberOfLines={2}
            >
                {item.arabicPreview || item.text}
            </Text>

            {item.translation && (
                <Text style={[styles.translationText, { color: colors.textSecondary }]} numberOfLines={2}>
                    {item.translation}
                </Text>
            )}

            <View style={styles.cardFooter}>
                <View style={styles.badgeRow}>
                    <Ionicons name="time-outline" size={14} color={colors.textTertiary} />
                    <Text style={[styles.dateText, { color: colors.textTertiary, marginLeft: 4 }]}>
                        {new Date(item.dateAdded).toLocaleDateString()}
                    </Text>
                </View>
                <View style={[styles.bookmarkIconCircle, { backgroundColor: colors.accent + '20' }]}>
                    <Ionicons name="bookmark" size={18} color={colors.accent} />
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.header}>
                <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>
                    Bookmarks
                </Text>
            </View>

            {bookmarks.length === 0 ? (
                <View style={styles.emptyState}>
                    <Ionicons name="bookmark-outline" size={80} color={colors.textTertiary} />
                    <Text style={[styles.title, { color: colors.textPrimary }]}>
                        No Bookmarks Yet
                    </Text>
                    <Text style={[styles.message, { color: colors.textSecondary }]}>
                        Bookmark ayahs while reading to save them here for easy access.
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={bookmarks}
                    renderItem={renderBookmark}
                    keyExtractor={(item, index) => `${item.surahNumber}-${item.ayahNumber}-${index}`}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                />
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        padding: Spacing.lg,
        alignItems: 'center',
        paddingBottom: Spacing.md,
    },
    headerTitle: {
        fontSize: FontSizes.heading1,
        fontWeight: 'bold',
    },
    listContent: {
        padding: Spacing.md,
    },
    bookmarkCard: {
        borderRadius: 12,
        padding: Spacing.md,
        marginBottom: Spacing.md,
        borderWidth: 1,
    },
    bookmarkCard: {
        borderRadius: 20,
        padding: Spacing.lg,
        marginBottom: Spacing.lg,
        borderWidth: 2,
        borderColor: '#D4AF37', // Royal Gold
        backgroundColor: '#FDFBF7', // Fine Parchment
        elevation: 6,
        shadowColor: '#1b4332',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.md,
        paddingBottom: Spacing.xs,
        borderBottomWidth: 1.5,
        borderBottomColor: '#D4AF3730',
    },
    titleColumn: {
        flex: 1,
    },
    surahNameLarge: {
        fontSize: 24,
        fontWeight: '900',
        color: '#1b4332', // Emerald Green
        letterSpacing: -0.5,
    },
    displayTitle: {
        fontSize: 12,
        fontWeight: '700',
        color: '#856404',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    ayahBadge: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#1b4332',
        borderWidth: 2,
        borderColor: '#D4AF37',
        justifyContent: 'center',
        alignItems: 'center',
    },
    ayahBadgeText: {
        color: '#D4AF37',
        fontSize: 14,
        fontWeight: 'bold',
    },
    metaRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: Spacing.md,
        gap: 8,
    },
    metaBadge: {
        fontSize: 11,
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 15,
        fontWeight: '700',
        backgroundColor: '#1b433215',
        color: '#1b4332',
        borderWidth: 1,
        borderColor: '#1b433230',
        overflow: 'hidden',
    },
    arabicPreview: {
        fontSize: 32,
        textAlign: 'right',
        color: '#1b4332',
        marginVertical: Spacing.sm,
        fontFamily: 'IndoPak',
        lineHeight: 48,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: Spacing.md,
        paddingTop: Spacing.sm,
        borderTopWidth: 1,
        borderTopColor: '#D4AF3720',
    },
    dateText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#1b433280',
    },
    translationText: {
        fontSize: 16,
        fontStyle: 'italic',
        lineHeight: 24,
        color: '#2d3436',
        paddingLeft: Spacing.sm,
        borderLeftWidth: 3,
        borderLeftColor: '#D4AF37',
    },
    badgeRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    bookmarkIconCircle: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#1b433210',
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: Spacing.xl,
    },
    title: {
        fontSize: FontSizes.heading2,
        fontWeight: '600',
        marginTop: Spacing.lg,
        marginBottom: Spacing.sm,
    },
    message: {
        fontSize: FontSizes.body,
        textAlign: 'center',
        lineHeight: 24,
    },
});
