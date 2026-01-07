import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button, Input } from '../../components';
import { colors, typography, spacing } from '../../constants/theme';

export default function ForgotPasswordScreen() {
    const router = useRouter();
    const [phone, setPhone] = useState('');
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const handleResetPassword = async () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setSent(true);
        }, 1500);
    };

    return (
        <LinearGradient
            colors={[colors.background, colors.secondary, colors.background]}
            style={styles.container}
        >
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Header */}
                    <TouchableOpacity
                        onPress={() => router.back()}
                        style={styles.backButton}
                    >
                        <Ionicons name="arrow-back" size={24} color={colors.text} />
                    </TouchableOpacity>

                    {/* Icon */}
                    <View style={styles.iconContainer}>
                        <LinearGradient
                            colors={sent ? [colors.success, '#00A040'] : ['#FFD700', '#FFA500']}
                            style={styles.iconBackground}
                        >
                            <Ionicons
                                name={sent ? 'checkmark-done' : 'key-outline'}
                                size={40}
                                color={sent ? colors.text : colors.textDark}
                            />
                        </LinearGradient>
                    </View>

                    {/* Content */}
                    <View style={styles.headerContainer}>
                        <Text style={styles.title}>
                            {sent ? 'Check Your Phone' : 'Forgot Password?'}
                        </Text>
                        <Text style={styles.subtitle}>
                            {sent
                                ? `We've sent a password reset code to ${phone}. Enter the code to reset your password.`
                                : "Don't worry! Enter your phone number and we'll send you a reset code."
                            }
                        </Text>
                    </View>

                    {/* Form */}
                    {!sent ? (
                        <View style={styles.form}>
                            <Input
                                label="Phone Number"
                                placeholder="e.g. 0771234567"
                                value={phone}
                                onChangeText={setPhone}
                                keyboardType="phone-pad"
                                icon={<Ionicons name="call-outline" size={20} color={colors.textSecondary} />}
                            />

                            <Button
                                title="Send Reset Code"
                                onPress={handleResetPassword}
                                loading={loading}
                                style={styles.submitButton}
                            />
                        </View>
                    ) : (
                        <View style={styles.form}>
                            <Button
                                title="Open Messages"
                                onPress={() => { }}
                                style={styles.submitButton}
                            />
                            <Button
                                title="Back to Login"
                                onPress={() => router.replace('/(auth)/login')}
                                variant="outline"
                            />
                        </View>
                    )}

                    {/* Back to login */}
                    {!sent && (
                        <TouchableOpacity
                            onPress={() => router.back()}
                            style={styles.backToLogin}
                        >
                            <Ionicons name="arrow-back" size={16} color={colors.accent} />
                            <Text style={styles.backToLoginText}>Back to Sign In</Text>
                        </TouchableOpacity>
                    )}
                </ScrollView>
            </KeyboardAvoidingView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: spacing.lg,
        paddingTop: 60,
        paddingBottom: spacing.xl,
    },
    backButton: {
        marginBottom: spacing.xl,
    },
    iconContainer: {
        alignItems: 'center',
        marginBottom: spacing.xl,
    },
    iconBackground: {
        width: 80,
        height: 80,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerContainer: {
        marginBottom: spacing.xl,
        alignItems: 'center',
    },
    title: {
        ...typography.h1,
        color: colors.text,
        marginBottom: spacing.sm,
        textAlign: 'center',
    },
    subtitle: {
        ...typography.body,
        color: colors.textSecondary,
        textAlign: 'center',
    },
    form: {
        marginBottom: spacing.xl,
    },
    submitButton: {
        marginTop: spacing.md,
        marginBottom: spacing.md,
    },
    backToLogin: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.xs,
    },
    backToLoginText: {
        ...typography.body,
        color: colors.accent,
    },
});
