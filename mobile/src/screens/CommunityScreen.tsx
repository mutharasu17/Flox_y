import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { apiService } from '../services/apiService';
import UserCard from '../components/UserCard';

export default function CommunityScreen() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const { data } = await apiService.getUsers(); // Generic user search/list
            setUsers(data);
        } catch (e) {
            console.log(e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Community</Text>
            </View>

            {loading ? (
                <ActivityIndicator style={{ marginTop: 50 }} />
            ) : (
                <FlatList
                    data={users}
                    renderItem={({ item }) => <UserCard user={item} />}
                    keyExtractor={(item: any) => item.firebaseUID}
                    contentContainerStyle={{ padding: 20 }}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#FFF' },
    header: { padding: 20, paddingTop: 60, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
    title: { fontSize: 24, fontWeight: 'bold', color: '#0F172A' },
});
