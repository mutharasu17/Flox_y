import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import MessagesScreen from '../screens/messages/MessagesScreen';
import ChatScreen from '../screens/chat/ChatScreen';
import { ChatStackParamList } from './types';

const Stack = createStackNavigator<ChatStackParamList>();

export default function ChatNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Messages" component={MessagesScreen} />
            <Stack.Screen name="ChatScreen" component={ChatScreen} />
        </Stack.Navigator>
    );
}
