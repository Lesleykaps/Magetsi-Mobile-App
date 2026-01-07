import React from 'react';
import {
    TouchableOpacity,
    View,
    Text,
    StyleSheet,
    ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius, typography, spacing, shadows } from '../constants/theme';

interface ServiceCardProps {
    title: string;
    subtitle?: string;
    icon: keyof typeof Ionicons.glyphMap;
    iconColor?: string;
    onPress: () => void;
    style?: ViewStyle;
    featured?: boolean;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
    title,
    subtitle,
    icon,
    iconColor = colors.primary,
    onPress,
    style,
    featured = false,
}) => {
    if (featured) {
        return (
            <TouchableOpacity
                onPress={onPress}
                style={[styles.container, style]}
                activeOpacity={0.8}
            >
                <LinearGradient
                    colors={['#FFD700', '#FFA500']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[styles.featuredCard, shadows.glow]}
                >
                    <View style={styles.iconContainer}>
                        <Ionicons name={icon} size={32} color={colors.textDark} />
                    </View>
                    <Text style={styles.featuredTitle}>{title}</Text>
                    {subtitle && <Text style={styles.featuredSubtitle}>{subtitle}</Text>}
                </LinearGradient>
            </TouchableOpacity>
        );
    }

    return (
        <TouchableOpacity
            onPress={onPress}
            style={[styles.container, styles.card, shadows.small, style]}
            activeOpacity={0.7}
        >
            <View style={[styles.iconContainer, { backgroundColor: colors.surfaceLight }]}>
                <Ionicons name={icon} size={28} color={iconColor} />
            </View>
            <Text style={styles.title}>{title}</Text>
            {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        minWidth: 140,
    },
    card: {
        backgroundColor: colors.surface,
        borderRadius: borderRadius.lg,
        padding: spacing.md,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border,
    },
    featuredCard: {
        borderRadius: borderRadius.lg,
        padding: spacing.lg,
        alignItems: 'center',
    },
    iconContainer: {
        width: 56,
        height: 56,
        borderRadius: borderRadius.md,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.sm,
    },
    title: {
        ...typography.body,
        color: colors.text,
        fontWeight: '600',
        textAlign: 'center',
    },
    subtitle: {
        ...typography.caption,
        color: colors.textSecondary,
        textAlign: 'center',
        marginTop: spacing.xs,
    },
    featuredTitle: {
        ...typography.h3,
        color: colors.textDark,
        textAlign: 'center',
    },
    featuredSubtitle: {
        ...typography.bodySmall,
        color: colors.textDark,
        opacity: 0.8,
        textAlign: 'center',
        marginTop: spacing.xs,
    },
});
