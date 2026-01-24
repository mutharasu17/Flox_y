import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MessagesScreen from '../screens/messages/MessagesScreen';
import ChatScreen from '../screens/chat/ChatScreen';
import { ChatStackParamList } from './types';

const Stack = createNativeStackNavigator<ChatStackParamList>();

export default function ChatNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Messages" component={MessagesScreen} />
            <Stack.Screen name="ChatScreen" component={ChatScreen} />
        </Stack.Navigator>
    );
}
