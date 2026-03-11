import React, { useState } from 'react';
import { TextInput, View, TextInputProps, StyleSheet } from 'react-native';

interface GlassInputProps extends TextInputProps {
    label?: string;
}

export const GlassInput: React.FC<GlassInputProps> = ({ label, ...props }) => {
    const [isFocused, setIsFocused] = useState(false);

    return (
        <View style={styles.container}>
            <View style={[
                styles.inputWrapper,
                isFocused ? styles.focusedBorder : styles.defaultBorder
            ]}>
                <TextInput
                    {...props}
                    placeholderTextColor="#94a3b8"
                    style={styles.input}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 20,
    },
    inputWrapper: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 20,
        paddingHorizontal: 20,
        paddingVertical: 18,
        borderWidth: 1.5,
    },
    defaultBorder: {
        borderColor: 'rgba(255, 255, 255, 0.15)',
    },
    focusedBorder: {
        borderColor: '#4fd1c5',
        shadowColor: '#4fd1c5',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 10,
    },
    input: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '500',
    }
});
