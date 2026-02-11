import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Modal } from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';
import { useSettings } from '../../contexts/SettingsContext';
import { RECITERS } from '../../services/api';
import { Spacing, BorderRadius } from '../../constants/Layout';
import { FontSizes, QURAN_FONTS } from '../../constants/Fonts';

export default function SettingsScreen() {
    const { colors, themeMode, setTheme } = useTheme();
    const { settings, updateSetting } = useSettings();
    const [showReciterModal, setShowReciterModal] = useState(false);
    const [showFontModal, setShowFontModal] = useState(false);

    const currentFont = QURAN_FONTS.find(f => f.id === settings.arabicFont) || QURAN_FONTS[0];

    const SettingRow = ({ icon, title, subtitle, onPress, showArrow = true, children }) => (
        <TouchableOpacity
            style={[styles.settingRow, { backgroundColor: colors.surface, borderColor: colors.border }]}
            onPress={onPress}
            disabled={!onPress}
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
            {children ? children : showArrow && (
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
                            { borderColor: colors.border, backgroundColor: 'transparent' },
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
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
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

                    <View style={[styles.settingRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                        <View style={styles.settingLeft}>
                            <Ionicons name="text-outline" size={24} color={colors.primary} />
                            <View style={styles.settingText}>
                                <Text style={[styles.settingTitle, { color: colors.textPrimary }]}>Font Size ({Math.round(settings.fontSize)}px)</Text>
                                <Text style={[styles.settingSubtitle, { color: colors.textSecondary }]}>Adjust Arabic text size</Text>
                            </View>
                        </View>
                        <View style={styles.fontControls}>
                            <TouchableOpacity
                                style={[styles.fontBtn, { backgroundColor: colors.primary + '20' }]}
                                onPress={() => updateSetting('fontSize', Math.max(20, settings.fontSize - 2))}
                            >
                                <Ionicons name="remove" size={20} color={colors.primary} />
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.fontBtn, { backgroundColor: colors.primary + '20', marginLeft: 8 }]}
                                onPress={() => updateSetting('fontSize', Math.min(80, settings.fontSize + 2))}
                            >
                                <Ionicons name="add" size={20} color={colors.primary} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <SettingRow
                        icon="text-outline"
                        title="Arabic Font"
                        subtitle={`${currentFont.name} (${currentFont.style})`}
                        onPress={() => setShowFontModal(true)}
                    />

                    <SettingRow
                        icon="eye-outline"
                        title="Show Translation"
                        subtitle="Display verse meaning"
                        showArrow={false}
                    >
                        <Switch
                            value={settings.showTranslation}
                            onValueChange={(val) => updateSetting('showTranslation', val)}
                            trackColor={{ false: colors.border, true: colors.primary + '80' }}
                            thumbColor={settings.showTranslation ? colors.primary : '#f4f3f4'}
                        />
                    </SettingRow>

                    <SettingRow
                        icon="language-outline"
                        title="Translation Language"
                        subtitle="English (Sahih International)"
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
                        subtitle={RECITERS.find(r => r.id === settings.reciter)?.name || settings.reciter}
                        onPress={() => setShowReciterModal(true)}
                    />
                    <SettingRow
                        icon="play-circle-outline"
                        title="Auto-play Next"
                        subtitle="Continue to next verse"
                        showArrow={false}
                    >
                        <Switch
                            value={settings.autoPlayNext}
                            onValueChange={(val) => updateSetting('autoPlayNext', val)}
                            trackColor={{ false: colors.border, true: colors.primary + '80' }}
                            thumbColor={settings.autoPlayNext ? colors.primary : '#f4f3f4'}
                        />
                    </SettingRow>
                </View>

                {/* Reciter Modal */}
                <Modal
                    visible={showReciterModal}
                    transparent={true}
                    animationType="slide"
                    onRequestClose={() => setShowReciterModal(false)}
                >
                    <View style={[styles.modalOverlay, { backgroundColor: 'rgba(0,0,0,0.5)' }]}>
                        <View style={[styles.modalContent, { backgroundColor: colors.background }]}>
                            <View style={styles.modalHeader}>
                                <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>Choose Reciter</Text>
                                <TouchableOpacity onPress={() => setShowReciterModal(false)}>
                                    <Ionicons name="close" size={24} color={colors.textPrimary} />
                                </TouchableOpacity>
                            </View>
                            <ScrollView>
                                {RECITERS.map((reciter) => (
                                    <TouchableOpacity
                                        key={reciter.id}
                                        style={[
                                            styles.pickerItem,
                                            settings.reciter === reciter.id && { backgroundColor: colors.primary + '10' }
                                        ]}
                                        onPress={() => {
                                            updateSetting('reciter', reciter.id);
                                            setShowReciterModal(false);
                                        }}
                                    >
                                        <Text style={[
                                            styles.pickerItemName,
                                            { color: colors.textPrimary },
                                            settings.reciter === reciter.id && { color: colors.primary }
                                        ]}>
                                            {reciter.name}
                                        </Text>
                                        {settings.reciter === reciter.id && (
                                            <Ionicons name="checkmark" size={20} color={colors.primary} />
                                        )}
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>
                    </View>
                </Modal>

                {/* Font Picker Modal */}
                <Modal
                    visible={showFontModal}
                    transparent={true}
                    animationType="slide"
                    onRequestClose={() => setShowFontModal(false)}
                >
                    <View style={[styles.modalOverlay, { backgroundColor: 'rgba(0,0,0,0.5)' }]}>
                        <View style={[styles.modalContent, { backgroundColor: colors.background, height: '80%' }]}>
                            <View style={styles.modalHeader}>
                                <View>
                                    <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>Arabic Font</Text>
                                    <Text style={[{ fontSize: 12, color: colors.textSecondary, marginTop: 2 }]}>All fonts are saved offline</Text>
                                </View>
                                <TouchableOpacity onPress={() => setShowFontModal(false)}>
                                    <Ionicons name="close" size={24} color={colors.textPrimary} />
                                </TouchableOpacity>
                            </View>
                            <ScrollView showsVerticalScrollIndicator={false}>
                                {QURAN_FONTS.map((font) => {
                                    const isSelected = settings.arabicFont === font.id;
                                    return (
                                        <TouchableOpacity
                                            key={font.id}
                                            style={[
                                                styles.fontCard,
                                                {
                                                    backgroundColor: colors.surface,
                                                    borderColor: isSelected ? colors.primary : colors.border,
                                                    borderWidth: isSelected ? 2 : 1,
                                                }
                                            ]}
                                            onPress={() => {
                                                updateSetting('arabicFont', font.id);
                                            }}
                                        >
                                            <View style={styles.fontCardHeader}>
                                                <View style={{ flex: 1 }}>
                                                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                                        <Text style={[styles.fontCardName, { color: colors.textPrimary }]}>
                                                            {font.name}
                                                        </Text>
                                                        <View style={[
                                                            styles.styleBadge,
                                                            { backgroundColor: font.style === 'Nastaliq' ? '#e8f5e9' : '#e3f2fd' }
                                                        ]}>
                                                            <Text style={[
                                                                styles.styleBadgeText,
                                                                { color: font.style === 'Nastaliq' ? '#2e7d32' : '#1565c0' }
                                                            ]}>
                                                                {font.style}
                                                            </Text>
                                                        </View>
                                                    </View>
                                                    <Text style={[styles.fontCardDesc, { color: colors.textSecondary }]}>
                                                        {font.description}
                                                    </Text>
                                                </View>
                                                {isSelected && (
                                                    <View style={[styles.checkCircle, { backgroundColor: colors.primary }]}>
                                                        <Ionicons name="checkmark" size={16} color="#fff" />
                                                    </View>
                                                )}
                                            </View>
                                            <View style={[
                                                styles.fontPreviewBox,
                                                { backgroundColor: colors.background, borderColor: colors.border }
                                            ]}>
                                                <Text style={[
                                                    styles.fontPreviewText,
                                                    {
                                                        fontFamily: font.id,
                                                        color: colors.textPrimary,
                                                        lineHeight: 28 * font.lineHeightMultiplier,
                                                    }
                                                ]}>
                                                    {font.preview}
                                                </Text>
                                            </View>
                                        </TouchableOpacity>
                                    );
                                })}
                                <View style={{ height: 20 }} />
                            </ScrollView>
                        </View>
                    </View>
                </Modal>

                {/* About */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
                        ABOUT
                    </Text>
                    <SettingRow
                        icon="information-circle-outline"
                        title="App Version"
                        subtitle="1.1.0"
                        showArrow={false}
                    />
                    <SettingRow
                        icon="shield-checkmark-outline"
                        title="Privacy"
                        subtitle="No ads, no tracking - 100% Halal"
                        showArrow={false}
                    />
                </View>

                <View style={styles.footer}>
                    <Text style={[styles.footerText, { color: colors.textTertiary }]}>
                        Made with ❤️ for the Ummah
                    </Text>
                    <Text style={[styles.footerText, { color: colors.textTertiary }]}>
                        QuranFlow • Keep us in your Duas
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
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0,0,0,0.05)',
    },
    headerTitle: {
        fontSize: FontSizes.heading2,
        fontWeight: 'bold',
    },
    content: {
        flex: 1,
        padding: Spacing.md,
    },
    section: {
        marginBottom: Spacing.xl,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: '700',
        marginBottom: Spacing.sm,
        marginLeft: Spacing.xs,
        letterSpacing: 1.2,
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
        fontWeight: '600',
        marginBottom: 2,
    },
    settingSubtitle: {
        fontSize: FontSizes.caption,
        opacity: 0.7,
    },
    fontControls: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    fontBtn: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
    },
    themeSelector: {
        padding: Spacing.md,
        borderRadius: BorderRadius.medium,
        borderWidth: 1,
    },
    themeSelectorTitle: {
        fontSize: FontSizes.body,
        fontWeight: '600',
        marginBottom: Spacing.md,
    },
    themeButtons: {
        flexDirection: 'row',
        gap: Spacing.sm,
    },
    themeButton: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: BorderRadius.small,
        borderWidth: 1,
        alignItems: 'center',
    },
    themeButtonText: {
        fontSize: FontSizes.small,
        fontWeight: 'bold',
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: 'white',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: Spacing.lg,
        height: '60%',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.lg,
    },
    modalTitle: {
        fontSize: FontSizes.heading3,
        fontWeight: 'bold',
    },
    pickerItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: Spacing.md,
        borderRadius: 12,
        marginBottom: Spacing.xs,
    },
    pickerItemName: {
        fontSize: FontSizes.body,
    },
    footer: {
        alignItems: 'center',
        paddingVertical: Spacing.xl,
        marginTop: Spacing.lg,
    },
    footerText: {
        fontSize: FontSizes.caption,
        marginBottom: Spacing.xs,
        opacity: 0.8,
    },
    // Font picker styles
    fontCard: {
        borderRadius: 12,
        padding: Spacing.md,
        marginBottom: Spacing.md,
        borderWidth: 1,
    },
    fontCardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: Spacing.sm,
    },
    fontCardName: {
        fontSize: FontSizes.body,
        fontWeight: 'bold',
    },
    fontCardDesc: {
        fontSize: FontSizes.small,
        marginTop: 3,
    },
    styleBadge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
    },
    styleBadgeText: {
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    checkCircle: {
        width: 26,
        height: 26,
        borderRadius: 13,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 8,
    },
    fontPreviewBox: {
        borderRadius: 8,
        borderWidth: 1,
        paddingHorizontal: 12,
        paddingVertical: 10,
        alignItems: 'center',
        minHeight: 60,
        justifyContent: 'center',
    },
    fontPreviewText: {
        fontSize: 28,
        textAlign: 'center',
        writingDirection: 'rtl',
    },
});

