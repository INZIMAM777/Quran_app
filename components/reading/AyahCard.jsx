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
        paddingVertical: Spacing.lg,
        paddingHorizontal: Spacing.md,
        borderBottomWidth: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.md,
    },
    ayahNumberBadge: {
        width: 30,
        height: 30,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
    },
    ayahNumber: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#FFF',
    },
    actions: {
        flexDirection: 'row',
    },
    actionButton: {
        marginLeft: Spacing.md,
    },
    arabicText: {
        textAlign: 'right',
        marginBottom: Spacing.md,
        writingDirection: 'rtl',
    },
    translationText: {
        fontSize: FontSizes.body,
        lineHeight: FontSizes.body * LineHeights.normal,
    },
});
