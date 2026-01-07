import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/theme';

interface LogoProps {
    size?: 'small' | 'medium' | 'large';
    showTagline?: boolean;
}

export default function Logo({ size = 'medium', showTagline = false }: LogoProps) {
    const sizes = {
        small: { icon: 20, text: 22, tagline: 10 },
        medium: { icon: 28, text: 32, tagline: 12 },
        large: { icon: 40, text: 48, tagline: 14 },
    };

    const s = sizes[size];

    return (
        <View style={styles.container}>
            <View style={styles.logoRow}>
                <Ionicons name="flash" size={s.icon} color={colors.accent} />
                <Text style={[styles.logoText, { fontSize: s.text }]}>magetsi</Text>
            </View>
            {showTagline && (
                <Text style={[styles.tagline, { fontSize: s.tagline }]}>
                    LIGHTNING FAST PAYMENTS
                </Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
    },
    logoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    logoText: {
        fontWeight: 'bold',
        color: colors.primary,
        letterSpacing: 1,
    },
    tagline: {
        color: colors.textSecondary,
        letterSpacing: 2,
        marginTop: 4,
        fontWeight: '500',
    },
});
