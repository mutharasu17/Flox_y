import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ArrowRight } from 'lucide-react-native';
import Animated, { FadeInUp, FadeInDown } from 'react-native-reanimated';
import { BackgroundGradient } from '../../components/common/BackgroundGradient';
import { AnimatedPlanet } from '../../components/common/AnimatedPlanet';
import { AuthStackParamList } from '../../navigation/types';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

type OnboardingScreenNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Onboarding'>;

interface Props {
    navigation: OnboardingScreenNavigationProp;
}

const OnboardingScreen: React.FC<Props> = ({ navigation }) => {
    return (
        <BackgroundGradient>
            <SafeAreaView style={styles.container}>
                <View style={styles.content}>
                    {/* Header Group */}
                    <Animated.View entering={FadeInDown.delay(200).duration(800)} style={styles.header}>
                        <Text style={styles.headerSubtitle}>CONNECT INSTANTLY</Text>
                    </Animated.View>

                    {/* Content Group */}
                    <View style={styles.centerContent}>
                        <AnimatedPlanet />

                        <Animated.View entering={FadeInUp.delay(500).duration(1000)} style={styles.titleContainer}>
                            <Text style={styles.title}>
                                Share <Text style={{ color: '#22d3ee' }}>Moment</Text> Around You!
                            </Text>
                        </Animated.View>


                    </View>

                    {/* Footer Group */}
                    <View style={styles.footer}>


                        <TouchableOpacity
                            onPress={() => navigation.navigate('Login')}
                            activeOpacity={0.8}
                        >
                            <LinearGradient
                                colors={['#22d3ee', '#3b82f6']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.nextButton}
                            >
                                <ArrowRight size={28} color="#fff" strokeWidth={2.5} />
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                </View>
            </SafeAreaView>
        </BackgroundGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
        paddingHorizontal: 32,
        paddingVertical: 48,
        justifyContent: 'space-between',
    },
    header: {
        alignItems: 'center',
    },
    headerSubtitle: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
        letterSpacing: 2,
        opacity: 0.8,
    },
    centerContent: {
        alignItems: 'center',
    },
    titleContainer: {
        marginTop: 32,
        width: '100%',
    },
    title: {
        color: '#fff',
        fontSize: 48,
        fontWeight: 'bold',
        lineHeight: 56,
        textAlign: 'left',
    },
    socialProof: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 32,
        backgroundColor: 'rgba(255,255,255,0.1)',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 24,
        alignSelf: 'flex-start',
    },
    avatars: {
        flexDirection: 'row',
    },
    avatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        borderWidth: 2,
        borderColor: '#0f172a',
        backgroundColor: '#475569',
    },
    socialText: {
        color: '#fff',
        marginLeft: 8,
        fontWeight: '500',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    skipText: {
        color: '#fff',
        opacity: 0.6,
        fontSize: 18,
    },
    nextButton: {
        width: 64,
        height: 64,
        borderRadius: 32,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#22d3ee',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 10,
        elevation: 10,
    }
});

export default OnboardingScreen;
