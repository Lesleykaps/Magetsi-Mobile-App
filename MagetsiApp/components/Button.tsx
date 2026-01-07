import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ActivityIndicator,
    ViewStyle,
    TextStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, borderRadius, typography, shadows } from '../constants/theme';

interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'outline';
    size?: 'small' | 'medium' | 'large';
    loading?: boolean;
    disabled?: boolean;
    icon?: React.ReactNode;
    style?: ViewStyle;
}

export const Button: React.FC<ButtonProps> = ({
    title,
    onPress,
    variant = 'primary',
    size = 'medium',
    loading = false,
    disabled = false,
    icon,
    style,
}) => {
    const sizeStyles = {
        small: { paddingVertical: 8, paddingHorizontal: 16 },
        medium: { paddingVertical: 14, paddingHorizontal: 24 },
        large: { paddingVertical: 18, paddingHorizontal: 32 },
    };

    const isDisabled = disabled || loading;

    if (variant === 'primary') {
        return (
            <TouchableOpacity
                onPress={onPress}
                disabled={isDisabled}
                style={[styles.buttonBase, style]}
                activeOpacity={0.8}
            >
                <LinearGradient
                    colors={isDisabled ? ['#666', '#444'] : ['#FFD700', '#FFA500']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[styles.gradient, sizeStyles[size], shadows.glow]}
                >
                    {loading ? (
                        <ActivityIndicator color={colors.textDark} />
                    ) : (
                        <>
                            {icon}
                            <Text style={[styles.primaryText, icon && { marginLeft: 8 }]}>
                                {title}
                            </Text>
                        </>
                    )}
                </LinearGradient>
            </TouchableOpacity>
        );
    }

    if (variant === 'secondary') {
        return (
            <TouchableOpacity
                onPress={onPress}
                disabled={isDisabled}
                style={[
                    styles.buttonBase,
                    styles.secondary,
                    sizeStyles[size],
                    isDisabled && styles.disabled,
                    style,
                ]}
                activeOpacity={0.7}
            >
                {loading ? (
                    <ActivityIndicator color={colors.primary} />
                ) : (
                    <>
                        {icon}
                        <Text style={[styles.secondaryText, icon && { marginLeft: 8 }]}>
                            {title}
                        </Text>
                    </>
                )}
            </TouchableOpacity>
        );
    }

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={isDisabled}
            style={[
                styles.buttonBase,
                styles.outline,
                sizeStyles[size],
                isDisabled && styles.disabled,
                style,
            ]}
            activeOpacity={0.7}
        >
            {loading ? (
                <ActivityIndicator color={colors.primary} />
            ) : (
                <>
                    {icon}
                    <Text style={[styles.outlineText, icon && { marginLeft: 8 }]}>
                        {title}
                    </Text>
                </>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    buttonBase: {
        borderRadius: borderRadius.lg,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    gradient: {
        borderRadius: borderRadius.lg,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    secondary: {
        backgroundColor: colors.surface,
    },
    outline: {
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderColor: colors.primary,
    },
    disabled: {
        opacity: 0.5,
    },
    primaryText: {
        ...typography.button,
        color: colors.textDark,
    },
    secondaryText: {
        ...typography.button,
        color: colors.text,
    },
    outlineText: {
        ...typography.button,
        color: colors.primary,
    },
});
