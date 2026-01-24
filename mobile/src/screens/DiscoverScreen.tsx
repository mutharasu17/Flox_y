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
import FloatingTabBar from '../components/FloatingTabBar';

const { width } = Dimensions.get('window');
const COLUMN_count = 2;
const CARD_GAP = 12;
const CARD_WIDTH = (width - 32 - CARD_GAP) / COLUMN_count; // 32 is horizontal padding

// Mock Data
const CATEGORIES = ['All', 'Worship', 'Study', 'Events'];

interface DiscoverItem {
    id: string;
    title: string;
    image: string;
    height: number; // For masonry-like feel if we wanted, but currently uniform
}

const DATA: DiscoverItem[] = [
    {
        id: '1',
        title: 'Community\nService',
        image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80',
        height: 250,
    },
    {
        id: '2',
        title: 'Youth Fellowship',
        image: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=800&q=80',
        height: 250,
    },
    {
        id: '3',
        title: 'Faith Conference',
        image: 'https://images.unsplash.com/photo-1475721027767-pka?auto=format&fit=crop&w=800&q=80', // Fixed placeholder URL concept
        height: 250,
    },
    {
        id: '4',
        title: 'Bible Study',
        image: 'https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?auto=format&fit=crop&w=800&q=80',
        height: 250,
    },
    {
        id: '5',
        title: 'Worship Night',
        image: 'https://images.unsplash.com/photo-1510936111840-65e151ad71bb?auto=format&fit=crop&w=800&q=80',
        height: 250,
    },
    {
        id: '6',
        title: 'Charity Run',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
        height: 250,
    },
];

export default function DiscoverScreen() {
    const [selectedCategory, setSelectedCategory] = useState('Events');
    const [searchText, setSearchText] = useState('');

    const renderHeader = () => (
        <View style={styles.headerContainer}>
            {/* Title */}
            <Text style={styles.headerTitle}>Discover</Text>

            {/* Search Bar */}
            <View style={styles.searchContainer}>
                <Ionicons name="search" size={20} color="#8E8E93" style={styles.searchIcon} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search people, groups..."
                    placeholderTextColor="#8E8E93"
                    value={searchText}
                    onChangeText={setSearchText}
                />
            </View>

            {/* Filter Chips */}
            <View style={styles.filterRow}>
                {CATEGORIES.map((cat) => {
                    const isSelected = cat === selectedCategory;
                    return (
                        <TouchableOpacity
                            key={cat}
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
                })}
            </View>
        </View>
    );

    const renderItem = ({ item }: { item: DiscoverItem }) => (
        <TouchableOpacity style={[styles.card, { height: item.height }]}>
            <Image
                source={{ uri: item.image }}
                style={StyleSheet.absoluteFillObject}
                contentFit="cover"
                transition={200}
            />
            {/* Gradient Overlay */}
            <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.8)']}
                style={styles.gradient}
                start={{ x: 0.5, y: 0.5 }}
                end={{ x: 0.5, y: 1 }}
            />
            {/* Title Text */}
            <Text style={styles.cardTitle}>{item.title}</Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.screen}>
            <StatusBar barStyle="dark-content" />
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

            {/* Floating Bottom Tab Bar */}
            <FloatingTabBar />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#FAFAFA', // Light gray background
    },
    safeArea: {
        flex: 1,
    },
    listContent: {
        paddingHorizontal: 16,
        paddingBottom: 110, // Space for floating tab bar
    },
    columnWrapper: {
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    // Header Styles
    headerContainer: {
        marginBottom: 20,
        marginTop: Platform.OS === 'android' ? 40 : 10,
    },
    headerTitle: {
        fontSize: 36,
        fontWeight: '800',
        color: '#000',
        marginBottom: 20,
        letterSpacing: -0.5,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F0F0F0',
        height: 50,
        borderRadius: 25,
        paddingHorizontal: 16,
        marginBottom: 20,
    },
    searchIcon: {
        marginRight: 10,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: '#000',
        height: '100%',
    },
    // Filters
    filterRow: {
        flexDirection: 'row',
    },
    chip: {
        paddingVertical: 10,
        paddingHorizontal: 22,
        borderRadius: 30,
        marginRight: 10,
    },
    chipActive: {
        backgroundColor: '#000',
    },
    chipInactive: {
        backgroundColor: '#F0F0F0',
    },
    chipText: {
        fontSize: 14,
        fontWeight: '600',
    },
    chipTextActive: {
        color: '#FFF',
    },
    chipTextInactive: {
        color: '#000',
    },
    // Cards
    card: {
        width: CARD_WIDTH,
        borderRadius: 20,
        overflow: 'hidden',
        backgroundColor: '#E0E0E0', // Placeholder color
        position: 'relative',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    gradient: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: '50%',
    },
    cardTitle: {
        position: 'absolute',
        bottom: 16,
        left: 16,
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
        lineHeight: 24,
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
    },
});
