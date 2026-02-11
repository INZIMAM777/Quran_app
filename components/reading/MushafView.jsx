import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { PinchGestureHandler, State, GestureHandlerRootView } from 'react-native-gesture-handler';
import { useTheme } from '../../contexts/ThemeContext';
import { useSettings } from '../../contexts/SettingsContext';
import { QURAN_FONTS } from '../../constants/Fonts';
import { Spacing } from '../../constants/Layout';

export default function MushafView({ surah, onAyahPress, currentAyahNumber, fontSize: initialFontSize, onFontSizeChange }) {
    const { colors } = useTheme();
    const { settings } = useSettings();
    const arabicFont = settings.arabicFont || 'IndoPak';
    const fontMeta = QURAN_FONTS.find(f => f.id === arabicFont) || QURAN_FONTS[0];
    const [localFontSize, setLocalFontSize] = useState(initialFontSize || 32);
    const baseFontSize = useRef(initialFontSize || 32);

    if (!surah || !surah.ayahs) return null;

    const showBismillah = surah.number !== 1 && surah.number !== 9;

    const onPinchGestureEvent = (event) => {
        const scale = event.nativeEvent.scale;
        let newSize = baseFontSize.current * scale;

        // Boundaries
        if (newSize < 20) newSize = 20;
        if (newSize > 80) newSize = 80;

        setLocalFontSize(newSize);
    };

    const onPinchHandlerStateChange = (event) => {
        if (event.nativeEvent.oldState === State.ACTIVE) {
            baseFontSize.current = localFontSize;
            if (onFontSizeChange) {
                onFontSizeChange(localFontSize);
            }
        }
    };

    // Use either the prop or the local state during active gesture
    const activeFontSize = localFontSize;
    const lineHeight = activeFontSize * 1.8;

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <PinchGestureHandler
                onGestureEvent={onPinchGestureEvent}
                onHandlerStateChange={onPinchHandlerStateChange}
            >
                <ScrollView
                    style={[styles.container, { backgroundColor: '#fff' }]}
                    contentContainerStyle={styles.content}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Madani Style Frame */}
                    {/* Outer Green Pattern Border */}
                    <View style={styles.frameOuter}>
                        {/* Inner Decorative Border */}
                        <View style={styles.frameInner}>
                            {/* Content Area */}
                            <View style={styles.contentArea}>

                                {/* Corner Decorations */}
                                <View style={[styles.cornerDecor, styles.cornerTL]} />
                                <View style={[styles.cornerDecor, styles.cornerTR]} />
                                <View style={[styles.cornerDecor, styles.cornerBL]} />
                                <View style={[styles.cornerDecor, styles.cornerBR]} />

                                {showBismillah ? (
                                    <View style={styles.headerSection}>
                                        {/* Surah Name Banner Box */}
                                        <View style={styles.surahBanner}>
                                            <View style={styles.surahBannerInner}>
                                                <Text style={[styles.surahBannerText, { fontFamily: arabicFont }]}>
                                                    سُورَةُ {surah.name.replace('سُورَةُ ', '')}
                                                </Text>
                                            </View>
                                        </View>

                                        {/* Bismillah */}
                                        <Text style={[styles.bismillahText, { fontSize: activeFontSize, fontFamily: arabicFont }]}>
                                            بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                                        </Text>
                                    </View>
                                ) : null}

                                <View style={styles.textWrapper}>
                                    {surah.ayahs.map((ayah) => (
                                        <Text
                                            key={ayah.number}
                                            style={[
                                                styles.arabicText,
                                                {
                                                    color: currentAyahNumber === ayah.numberInSurah ? '#d35400' : '#000',
                                                    fontSize: activeFontSize,
                                                    lineHeight: lineHeight * fontMeta.lineHeightMultiplier / 1.8,
                                                    fontFamily: arabicFont,
                                                }
                                            ]}
                                            onPress={() => onAyahPress(ayah)}
                                        >
                                            {ayah.text}
                                            <Text style={[styles.ayahMarker, { fontSize: activeFontSize * 0.9 }]}>
                                                {' \u06dd'}{ayah.numberInSurah.toLocaleString('ar-EG')}{' '}
                                            </Text>
                                            {" "}
                                        </Text>
                                    ))}
                                </View>

                                {/* Page Footer */}
                                <View style={styles.pageFooter}>
                                    <View style={styles.pageNumberCircle}>
                                        <Text style={styles.pageNumber}>{surah.number.toLocaleString('ar-EG')}</Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </PinchGestureHandler>
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        padding: 4,
        minHeight: '100%',
    },
    // Madani Frame Styles
    frameOuter: {
        flex: 1,
        borderWidth: 6,
        borderColor: '#1b4332', // Deep Dark Green
        borderRadius: 2,
        backgroundColor: '#f1f8e9', // Very faint green background for border area
        padding: 3,
    },
    frameInner: {
        flex: 1,
        borderWidth: 2,
        borderColor: '#2d6a4f', // Medium Green
        borderStyle: 'dashed', // Simulates the patterned edge
        borderRadius: 2,
        backgroundColor: '#fff', // White paper inside
    },
    contentArea: {
        flex: 1,
        paddingHorizontal: 14,
        paddingVertical: 20,
        position: 'relative',
    },
    // Corner Patterns
    cornerDecor: {
        position: 'absolute',
        width: 30,
        height: 30,
        borderColor: '#1b4332',
        borderWidth: 4,
    },
    cornerTL: { top: -2, left: -2, borderRightWidth: 0, borderBottomWidth: 0, borderTopLeftRadius: 0 },
    cornerTR: { top: -2, right: -2, borderLeftWidth: 0, borderBottomWidth: 0, borderTopRightRadius: 0 },
    cornerBL: { bottom: -2, left: -2, borderRightWidth: 0, borderTopWidth: 0, borderBottomLeftRadius: 0 },
    cornerBR: { bottom: -2, right: -2, borderLeftWidth: 0, borderTopWidth: 0, borderBottomRightRadius: 0 },

    // Header Section
    headerSection: {
        marginBottom: 20,
        alignItems: 'center',
    },
    surahBanner: {
        width: '100%',
        backgroundColor: '#e8f5e9', // Light green fill
        borderWidth: 1,
        borderColor: '#1b4332',
        marginBottom: 15,
        padding: 3,
    },
    surahBannerInner: {
        borderWidth: 1,
        borderColor: '#1b4332',
        borderStyle: 'dashed',
        paddingVertical: 6,
        alignItems: 'center',
        backgroundColor: '#fff', // White inside the banner
    },
    surahBannerText: {
        fontFamily: 'IndoPak',
        fontSize: 22,
        color: '#1b4332',
    },
    bismillahText: {
        fontFamily: 'IndoPak',
        textAlign: 'center',
        marginTop: 5,
        color: '#000',
    },

    // Text
    textWrapper: {
        flexDirection: 'row-reverse',
        flexWrap: 'wrap',
        justifyContent: 'center',
    },
    arabicText: {
        textAlign: 'center',
        writingDirection: 'rtl',
        fontFamily: 'IndoPak',
    },
    ayahMarker: {
        color: '#1b4332', // Green markers matching standard
        fontWeight: 'normal',
    },
    // Footer
    pageFooter: {
        marginTop: 30,
        alignItems: 'center',
        justifyContent: 'center',
    },
    pageNumberCircle: {
        width: 30,
        height: 30,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: '#1b4332',
        alignItems: 'center',
        justifyContent: 'center',
    },
    pageNumber: {
        fontSize: 14,
        color: '#1b4332',
        fontWeight: 'bold',
    },
});
