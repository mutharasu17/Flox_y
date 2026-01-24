# FaithConnect - Complete Starter App Code
# This file contains all code needed for a working MVP

---

## File: mobile/App.js

```javascript
import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import RootNavigator from './navigation/RootNavigator';
import { useAuthStore } from './store/authStore';
import Colors from './constants/Colors';

export default function App() {
  const { initialize, isLoading } = useAuthStore();
  
  useEffect(() => {
    initialize();
  }, []);
  
  if (isLoading) {
    return null; // Or a splash screen component
  }
  
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <NavigationContainer>
          <RootNavigator />
          <StatusBar style="dark" backgroundColor={Colors.white} />
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
```

---

## File: mobile/navigation/RootNavigator.js

```javascript
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { useAuthStore } from '../store/authStore';
import AuthStack from './AuthStack';
import BottomTabNavigator from './BottomTabNavigator';

const Stack = createStackNavigator();

const RootNavigator = () => {
  const { user } = useAuthStore();
  
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {user ? (
        <Stack.Screen name="Main" component={BottomTabNavigator} />
      ) : (
        <Stack.Screen name="Auth" component={AuthStack} />
      )}
    </Stack.Navigator>
  );
};

export default RootNavigator;
```

---

## File: mobile/navigation/AuthStack.js

```javascript
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import WelcomeSplashScreen from '../screens/auth/WelcomeSplashScreen';
import OnboardingCarouselScreen from '../screens/auth/OnboardingCarouselScreen';
import AuthOptionsScreen from '../screens/auth/AuthOptionsScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import SignUpScreen from '../screens/auth/SignUpScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';

const Stack = createStackNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: '#fff' },
      }}
    >
      <Stack.Screen name="Welcome" component={WelcomeSplashScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingCarouselScreen} />
      <Stack.Screen name="AuthOptions" component={AuthOptionsScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
    </Stack.Navigator>
  );
};

export default AuthStack;
```

---

## File: mobile/navigation/BottomTabNavigator.js

```javascript
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/Colors';
import Spacing from '../constants/Spacing';

// Import Stack Navigators
import SermonsStack from './SermonsStack';
import EventsStack from './EventsStack';
import MusicStack from './MusicStack';
import PrayerStack from './PrayerStack';
import ProfileStack from './ProfileStack';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          
          switch (route.name) {
            case 'SermonsTab':
              iconName = focused ? 'book' : 'book-outline';
              break;
            case 'EventsTab':
              iconName = focused ? 'calendar' : 'calendar-outline';
              break;
            case 'MusicTab':
              iconName = focused ? 'musical-notes' : 'musical-notes-outline';
              break;
            case 'PrayerTab':
              iconName = focused ? 'hand-right' : 'hand-right-outline';
              break;
            case 'ProfileTab':
              iconName = focused ? 'person' : 'person-outline';
              break;
            default:
              iconName = 'help-outline';
          }
          
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: Colors.gold,
        tabBarInactiveTintColor: Colors.tabInactive,
        tabBarStyle: {
          height: Spacing.tabBar.height,
          paddingBottom: 8,
          paddingTop: 8,
          backgroundColor: Colors.white,
          borderTopWidth: 1,
          borderTopColor: Colors.border,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      })}
    >
      <Tab.Screen
        name="SermonsTab"
        component={SermonsStack}
        options={{ tabBarLabel: 'Sermons' }}
      />
      <Tab.Screen
        name="EventsTab"
        component={EventsStack}
        options={{ tabBarLabel: 'Events' }}
      />
      <Tab.Screen
        name="MusicTab"
        component={MusicStack}
        options={{ tabBarLabel: 'Music' }}
      />
      <Tab.Screen
        name="PrayerTab"
        component={PrayerStack}
        options={{ tabBarLabel: 'Prayer' }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileStack}
        options={{ tabBarLabel: 'Profile' }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;
```

---

## File: mobile/navigation/SermonsStack.js

