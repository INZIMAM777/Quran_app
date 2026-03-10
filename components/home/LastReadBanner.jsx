import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../../contexts/ThemeContext';
import { useLastRead } from '../../contexts/LastReadContext';
import { Spacing } from '../../constants/Layout';
import { FontSizes } from '../../constants/Fonts';
import { Ionicons } from '@expo/vector-icons';

export default function LastReadBanner() {
    const { colors } = useTheme();
    const { lastRead } = useLastRead();
    const router = useRouter();

    if (!lastRead) return null;

    return (
        <TouchableOpacity
            style={[styles.container, { backgroundColor: colors.accent + '20', borderColor: colors.accent }]}
            onPress={() => router.push(`/surah/${lastRead.surahNumber}`)}
        >
            <View style={styles.content}>
                <View style={styles.iconContainer}>
                    <Ionicons name="book" size={24} color={colors.accent} />
                </View>

                <View style={styles.textContainer}>
                    <Text style={[styles.label, { color: colors.textSecondary }]}>
                        Continue Reading
                    </Text>
                    <Text style={[styles.surahName, { color: colors.textPrimary }]}>
                        {lastRead.surahName}
                    </Text>
                    <Text style={[styles.ayahInfo, { color: colors.textSecondary }]}>
                        Reading Ayah <Text style={{ color: colors.accent, fontWeight: '900' }}>{lastRead.ayahNumber}</Text>
                    </Text>
                </View>

                <View style={[styles.actionButton, { backgroundColor: colors.accent }]}>
                    <Ionicons name="arrow-forward" size={20} color="#FFF" />
                </View>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        borderRadius: 12,
        marginBottom: Spacing.lg,
        borderWidth: 1,
        overflow: 'hidden',
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
    },
    iconContainer: {
        marginRight: Spacing.md,
    },
    textContainer: {
        flex: 1,
    },
    label: {
        fontSize: FontSizes.caption,
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 2,
    },
    surahName: {
        fontSize: FontSizes.heading3,
        fontWeight: 'bold',
        marginBottom: 2,
    },
    ayahInfo: {
        fontSize: 14,
        fontWeight: 'bold',
    },
    actionButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
