import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '../../contexts/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import qaidaData from '../../assets/data/qaida.json'; // Import the data we just created

export default function QaidaScreen() {
    const { colors, isDark } = useTheme();
    const router = useRouter();

    const renderItem = ({ item, index }) => (
        <TouchableOpacity
            style={[
                styles.lessonCard,
                {
                    backgroundColor: colors.surface,
                    borderColor: colors.border
                }
            ]}
            onPress={() => router.push({ pathname: '/qaida/lesson/[id]', params: { id: item.id } })}
        >
            <View style={[styles.lessonNumberBadge, { backgroundColor: colors.primary }]}>
                <Text style={styles.lessonNumberText}>{index + 1}</Text>
            </View>
            <View style={styles.lessonInfo}>
                <Text style={[styles.lessonTitle, { color: colors.textPrimary }]}>{item.title}</Text>
                <Text style={[styles.lessonSubtitle, { color: colors.textSecondary }]}>{item.subtitle}</Text>
                <Text style={[styles.lessonDesc, { color: colors.textTertiary }]} numberOfLines={2}>{item.description}</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color={colors.textTertiary} />
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
            <View style={styles.header}>
                <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Noorani Qaida</Text>
                <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>Learn the basics of Quranic Reading</Text>
            </View>

            <FlatList
                data={qaidaData.lessons}
                renderItem={renderItem}
                keyExtractor={item => item.id.toString()}
                contentContainerStyle={styles.listContent}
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
        paddingBottom: 10,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    headerSubtitle: {
        fontSize: 16,
    },
    listContent: {
        padding: 20,
    },
    lessonCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        marginBottom: 16,
        borderRadius: 16,
        borderWidth: 1,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    lessonNumberBadge: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    lessonNumberText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    lessonInfo: {
        flex: 1,
    },
    lessonTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    lessonSubtitle: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 4,
    },
    lessonDesc: {
        fontSize: 12,
    },
});
