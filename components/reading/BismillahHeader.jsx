import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { useSettings } from '../../contexts/SettingsContext';
import { FontSizes, Spacing } from '../../constants/Layout';
import { Colors } from '../../constants/Colors';

export default function BismillahHeader() {
    const { colors } = useTheme();
    const { settings } = useSettings();

    return (
        <View style={styles.container}>
            <Text style={[styles.text, { color: colors.primary, fontFamily: settings.arabicFont || 'IndoPak' }]}>
                بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        paddingVertical: 24,
        marginBottom: 8,
    },
    text: {
        fontSize: 26,
        fontFamily: 'IndoPak',
    },
});