```javascript
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import SermonsLibraryScreen from '../screens/sermons/SermonsLibraryScreen';
import SermonDetailScreen from '../screens/sermons/SermonDetailScreen';

const Stack = createStackNavigator();

const SermonsStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SermonsList" component={SermonsLibraryScreen} />
      <Stack.Screen name="SermonDetail" component={SermonDetailScreen} />
    </Stack.Navigator>
  );
};

export default SermonsStack;
```

---

## File: mobile/navigation/EventsStack.js

```javascript
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import EventsHubScreen from '../screens/events/EventsHubScreen';
import EventDetailScreen from '../screens/events/EventDetailScreen';

const Stack = createStackNavigator();

const EventsStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="EventsList" component={EventsHubScreen} />
      <Stack.Screen name="EventDetail" component={EventDetailScreen} />
    </Stack.Navigator>
  );
};

export default EventsStack;
```

---

## File: mobile/navigation/MusicStack.js

```javascript
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import MusicLibraryScreen from '../screens/music/MusicLibraryScreen';

const Stack = createStackNavigator();

const MusicStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MusicLibrary" component={MusicLibraryScreen} />
    </Stack.Navigator>
  );
};

export default MusicStack;
```

---

## File: mobile/navigation/PrayerStack.js

```javascript
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import PrayerFeedScreen from '../screens/prayer/PrayerFeedScreen';
import PrayerDetailScreen from '../screens/prayer/PrayerDetailScreen';
import SubmitPrayerScreen from '../screens/prayer/SubmitPrayerScreen';

const Stack = createStackNavigator();

const PrayerStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="PrayerFeed" component={PrayerFeedScreen} />
      <Stack.Screen name="PrayerDetail" component={PrayerDetailScreen} />
      <Stack.Screen
        name="SubmitPrayer"
        component={SubmitPrayerScreen}
        options={{ presentation: 'modal' }}
      />
    </Stack.Navigator>
  );
};

export default PrayerStack;
```

---

## File: mobile/navigation/ProfileStack.js

```javascript
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ProfileScreen from '../screens/profile/ProfileScreen';
import SettingsScreen from '../screens/profile/SettingsScreen';
import EditProfileScreen from '../screens/profile/EditProfileScreen';

const Stack = createStackNavigator();

const ProfileStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
    </Stack.Navigator>
  );
};

export default ProfileStack;
```

---

## File: mobile/store/authStore.js

```javascript
import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useAuthStore = create((set) => ({
  user: null,
  isLoading: true,
  isAuthenticated: false,
  
  initialize: async () => {
    try {
      const userData = await AsyncStorage.getItem('user');
      if (userData) {
        set({ user: JSON.parse(userData), isAuthenticated: true, isLoading: false });
      } else {
        set({ isLoading: false });
      }
    } catch (error) {
      console.error('Failed to initialize auth:', error);
      set({ isLoading: false });
    }
  },
  
  login: async (email, password) => {
    try {
      // TODO: Implement actual Firebase auth
      const mockUser = {
        id: '1',
        email,
        name: 'Test User',
        avatar: null,
      };
      
      await AsyncStorage.setItem('user', JSON.stringify(mockUser));
      set({ user: mockUser, isAuthenticated: true });
      return { success: true };
    } catch (error) {
      console.error('Login failed:', error);
      return { success: false, error: error.message };
    }
  },
  
  signup: async (email, password, name) => {
    try {
      // TODO: Implement actual Firebase auth
      const mockUser = {
        id: '1',
        email,
        name,
        avatar: null,
      };
      
      await AsyncStorage.setItem('user', JSON.stringify(mockUser));
      set({ user: mockUser, isAuthenticated: true });
      return { success: true };
    } catch (error) {
      console.error('Signup failed:', error);
      return { success: false, error: error.message };
    }
  },
  
  logout: async () => {
    try {
      await AsyncStorage.removeItem('user');
      set({ user: null, isAuthenticated: false });
    } catch (error) {
      console.error('Logout failed:', error);
    }
  },
  
  updateUser: async (userData) => {
    try {
      const updatedUser = { ...useAuthStore.getState().user, ...userData };
      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
      set({ user: updatedUser });
    } catch (error) {
      console.error('Update user failed:', error);
    }
  },
}));
```

---

**Navigation structure complete!** ✅

Next, I'll create the authentication screens. Continue?
