import React from 'react';
import { View, TouchableOpacity, StyleSheet, Dimensions, Platform } from 'react-native';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const FloatingTabBar = () => {
    return (
        <View style={styles.container}>
            <View style={styles.bar}>
                <TouchableOpacity style={styles.tabItem}>
                    <Feather name="home" size={24} color="#888" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.tabItem}>
                    <Feather name="search" size={24} color="#888" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.centerButtonContainer}>
                    <View style={styles.centerButton}>
                        <Ionicons name="add" size={30} color="#000" />
                    </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.tabItem}>
                    <Feather name="heart" size={24} color="#888" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.tabItem}>
                    <MaterialCommunityIcons name="dots-grid" size={24} color="#888" />
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 30, // Margin from bottom
        alignSelf: 'center',
        width: width * 0.9,
        alignItems: 'center',
        zIndex: 100,
    },
    bar: {
        flexDirection: 'row',
        backgroundColor: '#000000',
        width: '100%',
        height: 74,
        borderRadius: 40,
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 15, // Space for the outer icons
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 10,
    },
    tabItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
    },
    centerButtonContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 0, // Keep inline or slightly raised if desired, user asked for centered inside
    },
    centerButton: {
        width: 58,
        height: 58,
        borderRadius: 29,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default FloatingTabBar;
