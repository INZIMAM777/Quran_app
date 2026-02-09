import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';
import { Spacing, BorderRadius } from '../../constants/Layout';
import { FontSizes } from '../../constants/Fonts';

export default function SettingsScreen() {
    const { colors, themeMode, setTheme, isDark } = useTheme();

    const SettingRow = ({ icon, title, subtitle, onPress, showArrow = true }) => (
        <TouchableOpacity
            style={[styles.settingRow, { backgroundColor: colors.surface, borderColor: colors.border }]}
            onPress={onPress}
        >
            <View style={styles.settingLeft}>
                <Ionicons name={icon} size={24} color={colors.primary} />
                <View style={styles.settingText}>
                    <Text style={[styles.settingTitle, { color: colors.textPrimary }]}>
                        {title}
                    </Text>
                    {subtitle && (
                        <Text style={[styles.settingSubtitle, { color: colors.textSecondary }]}>
                            {subtitle}
                        </Text>
                    )}
                </View>
            </View>
            {showArrow && (
                <Ionicons name="chevron-forward" size={20} color={colors.textTertiary} />
            )}
        </TouchableOpacity>
    );

    const ThemeSelector = () => (
        <View style={[styles.themeSelector, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={[styles.themeSelectorTitle, { color: colors.textPrimary }]}>
                Theme Mode
            </Text>
            <View style={styles.themeButtons}>
                {['light', 'dark', 'auto'].map((mode) => (
                    <TouchableOpacity
                        key={mode}
                        style={[
                            styles.themeButton,
                            { borderColor: colors.border },
                            themeMode === mode && { backgroundColor: colors.primary, borderColor: colors.primary },
                        ]}
                        onPress={() => setTheme(mode)}
                    >
                        <Text
                            style={[
                                styles.themeButtonText,
                                { color: colors.textPrimary },
                                themeMode === mode && { color: '#FFFFFF' },
                            ]}
                        >
                            {mode.charAt(0).toUpperCase() + mode.slice(1)}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.header}>
                <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>
                    Settings
                </Text>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Theme Section */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
                        APPEARANCE
                    </Text>
                    <ThemeSelector />
                </View>

                {/* Reading Preferences */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
                        READING PREFERENCES
                    </Text>
                    <SettingRow
                        icon="text-outline"
                        title="Font Size"
                        subtitle="Adjust text size"
                        onPress={() => { }}
                    />
                    <SettingRow
                        icon="language-outline"
                        title="Translation"
                        subtitle="Sahih International"
                        onPress={() => { }}
                    />
                    <SettingRow
                        icon="eye-outline"
                        title="Show Translation"
                        subtitle="Display by default"
                        onPress={() => { }}
                    />
                </View>

                {/* Audio Settings */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
                        AUDIO
                    </Text>
                    <SettingRow
                        icon="mic-outline"
                        title="Reciter"
                        subtitle="Mishary Rashid Alafasy"
                        onPress={() => { }}
                    />
                    <SettingRow
                        icon="play-circle-outline"
                        title="Auto-play Next Ayah"
                        subtitle="Coming soon"
                        onPress={() => { }}
                    />
                </View>

                {/* About */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
                        ABOUT
                    </Text>
                    <SettingRow
                        icon="information-circle-outline"
                        title="App Version"
                        subtitle="1.0.0"
                        showArrow={false}
                    />
                    <SettingRow
                        icon="cloud-outline"
                        title="Data Source"
                        subtitle="AlQuran Cloud API"
                        showArrow={false}
                    />
                    <SettingRow
                        icon="shield-checkmark-outline"
                        title="Privacy"
                        subtitle="No ads, no tracking"
                        showArrow={false}
                    />
                </View>

                <View style={styles.footer}>
                    <Text style={[styles.footerText, { color: colors.textTertiary }]}>
                        Made with ❤️ for the Ummah
                    </Text>
                    <Text style={[styles.footerText, { color: colors.textTertiary }]}>
                        QuranFlow • 100% Halal
                    </Text>
                </View>
            </ScrollView>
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
    },
    headerTitle: {
        fontSize: FontSizes.heading1,
        fontWeight: 'bold',
    },
    content: {
        flex: 1,
        padding: Spacing.md,
    },
    section: {
        marginBottom: Spacing.lg,
    },
    sectionTitle: {
        fontSize: FontSizes.caption,
        fontWeight: '600',
        marginBottom: Spacing.sm,
        marginLeft: Spacing.xs,
        letterSpacing: 0.5,
    },
    settingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: Spacing.md,
        borderRadius: BorderRadius.medium,
        borderWidth: 1,
        marginBottom: Spacing.sm,
    },
    settingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    settingText: {
        marginLeft: Spacing.md,
        flex: 1,
    },
    settingTitle: {
        fontSize: FontSizes.body,
        fontWeight: '500',
        marginBottom: 2,
    },
    settingSubtitle: {
        fontSize: FontSizes.caption,
    },
    themeSelector: {
        padding: Spacing.md,
        borderRadius: BorderRadius.medium,
        borderWidth: 1,
    },
    themeSelectorTitle: {
        fontSize: FontSizes.body,
        fontWeight: '500',
        marginBottom: Spacing.md,
    },
    themeButtons: {
        flexDirection: 'row',
        gap: Spacing.sm,
    },
    themeButton: {
        flex: 1,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.small,
        borderWidth: 1,
        alignItems: 'center',
    },
    themeButtonText: {
        fontSize: FontSizes.body,
        fontWeight: '500',
    },
    footer: {
        alignItems: 'center',
        paddingVertical: Spacing.xl,
    },
    footerText: {
        fontSize: FontSizes.caption,
        marginBottom: Spacing.xs,
    },
});
