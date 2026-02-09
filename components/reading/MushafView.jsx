import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { PinchGestureHandler, State, GestureHandlerRootView } from 'react-native-gesture-handler';
import { useTheme } from '../../contexts/ThemeContext';
import { Spacing } from '../../constants/Layout';

export default function MushafView({ surah, onAyahPress, currentAyahNumber, fontSize: initialFontSize, onFontSizeChange }) {
    const { colors } = useTheme();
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
                    style={styles.container}
                    contentContainerStyle={styles.content}
                    showsVerticalScrollIndicator={false}
                >
                    {showBismillah && (
                        <View style={styles.bismillahContainer}>
                            <Text style={[styles.bismillahText, { color: colors.primary, fontSize: activeFontSize }]}>
                                بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                            </Text>
                        </View>
                    )}

                    <View style={styles.textWrapper}>
                        {surah.ayahs.map((ayah) => (
                            <Text
                                key={ayah.number}
                                style={[
                                    styles.arabicText,
                                    {
                                        color: currentAyahNumber === ayah.numberInSurah ? colors.primary : colors.textPrimary,
                                        fontSize: activeFontSize,
                                        lineHeight: lineHeight,
                                    }
                                ]}
                                onPress={() => onAyahPress(ayah)}
                            >
                                {ayah.text}
                                <Text style={[styles.ayahNumberCircle, { color: colors.primary, fontSize: activeFontSize * 0.5 }]}>
                                    ({ayah.numberInSurah})
                                </Text>
                                {" "}
                            </Text>
                        ))}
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
        padding: Spacing.lg,
        paddingBottom: 100,
    },
    bismillahContainer: {
        alignItems: 'center',
        paddingVertical: 30,
        marginBottom: 10,
    },
    bismillahText: {
        fontWeight: 'bold',
        textAlign: 'center',
    },
    textWrapper: {
        flexDirection: 'row-reverse',
        flexWrap: 'wrap',
        justifyContent: 'center',
    },
    arabicText: {
        textAlign: 'center',
        writingDirection: 'rtl',
    },
    ayahNumberCircle: {
        fontWeight: 'bold',
        opacity: 0.7,
    },
});
