import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows } from '../../constants/theme';

const { width } = Dimensions.get('window');

export default function LoginScreen() {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                {/* Illustration Area */}
                <View style={styles.illustrationContainer}>
                    <View style={styles.illustration}>
                        {/* Decorative lightning bolts */}
                        <View style={styles.boltContainer}>
                            <Ionicons name="flash" size={120} color={colors.accent} />
                        </View>
                        <View style={styles.smallBolt1}>
                            <Ionicons name="flash" size={40} color={colors.accent + '60'} />
                        </View>
                        <View style={styles.smallBolt2}>
                            <Ionicons name="flash" size={30} color={colors.accent + '40'} />
                        </View>
                    </View>
                </View>

                {/* Welcome Text */}
                <View style={styles.welcomeSection}>
                    <Text style={styles.welcomeTitle}>Welcome to</Text>
                    <View style={styles.logoRow}>
                        <Ionicons name="flash" size={32} color={colors.accent} />
                        <Text style={styles.logoText}>magetsi</Text>
                    </View>
                    <Text style={styles.welcomeDescription}>
                        Pay your electricity bills, buy airtime, data bundles and more - all in one place. Fast, secure, and convenient.
                    </Text>
                </View>

                {/* Buttons */}
                <View style={styles.buttonContainer}>
                    <TouchableOpacity
                        style={styles.loginButton}
                        onPress={() => router.push('/(auth)/signin')}
                    >
                        <Text style={styles.loginButtonText}>Login</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.registerButton}
                        onPress={() => router.push('/(auth)/register')}
                    >
                        <Text style={styles.registerButtonText}>Register</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        flexGrow: 1,
        paddingHorizontal: spacing.lg,
        paddingBottom: spacing.xl,
    },
    illustrationContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: spacing.xxl,
        paddingBottom: spacing.xl,
    },
    illustration: {
        width: width * 0.7,
        height: width * 0.6,
        backgroundColor: colors.surface,
        borderRadius: borderRadius.xl * 2,
        alignItems: 'center',
        justifyContent: 'center',
        ...shadows.medium,
    },
    boltContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    smallBolt1: {
        position: 'absolute',
        top: 30,
        right: 40,
    },
    smallBolt2: {
        position: 'absolute',
        bottom: 40,
        left: 30,
    },
    welcomeSection: {
        alignItems: 'center',
        paddingHorizontal: spacing.lg,
        marginBottom: spacing.xl,
    },
    welcomeTitle: {
        fontSize: 28,
        fontWeight: '600',
        color: colors.text,
        marginBottom: spacing.xs,
    },
    logoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginBottom: spacing.md,
    },
    logoText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: colors.primary,
        letterSpacing: 1,
    },
    welcomeDescription: {
        fontSize: 14,
        color: colors.textSecondary,
        textAlign: 'center',
        lineHeight: 22,
    },
    buttonContainer: {
        paddingHorizontal: spacing.md,
        gap: spacing.md,
        marginTop: 'auto',
    },
    loginButton: {
        backgroundColor: colors.primary,
        paddingVertical: spacing.md + 4,
        borderRadius: borderRadius.lg,
        alignItems: 'center',
        ...shadows.medium,
    },
    loginButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.textLight,
    },
    registerButton: {
        backgroundColor: colors.surface,
        borderWidth: 2,
        borderColor: colors.border,
        paddingVertical: spacing.md + 2,
        borderRadius: borderRadius.lg,
        alignItems: 'center',
    },
    registerButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
    },
});
