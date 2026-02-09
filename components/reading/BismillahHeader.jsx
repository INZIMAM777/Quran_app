import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { FontSizes, Spacing } from '../../constants/Layout'; // Using Layout for Spacing, check exports
// Wait, Layout usually exports Layout, Spacing is in Layout.js?
// Let's check imports in other files. constant/Layout.js usually exports Spacing.
import { Colors } from '../../constants/Colors';

export default function BismillahHeader() {
    const { colors } = useTheme();

    return (
        <View style={styles.container}>
            <Text style={[styles.text, { color: colors.primary }]}>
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
        fontSize: 24,
        fontWeight: 'bold',
        fontFamily: 'System', // Should be Arabic font
    },
});
