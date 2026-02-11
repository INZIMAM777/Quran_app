import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../contexts/ThemeContext';
import { useSettings } from '../../../contexts/SettingsContext';
import qaidaData from '../../../assets/data/qaida.json';

export default function LessonScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { colors, isDark } = useTheme();
    const { settings } = useSettings();
    const [lesson, setLesson] = useState(null);

    useEffect(() => {
        if (id) {
            const currentLesson = qaidaData.lessons.find(l => l.id.toString() === id.toString());
            if (currentLesson) {
                setLesson(currentLesson);
            }
        }
    }, [id]);

    if (!lesson) {
        return (
            <SafeAreaView style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <Text>Loading Lesson...</Text>
            </SafeAreaView>
        );
    }

    const renderLetter = ({ item }) => (
        <View
            style={[
                styles.letterCard,
                {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                }
            ]}
        >
            <Text style={[styles.letterText, { color: colors.textPrimary, fontFamily: settings.arabicFont || 'IndoPak' }]}>{item.text}</Text>
            <Text style={[styles.romanText, { color: colors.textSecondary }]}>{item.roman}</Text>
        </View>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
            <Stack.Screen
                options={{
                    headerTitle: lesson.title,
                    headerStyle: { backgroundColor: colors.surface },
                    headerTintColor: colors.textPrimary,
                    headerShadowVisible: false,
                    headerLeft: () => (
                        <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 15 }}>
                            <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
                        </TouchableOpacity>
                    )
                }}
            />

            <View style={styles.header}>
                <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{lesson.subtitle}</Text>
                <Text style={[styles.instruction, { color: colors.textTertiary }]}>{lesson.description}</Text>
            </View>

            <FlatList
                data={lesson.content}
                renderItem={renderLetter}
                keyExtractor={item => item.id}
                numColumns={3}
                contentContainerStyle={styles.gridContent}
                columnWrapperStyle={styles.columnWrapper}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        padding: 20,
        paddingTop: 10,
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0,0,0,0.05)',
    },
    subtitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    instruction: {
        fontSize: 14,
    },
    gridContent: {
        padding: 12,
    },
    columnWrapper: {
        // RTL Layout: Row Reverse ensures Index 0 (Alif) starts at the Right
        flexDirection: 'row-reverse',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    letterCard: {
        width: '31%', // Slight adjust for better fit
        aspectRatio: 0.9, // Slightly taller
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        borderWidth: 2, // Thicker border like traditional block
        elevation: 0, // Flat look like paper
    },
    letterText: {
        fontSize: 52,
        fontFamily: 'IndoPak',
        marginBottom: 2,
    },
    romanText: {
        fontSize: 12,
        fontWeight: '600',
        opacity: 0.7,
    },
});
