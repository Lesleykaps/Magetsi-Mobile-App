import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '../constants/theme';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
    const router = useRouter();

    // Animation values
    const lightningScale = useRef(new Animated.Value(0)).current;
    const lightningOpacity = useRef(new Animated.Value(0)).current;
    const flashOpacity = useRef(new Animated.Value(0)).current;
    const logoOpacity = useRef(new Animated.Value(0)).current;
    const logoScale = useRef(new Animated.Value(0.5)).current;
    const taglineOpacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Lightning animation sequence
        Animated.sequence([
            // Flash effect (background flash)
            Animated.timing(flashOpacity, {
                toValue: 1,
                duration: 100,
                useNativeDriver: true,
            }),
            Animated.timing(flashOpacity, {
                toValue: 0,
                duration: 100,
                useNativeDriver: true,
            }),
            // Lightning bolt appears with scale
            Animated.parallel([
                Animated.timing(lightningOpacity, {
                    toValue: 1,
                    duration: 200,
                    useNativeDriver: true,
                }),
                Animated.spring(lightningScale, {
                    toValue: 1,
                    friction: 4,
                    tension: 100,
                    useNativeDriver: true,
                }),
            ]),
            // Second flash
            Animated.timing(flashOpacity, {
                toValue: 0.5,
                duration: 80,
                useNativeDriver: true,
            }),
            Animated.timing(flashOpacity, {
                toValue: 0,
                duration: 80,
                useNativeDriver: true,
            }),
            // Hold lightning
            Animated.delay(300),
            // Lightning fades as logo appears
            Animated.parallel([
                Animated.timing(lightningOpacity, {
                    toValue: 0,
                    duration: 300,
                    useNativeDriver: true,
                }),
                Animated.timing(lightningScale, {
                    toValue: 0.3,
                    duration: 300,
                    useNativeDriver: true,
                }),
            ]),
            // Logo appears
            Animated.parallel([
                Animated.timing(logoOpacity, {
                    toValue: 1,
                    duration: 400,
                    useNativeDriver: true,
                }),
                Animated.spring(logoScale, {
                    toValue: 1,
                    friction: 5,
                    tension: 80,
                    useNativeDriver: true,
                }),
            ]),
            // Tagline fades in
            Animated.timing(taglineOpacity, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }),
        ]).start();

        // Navigate after animation
        const timer = setTimeout(() => {
            router.replace('/(auth)/login');
        }, 2800);

        return () => clearTimeout(timer);
    }, []);

    return (
        <View style={styles.container}>
            {/* Flash overlay */}
            <Animated.View
                style={[
                    styles.flashOverlay,
                    { opacity: flashOpacity }
                ]}
            />

            <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
                <View style={styles.content}>
                    {/* Large Lightning Bolt Animation */}
                    <Animated.View
                        style={[
                            styles.lightningContainer,
                            {
                                opacity: lightningOpacity,
                                transform: [{ scale: lightningScale }],
                            }
                        ]}
                    >
                        <Ionicons name="flash" size={180} color={colors.accent} />
                    </Animated.View>

                    {/* Logo and Text */}
                    <Animated.View
                        style={[
                            styles.logoContainer,
                            {
                                opacity: logoOpacity,
                                transform: [{ scale: logoScale }],
                            }
                        ]}
                    >
                        <View style={styles.logoRow}>
                            <Ionicons name="flash" size={48} color={colors.accent} />
                            <Text style={styles.logoText}>magetsi</Text>
                        </View>
                    </Animated.View>

                    <Animated.Text
                        style={[
                            styles.tagline,
                            { opacity: taglineOpacity }
                        ]}
                    >
                        LIGHTNING FAST PAYMENTS
                    </Animated.Text>
                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Pay Your Bills Online</Text>
                    <Text style={styles.footerSubtext}>Fast • Easy • Secure</Text>
                </View>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    flashOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: colors.accent,
        zIndex: 10,
    },
    safeArea: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: spacing.lg,
    },
    content: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    lightningContainer: {
        position: 'absolute',
    },
    logoContainer: {
        alignItems: 'center',
    },
    logoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    logoText: {
        fontSize: 48,
        fontWeight: 'bold',
        color: colors.primary,
        letterSpacing: 2,
    },
    tagline: {
        fontSize: 12,
        color: colors.textSecondary,
        letterSpacing: 3,
        marginTop: spacing.md,
        fontWeight: '500',
    },
    footer: {
        position: 'absolute',
        bottom: spacing.xxl,
        alignItems: 'center',
    },
    footerText: {
        fontSize: 16,
        color: colors.text,
        fontWeight: '500',
    },
    footerSubtext: {
        fontSize: 12,
        color: colors.accent,
        marginTop: spacing.xs,
        letterSpacing: 3,
        fontWeight: '600',
    },
});
