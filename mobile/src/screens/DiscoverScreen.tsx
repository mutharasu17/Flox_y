import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    FlatList,
    Dimensions,
    SafeAreaView,
    StatusBar,
    Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { BackgroundGradient } from '../components/common/BackgroundGradient';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

const { width } = Dimensions.get('window');
const COLUMN_count = 2;
const CARD_GAP = 16;
const CARD_WIDTH = (width - 48 - CARD_GAP) / COLUMN_count;

const CATEGORIES = ['All', 'Worship', 'Study', 'Events', 'Faith'];

interface DiscoverItem {
    id: string;
    title: string;
    image: string;
    height: number;
    category: string;
}

const DATA: DiscoverItem[] = [
    {
        id: '1',
        title: 'Community\nService',
        image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80',
        height: 240,
        category: 'Events'
    },
    {
        id: '2',
        title: 'Youth Fellowship',
        image: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=800&q=80',
        height: 240,
        category: 'Worship'
    },
    {
        id: '3',
        title: 'Faith Conference',
        image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80',
        height: 240,
        category: 'Faith'
    },
    {
        id: '4',
        title: 'Bible Study',
        image: 'https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?auto=format&fit=crop&w=800&q=80',
        height: 240,
        category: 'Study'
    },
    {
        id: '5',
        title: 'Worship Night',
        image: 'https://images.unsplash.com/photo-1510936111840-65e151ad71bb?auto=format&fit=crop&w=800&q=80',
        height: 240,
        category: 'Worship'
    },
    {
        id: '6',
        title: 'Charity Run',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
        height: 240,
        category: 'Events'
    },
];

import { TabScreenWrapper } from '../components/common/TabScreenWrapper';

export default function DiscoverScreen() {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchText, setSearchText] = useState('');

    const renderHeader = () => (
        <View style={styles.headerContainer}>
            <Animated.View entering={FadeInDown.duration(800)}>
                <Text style={styles.headerTitle}>Discover</Text>
            </Animated.View>

            {/* Search Bar */}
            <Animated.View entering={FadeInDown.delay(200).duration(800)} style={styles.searchContainer}>
                <Ionicons name="search" size={20} color="#94a3b8" style={styles.searchIcon} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search moments, groups..."
                    placeholderTextColor="#64748b"
                    value={searchText}
                    onChangeText={setSearchText}
                />
            </Animated.View>

            {/* Filter Chips */}
            <Animated.View entering={FadeInDown.delay(400).duration(800)}>
                <FlatList
                    data={CATEGORIES}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    renderItem={({ item: cat }) => {
                        const isSelected = cat === selectedCategory;
                        return (
                            <TouchableOpacity
                                style={[
                                    styles.chip,
                                    isSelected ? styles.chipActive : styles.chipInactive,
                                ]}
                                onPress={() => setSelectedCategory(cat)}
                            >
                                <Text
                                    style={[
                                        styles.chipText,
                                        isSelected ? styles.chipTextActive : styles.chipTextInactive,
                                    ]}
                                >
                                    {cat}
                                </Text>
                            </TouchableOpacity>
                        );
                    }}
                    style={styles.filterRow}
                />
            </Animated.View>
        </View>
    );

    const renderItem = ({ item, index }: { item: DiscoverItem; index: number }) => (
        <Animated.View entering={FadeInUp.delay(index * 100 + 500).duration(800)} style={styles.cardContainer}>
            <TouchableOpacity style={[styles.card, { height: item.height }]}>
                <Image
                    source={{ uri: item.image }}
                    style={StyleSheet.absoluteFillObject}
                    contentFit="cover"
                    transition={500}
                />
                <LinearGradient
                    colors={['transparent', 'rgba(15, 23, 42, 0.9)']}
                    style={styles.gradient}
                    start={{ x: 0.5, y: 0.4 }}
                    end={{ x: 0.5, y: 1 }}
                />
                <View style={styles.cardContent}>
                    <Text style={styles.cardCategory}>{item.category.toUpperCase()}</Text>
                    <Text style={styles.cardTitle}>{item.title}</Text>
                </View>
            </TouchableOpacity>
        </Animated.View>
    );

    return (
        <BackgroundGradient>
            <TabScreenWrapper>
                <SafeAreaView style={styles.safeArea}>
                    <FlatList
                        data={DATA}
                        renderItem={renderItem}
                        keyExtractor={(item) => item.id}
                        numColumns={COLUMN_count}
                        ListHeaderComponent={renderHeader}
                        contentContainerStyle={styles.listContent}
                        columnWrapperStyle={styles.columnWrapper}
                        showsVerticalScrollIndicator={false}
                    />
                </SafeAreaView>
            </TabScreenWrapper>
        </BackgroundGradient>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    listContent: {
        paddingHorizontal: 24,
        paddingBottom: 120,
    },
    columnWrapper: {
        justifyContent: 'space-between',
    },
    headerContainer: {
        marginBottom: 32,
        marginTop: Platform.OS === 'android' ? 24 : 12,
    },
    headerTitle: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 24,
        letterSpacing: -1,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        height: 56,
        borderRadius: 16,
        paddingHorizontal: 20,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
    },
    searchIcon: {
        marginRight: 12,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: '#fff',
    },
    filterRow: {
        flexDirection: 'row',
    },
    chip: {
        paddingVertical: 10,
        paddingHorizontal: 24,
        borderRadius: 14,
        marginRight: 12,
        borderWidth: 1,
    },
    chipActive: {
        backgroundColor: '#22d3ee',
        borderColor: '#22d3ee',
    },
    chipInactive: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    chipText: {
        fontSize: 14,
        fontWeight: '700',
    },
    chipTextActive: {
        color: '#0f172a',
    },
    chipTextInactive: {
        color: '#94a3b8',
    },
    cardContainer: {
        marginBottom: 16,
    },
    card: {
        width: CARD_WIDTH,
        borderRadius: 24,
        overflow: 'hidden',
        position: 'relative',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
    },
    gradient: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: '70%',
    },
    cardContent: {
        position: 'absolute',
        bottom: 16,
        left: 16,
        right: 16,
    },
    cardCategory: {
        color: '#22d3ee',
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 1,
        marginBottom: 4,
    },
    cardTitle: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
        lineHeight: 22,
    },
});
