import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useState, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../contexts/ThemeContext';
import { useSettings } from '../../contexts/SettingsContext';
import { getAllSurahs } from '../../services/api';
import { Spacing } from '../../constants/Layout';
import { FontSizes } from '../../constants/Fonts';
import LastReadBanner from '../../components/home/LastReadBanner';
import Logo from '../../components/common/Logo';

export default function SurahListScreen() {
    const { colors } = useTheme();
    const { settings } = useSettings();
    const router = useRouter();
    const [surahs, setSurahs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadSurahs();
    }, []);

    const loadSurahs = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getAllSurahs();
            setSurahs(data);
        } catch (err) {
            setError('Failed to load Surahs. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const renderSurahCard = ({ item }) => (
        <TouchableOpacity
            style={[
                styles.surahCard,
                { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
            onPress={() => router.push(`/surah/${item.number}`)}
        >
            <View style={styles.surahNumberContainer}>
                <View
                    style={[
                        styles.surahNumberCircle,
                        { backgroundColor: colors.primary + '20', borderColor: colors.primary },
                    ]}
                >
                    <Text style={[styles.surahNumber, { color: colors.primary }]}>
                        {item.number}
                    </Text>
                </View>
            </View>

            <View style={styles.surahInfo}>
                <Text style={[styles.surahArabicName, { color: colors.textPrimary }]}>
                    {item.name}
                </Text>
                <Text style={[styles.surahEnglishName, { color: colors.textSecondary }]}>
                    {item.englishName} • {item.englishNameTranslation}
                </Text>
                <Text style={[styles.surahMeta, { color: colors.textTertiary }]}>
                    {item.revelationType} • {item.numberOfAyahs} Ayahs
                </Text>
            </View>

            <View style={styles.arrowContainer}>
                <Text style={[styles.arrow, { color: colors.textTertiary }]}>›</Text>
            </View>
        </TouchableOpacity>
    );

    if (loading) {
        return (
            <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
                <View style={styles.centerContent}>
                    <Logo size={120} />
                    <View style={{ height: Spacing.xl }} />
                    <ActivityIndicator size="large" color={colors.primary} />
                    <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
                        Loading Quran...
                    </Text>
                </View>
            </SafeAreaView>
        );
    }

    if (error) {
        return (
            <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
                <View style={styles.centerContent}>
                    <Text style={[styles.errorText, { color: colors.error }]}>{error}</Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.header}>
                <Logo size={60} color={colors.primary} />
                <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>
                    Listen & Understand
                </Text>
                <Text style={[styles.headerSubtitle, { color: colors.primary, fontFamily: settings.arabicFont || 'IndoPak' }]}>
                    بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                </Text>
            </View>

            <FlatList
                data={surahs}
                renderItem={renderSurahCard}
                keyExtractor={(item) => item.number.toString()}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={<LastReadBanner />}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    centerContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: Spacing.lg,
    },
    loadingText: {
        marginTop: Spacing.md,
        fontSize: FontSizes.body,
    },
    errorText: {
        fontSize: FontSizes.body,
        textAlign: 'center',
    },
    header: {
        padding: Spacing.lg,
        paddingTop: Spacing.md,
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: FontSizes.heading1,
        fontWeight: 'bold',
        marginBottom: Spacing.xs,
    },
    headerSubtitle: {
        fontSize: 34,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: Spacing.sm,
    },
    listContent: {
        padding: Spacing.md,
    },
    surahCard: {
        flexDirection: 'row',
        padding: Spacing.md,
        marginBottom: Spacing.md,
        borderRadius: 16,
        borderWidth: 1.5,
        alignItems: 'center',
    },
    surahNumberContainer: {
        marginRight: Spacing.md,
    },
    surahNumberCircle: {
        width: 52,
        height: 52,
        borderRadius: 26,
        borderWidth: 2,
        borderColor: '#1b4332',
        backgroundColor: '#D4AF37', // Gold Medallion
        justifyContent: 'center',
        alignItems: 'center',
    },
    surahNumber: {
        fontSize: 20,
        fontWeight: '900',
        color: '#1b4332',
    },
    surahInfo: {
        flex: 1,
    },
    surahArabicName: {
        fontSize: FontSizes.heading3,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    surahEnglishName: {
        fontSize: FontSizes.body,
        marginBottom: 2,
    },
    surahMeta: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#4A7C59', // High visibility green
    },
    arrowContainer: {
        marginLeft: Spacing.sm,
    },
    arrow: {
        fontSize: 32,
        fontWeight: '300',
    },
});
