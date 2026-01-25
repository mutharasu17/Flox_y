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
        marginBottom: 16,
    },
    inputWrapper: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 16,
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderWidth: 1,
    },
    defaultBorder: {
        borderColor: 'rgba(255, 255, 255, 0.05)',
    },
    focusedBorder: {
        borderColor: '#22d3ee',
    },
    input: {
        color: '#ffffff',
        fontSize: 16,
    }
});
