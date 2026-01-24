import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../theme/theme';

export default function SermonDetailScreen({ route, navigation }: any) {
    const { sermon } = route.params || { sermon: { title: 'Sunday Worship', speaker: 'Pastor John', videoUrl: 'https://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4', description: 'A powerful message about faith and perseverance.' } };

    return (
        <ScrollView style={styles.container}>
            <Video
                source={{ uri: sermon.videoUrl }}
                rate={1.0}
                volume={1.0}
                isMuted={false}
                resizeMode={ResizeMode.CONTAIN}
                shouldPlay
                useNativeControls
                style={styles.video}
            />

            <View style={styles.content}>
                <Text style={styles.title}>{sermon.title}</Text>
                <Text style={styles.speaker}>{sermon.speaker}</Text>

                <View style={styles.actions}>
                    <TouchableOpacity style={styles.actionBtn}>
                        <Ionicons name="heart-outline" size={24} color={Colors.primary} />
                        <Text style={styles.actionText}>Like</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionBtn}>
                        <Ionicons name="share-social-outline" size={24} color={Colors.primary} />
                        <Text style={styles.actionText}>Share</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionBtn}>
                        <Ionicons name="download-outline" size={24} color={Colors.primary} />
                        <Text style={styles.actionText}>Offline</Text>
                    </TouchableOpacity>
                </View>

                <Text style={styles.descriptionLabel}>About this Sermon</Text>
                <Text style={styles.description}>{sermon.description}</Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#FFF' },
    video: { width: '100%', height: 250, backgroundColor: '#000' },
    content: { padding: 20 },
    title: { fontSize: 22, fontWeight: 'bold', color: '#1E293B', marginBottom: 4 },
    speaker: { fontSize: 16, color: Colors.primary, fontWeight: '600', marginBottom: 20 },
    actions: { flexDirection: 'row', justifyContent: 'space-around', borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#F1F5F9', paddingVertical: 15, marginBottom: 20 },
    actionBtn: { alignItems: 'center' },
    actionText: { fontSize: 12, color: '#64748B', marginTop: 4 },
    descriptionLabel: { fontSize: 18, fontWeight: 'bold', color: '#1E293B', marginBottom: 10 },
    description: { fontSize: 15, color: '#475569', lineHeight: 24 },
});
