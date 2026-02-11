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
            onPress={() => router.push(`/surah/${item.surahNumber}`)}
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
                <View style={[styles.surahBadge, { backgroundColor: colors.primary + '20' }]}>
                    <Text style={[styles.surahBadgeText, { color: colors.primary }]}>
                        {item.surahName}
                    </Text>
                </View>
                <Text style={[styles.ayahNumber, { color: colors.textSecondary }]}>
                    Ayah {item.ayahNumber}
                </Text>
            </View>

            <Text
                style={[styles.arabicPreview, { color: colors.textPrimary, fontFamily: settings.arabicFont || 'IndoPak' }]}
                numberOfLines={2}
            >
                {item.arabicPreview}
            </Text>

            <View style={styles.cardFooter}>
                <Text style={[styles.dateText, { color: colors.textTertiary }]}>
                    {new Date(item.dateAdded).toLocaleDateString()}
                </Text>
                <Ionicons name="bookmark" size={20} color={colors.accent} />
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
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    surahBadge: {
        paddingHorizontal: Spacing.sm,
        paddingVertical: 4,
        borderRadius: 4,
    },
    surahBadgeText: {
        fontSize: FontSizes.caption,
        fontWeight: '600',
    },
    ayahNumber: {
        fontSize: FontSizes.caption,
    },
    arabicPreview: {
        fontSize: FontSizes.heading3,
        textAlign: 'right',
        marginVertical: Spacing.sm,
        fontFamily: 'IndoPak',
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: Spacing.sm,
    },
    dateText: {
        fontSize: FontSizes.small,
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
