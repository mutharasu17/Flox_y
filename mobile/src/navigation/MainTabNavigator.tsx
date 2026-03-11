import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/theme';
import { View, StyleSheet, Platform } from 'react-native';
import SermonsLibraryScreen from '../screens/sermons/SermonsLibraryScreen';
import EventsScreen from '../screens/EventsScreen';
import CommunityScreen from '../screens/CommunityScreen';
import MusicLibraryScreen from '../screens/music/MusicLibraryScreen';
import PrayerFeedScreen from '../screens/prayer/PrayerFeedScreen';
import ProfileNavigator from './ProfileNavigator';
import DiscoverScreen from '../screens/DiscoverScreen';
import NotificationScreen from '../screens/NotificationScreen';
import { MainTabParamList } from './types';
import { BlurView } from 'expo-blur';
import FloatingTabBar from '../components/FloatingTabBar';
import { useAuthStore } from '../stores/authStore';

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function MainTabNavigator() {
    const { isNewUser } = useAuthStore();

    return (
        <Tab.Navigator
            id="MainTabNavigator"
            initialRouteName={isNewUser ? "Profile" : "Home"}
            tabBar={(props) => <FloatingTabBar {...props} />}
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarStyle: { display: 'none' }, // Hide default tab bar
                tabBarShowLabel: false,
            })}
        >
            <Tab.Screen name="Home" component={DiscoverScreen} />
            <Tab.Screen name="Calendar" component={EventsScreen} />
            <Tab.Screen name="Community" component={CommunityScreen} />
            <Tab.Screen name="Notification" component={NotificationScreen} />
            <Tab.Screen name="Profile" component={ProfileNavigator} />
        </Tab.Navigator>
    );
}
