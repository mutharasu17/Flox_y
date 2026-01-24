import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Colors from '../../constants/Colors';
import { EventsStackParamList } from '../../navigation/types';

type EventDetailScreenRouteProp = RouteProp<EventsStackParamList, 'EventDetail'>;

interface Props {
    route: EventDetailScreenRouteProp;
}

const EventDetailScreen: React.FC<Props> = ({ route }) => {
    const { eventId } = route.params;

    return (
        <SafeAreaView style={styles.container}>
            <Text>Event Detail: {eventId}</Text>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default EventDetailScreen;
