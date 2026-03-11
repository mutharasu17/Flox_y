import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { apiService } from '../services/apiService';
import UserCard from '../components/UserCard';

import { BackgroundGradient } from '../components/common/BackgroundGradient';
import { TabScreenWrapper } from '../components/common/TabScreenWrapper';

export default function CommunityScreen() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const { data } = await apiService.getUsers();
            setUsers(data);
        } catch (e) {
            console.log(e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <BackgroundGradient>
            <TabScreenWrapper>
                <View style={styles.container}>
                    <View style={styles.header}>
                        <Text style={styles.title}>Community</Text>
                    </View>

                    {loading ? (
                        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                            <ActivityIndicator size="large" color="#22d3ee" />
                        </View>
                    ) : (
                        <FlatList
                            data={users}
                            renderItem={({ item }) => <UserCard user={item} />}
                            keyExtractor={(item: any) => item.firebaseUID}
                            contentContainerStyle={{ padding: 20, paddingBottom: 100 }}
                            showsVerticalScrollIndicator={false}
                        />
                    )}
                </View>
            </TabScreenWrapper>
        </BackgroundGradient>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: 'transparent' },
    header: { padding: 20, paddingTop: 60, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
    title: { fontSize: 28, fontWeight: 'bold', color: '#fff', letterSpacing: -0.5 },
});

