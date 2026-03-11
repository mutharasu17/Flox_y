import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProfileScreen from '../screens/profile/ProfileScreen';
import EditProfileScreen from '../screens/profile/EditProfileScreen';
import { ProfileStackParamList } from './types';

const Stack = createNativeStackNavigator<ProfileStackParamList>();

export default function ProfileNavigator() {
    return (
        <Stack.Navigator
            id="ProfileNavigator"
            screenOptions={{
                headerShown: false,
                // Custom animations for entire profile tab
                gestureEnabled: true,
                animation: 'slide_from_bottom',
                animationDuration: 800,
                orientation: 'portrait',
            }}
        >
            <Stack.Screen 
                name="ProfileMain" 
                component={ProfileScreen}
                options={{
                    gestureEnabled: false,
                    animation: 'fade_from_bottom',
                    animationDuration: 600,
                }}
            />
            <Stack.Screen 
                name="EditProfile" 
                component={EditProfileScreen}
                options={{
                    gestureEnabled: true,
                    presentation: 'modal',
                    animation: 'slide_from_bottom',
                    animationDuration: 800,
                }}
            />
        </Stack.Navigator>
    );
}
