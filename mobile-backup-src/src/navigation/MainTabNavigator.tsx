import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/theme';
import SermonsLibraryScreen from '../screens/sermons/SermonsLibraryScreen';
import EventsScreen from '../screens/EventsScreen';
import CommunityScreen from '../screens/CommunityScreen';
import MusicLibraryScreen from '../screens/music/MusicLibraryScreen';
import PrayerFeedScreen from '../screens/prayer/PrayerFeedScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import DiscoverScreen from '../screens/DiscoverScreen';
import { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function MainTabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarActiveTintColor: Colors.secondary,
                tabBarInactiveTintColor: Colors.textLight,
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName: any;
                    if (route.name === 'Discover') iconName = focused ? 'home' : 'home-outline';
                    else if (route.name === 'Sermons') iconName = focused ? 'book' : 'book-outline';
                    else if (route.name === 'Events') iconName = focused ? 'calendar' : 'calendar-outline';
                    else if (route.name === 'Music') iconName = focused ? 'musical-notes' : 'musical-notes-outline';
                    else if (route.name === 'Prayer') iconName = focused ? 'heart' : 'heart-outline';
                    else if (route.name === 'Community') iconName = focused ? 'people' : 'people-outline';
                    else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
                    return <Ionicons name={iconName} size={size} color={color} />;
                },
            })}
        >
            <Tab.Screen
                name="Discover"
                component={DiscoverScreen}
                options={{ tabBarStyle: { display: 'none' } }}
            />
            <Tab.Screen name="Sermons" component={SermonsLibraryScreen} />
            <Tab.Screen name="Events" component={EventsScreen} />
            <Tab.Screen name="Music" component={MusicLibraryScreen} />
            <Tab.Screen name="Prayer" component={PrayerFeedScreen} />
            <Tab.Screen name="Community" component={CommunityScreen} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    );
}
