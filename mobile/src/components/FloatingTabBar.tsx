import React from 'react';
import { View, TouchableOpacity, StyleSheet, Dimensions, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const FloatingTabBar = ({ state, descriptors, navigation }: any) => {
    return (
        <View style={styles.container}>
            <View style={styles.bar}>
                {state.routes.map((route: any, index: number) => {
                    const { options } = descriptors[route.key];
                    const isFocused = state.index === index;
                    
                    const getIconName = (routeName: string, focused: boolean) => {
                        switch (routeName) {
                            case 'Home':
                                return focused ? 'home' : 'home-outline';
                            case 'Calendar':
                                return focused ? 'calendar' : 'calendar-outline';
                            case 'Community':
                                return focused ? 'people' : 'people-outline';
                            case 'Notification':
                                return focused ? 'notifications' : 'notifications-outline';
                            case 'Profile':
                                return focused ? 'person' : 'person-outline';
                            default:
                                return 'home-outline';
                        }
                    };

                    const onPress = () => {
                        const event = navigation.emit({
                            type: 'tabPress',
                            target: route.key,
                        });

                        if (!isFocused && !event.defaultPrevented) {
                            navigation.navigate(route.name);
                        }
                    };

                    return (
                        <TouchableOpacity
                            key={route.key}
                            style={styles.tabItem}
                            onPress={onPress}
                        >
                            <View style={isFocused ? styles.activeIconContainer : null}>
                                <Ionicons 
                                    name={getIconName(route.name, isFocused)} 
                                    size={isFocused ? 26 : 24} 
                                    color={isFocused ? '#22d3ee' : '#64748b'} 
                                />
                                {isFocused && <View style={styles.activeDot} />}
                            </View>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: Platform.OS === 'ios' ? 34 : 20,
        alignSelf: 'center',
        width: width * 0.85,
        alignItems: 'center',
        zIndex: 100,
    },
    bar: {
        flexDirection: 'row',
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        width: '100%',
        height: 70,
        borderRadius: 35,
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingHorizontal: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 15,
        borderWidth: 1,
        borderColor: 'rgba(34, 211, 238, 0.1)',
    },
    tabItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        paddingVertical: 8,
    },
    activeIconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    activeDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#22d3ee',
        marginTop: 4,
    },
});

export default FloatingTabBar;
