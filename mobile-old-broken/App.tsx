import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { authService } from './src/services/authService';

// Import Screens (Assuming these exist or mapping to placeholders for now)
import SermonsScreen from './src/screens/SermonsScreen';
// Using placeholders for others if checking exact request list
// But existing project has these screens, so let's import them if possible 
// or define minimal placeholders here to ensure "runnable" state without error
import EventsHubScreen from './src/screens/events/EventsHubScreen';
import MusicLibraryScreen from './src/screens/music/MusicLibraryScreen';
import PrayerFeedScreen from './src/screens/prayer/PrayerFeedScreen';
import ProfileScreen from './src/screens/profile/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function App() {
    useEffect(() => {
        const unsubscribe = authService.init();
        return () => unsubscribe();
    }, []);

    return (
        <SafeAreaProvider>
            <NavigationContainer>
                <Tab.Navigator
                    screenOptions={({ route }) => ({
                        headerShown: false,
                        tabBarIcon: ({ focused, color, size }) => {
                            let iconName: any;

                            if (route.name === 'Sermons') iconName = focused ? 'book' : 'book-outline';
                            else if (route.name === 'Events') iconName = focused ? 'calendar' : 'calendar-outline';
                            else if (route.name === 'Music') iconName = focused ? 'musical-notes' : 'musical-notes-outline';
                            else if (route.name === 'Prayer') iconName = focused ? 'heart' : 'heart-outline';
                            else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';

                            return <Ionicons name={iconName} size={size} color={color} />;
                        },
                        tabBarActiveTintColor: '#1A365D', // Primary color assumption
                        tabBarInactiveTintColor: 'gray',
                    })}
                >
                    <Tab.Screen name="Sermons" component={SermonsScreen} />
                    <Tab.Screen name="Events" component={EventsHubScreen} />
                    <Tab.Screen name="Music" component={MusicLibraryScreen} />
                    <Tab.Screen name="Prayer" component={PrayerFeedScreen} />
                    <Tab.Screen name="Profile" component={ProfileScreen} />
                </Tab.Navigator>
                <StatusBar style="auto" />
            </NavigationContainer>
        </SafeAreaProvider>
    );
}
