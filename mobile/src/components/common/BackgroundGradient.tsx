import React from 'react';
import { StyleSheet, ViewProps, View, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export const BackgroundGradient: React.FC<ViewProps> = ({ children, style }) => {
    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <LinearGradient
                colors={['#1e40af', '#0f172a']} // Slightly lighter blue at top for better gradient feel
                start={{ x: 0, y: 0 }}
                end={{ x: 0.5, y: 1 }}
                style={[StyleSheet.absoluteFill, style]}
            />
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f172a', // Fallback color
    },
});
