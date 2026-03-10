import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { useSettings } from '../../contexts/SettingsContext';
import { FontSizes, LineHeights } from '../../constants/Fonts';
import { Spacing } from '../../constants/Layout';
import { Ionicons } from '@expo/vector-icons';

export default function AyahCard({
    ayah,
    showTranslation = true,
    fontSize = FontSizes.arabicLarge,
    onPlay,
    onBookmark,
    isBookmarked = false,
    isPlaying = false,
}) {
    const { colors } = useTheme();
    const { settings } = useSettings();

    return (
        <View style={[
            styles.container,
            { borderBottomColor: colors.divider },
            isPlaying && { backgroundColor: colors.primary + '10' } // 10% opacity primary color background
        ]}>
            {/* Header with Ayah Meta */}
            <View style={styles.header}>
                <View style={[styles.ayahNumberBadge, { backgroundColor: colors.ayahNumberBg }]}>
                    <Text style={styles.ayahNumber}>{ayah.numberInSurah}</Text>
                </View>

                <View style={styles.actions}>
                    <TouchableOpacity onPress={onPlay} style={styles.actionButton}>
                        <Ionicons
                            name={isPlaying ? "pause-circle-outline" : "play-circle-outline"}
                            size={24}
                            color={colors.primary}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={onBookmark} style={styles.actionButton}>
                        <Ionicons
                            name={isBookmarked ? "bookmark" : "bookmark-outline"}
                            size={22}
                            color={isBookmarked ? colors.accent : colors.textTertiary}
                        />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Arabic Text */}
            <Text
                style={[
                    styles.arabicText,
                    {
                        color: isPlaying ? colors.primary : colors.textPrimary,
                        fontSize: fontSize,
                        lineHeight: fontSize * LineHeights.arabicNormal,
                        fontFamily: settings.arabicFont || 'IndoPak',
                    }
                ]}
            >
                {ayah.text}
            </Text>

            {/* Translation */}
            {showTranslation && (
                <Text
                    style={[
                        styles.translationText,
                        { color: colors.textSecondary }
                    ]}
                >
                    {ayah.translation}
                </Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingVertical: Spacing.xl,
        paddingHorizontal: Spacing.md,
        borderRadius: 24,
        marginHorizontal: Spacing.md,
        marginVertical: Spacing.sm,
        borderWidth: 1.5,
        borderColor: '#D4AF3740', // Gold Tint
        backgroundColor: '#FDFBF7', // Parchment
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.lg,
        borderBottomWidth: 1,
        borderBottomColor: '#D4AF3720',
        paddingBottom: 8,
    },
    ayahNumberBadge: {
        width: 40,
        height: 40,
        borderRadius: 20,
        borderWidth: 2,
        borderColor: '#1b4332',
        backgroundColor: '#D4AF37', // Gold Medallion
        justifyContent: 'center',
        alignItems: 'center',
    },
    ayahNumber: {
        fontSize: 18,
        fontWeight: '900',
        color: '#1b4332',
    },
    actions: {
        flexDirection: 'row',
    },
    actionButton: {
        marginLeft: Spacing.md,
        backgroundColor: '#1b433210',
        padding: 6,
        borderRadius: 10,
    },
    arabicText: {
        textAlign: 'right',
        marginBottom: Spacing.lg,
        writingDirection: 'rtl',
        color: '#1b4332',
        lineHeight: 45,
    },
    translationText: {
        fontSize: 16,
        lineHeight: 26,
        color: '#2d3436',
        paddingLeft: Spacing.sm,
        borderLeftWidth: 3,
        borderLeftColor: '#D4AF37',
    },
});
