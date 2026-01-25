import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CollapsibleHeader from '../../components/common/CollapsibleHeader';

// Dummy content for home
const HomeContent = () => {
    return (
        <View style={styles.contentContainer}>
            <Text style={styles.sectionTitle}>Featured Content</Text>
            
            {/* Sample cards */}
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                <TouchableOpacity key={item} style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardTitle}>Content {item}</Text>
                        <Ionicons name="heart-outline" size={20} color="#fff" />
                    </View>
                    <Text style={styles.cardDescription}>
                        This is sample content for the home tab with collapsing header effect.
                    </Text>
                </TouchableOpacity>
            ))}
        </View>
    );
};

export default function HomeWithCollapsibleHeader() {
    // Custom expanded content for home
    const renderExpandedContent = () => (
        <View style={styles.customExpandedContent}>
            <Text style={styles.welcomeText}>Welcome to FaithConnect</Text>
            <Text style={styles.subtitle}>Discover amazing content</Text>
            
            {/* Quick stats */}
            <View style={styles.quickStats}>
                <View style={styles.statItem}>
                    <Text style={styles.statNumber}>12K</Text>
                    <Text style={styles.statLabel}>Members</Text>
                </View>
                <View style={styles.statItem}>
                    <Text style={styles.statNumber}>847</Text>
                    <Text style={styles.statLabel}>Events</Text>
                </View>
                <View style={styles.statItem}>
                    <Text style={styles.statNumber}>3.2K</Text>
                    <Text style={styles.statLabel}>Posts</Text>
                </View>
            </View>
        </View>
    );

    // Custom right component for collapsed state
    const renderRightComponent = () => (
        <TouchableOpacity style={styles.searchButton}>
            <Ionicons name="search" size={24} color="#fff" />
        </TouchableOpacity>
    );

    return (
        <CollapsibleHeader
            title="Home"
            backgroundColor={['#1e3a8a', '#3730a3']}
            renderExpandedContent={renderExpandedContent}
            rightComponent={renderRightComponent()}
        >
            <HomeContent />
        </CollapsibleHeader>
    );
}

const styles = StyleSheet.create({
    contentContainer: {
        padding: 20,
    },
    sectionTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 20,
    },
    card: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#fff',
    },
    cardDescription: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.8)',
        lineHeight: 20,
    },
    customExpandedContent: {
        alignItems: 'center',
        paddingTop: 40,
    },
    welcomeText: {
        fontSize: 28,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: 'rgba(255, 255, 255, 0.8)',
        marginBottom: 30,
    },
    quickStats: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        paddingHorizontal: 40,
    },
    statItem: {
        alignItems: 'center',
    },
    statNumber: {
        fontSize: 20,
        fontWeight: '700',
        color: '#fff',
    },
    statLabel: {
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.7)',
        marginTop: 4,
    },
    searchButton: {
        padding: 8,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
    },
});
