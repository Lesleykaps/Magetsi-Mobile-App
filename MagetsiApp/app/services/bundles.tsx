import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TextInput,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows } from '../../constants/theme';

const bundles = [
    { id: 1, name: 'Daily', data: '50MB', price: 0.5, validity: '24 hours', color: '#10B981' },
    { id: 2, name: 'Weekly', data: '500MB', price: 3, validity: '7 days', color: '#3B82F6' },
    { id: 3, name: 'Weekly Plus', data: '1GB', price: 5, validity: '7 days', color: '#6366F1' },
    { id: 4, name: 'Monthly', data: '3GB', price: 10, validity: '30 days', color: '#8B5CF6' },
    { id: 5, name: 'Monthly Plus', data: '8GB', price: 20, validity: '30 days', color: '#EC4899' },
    { id: 6, name: 'Super Bundle', data: '20GB', price: 40, validity: '30 days', color: colors.accent },
];

export default function BundlesScreen() {
    const router = useRouter();
    const [phoneNumber, setPhoneNumber] = useState('');
    const [selectedBundle, setSelectedBundle] = useState<number | null>(null);

    const bundle = bundles.find(b => b.id === selectedBundle);

    const handleBuy = () => {
        if (!phoneNumber) {
            Alert.alert('Error', 'Please enter a phone number');
            return;
        }
        if (!bundle) {
            Alert.alert('Error', 'Please select a bundle');
            return;
        }
        Alert.alert(
            'Success!',
            `${bundle.name} bundle (${bundle.data}) purchased for ${phoneNumber}`,
            [{ text: 'OK', onPress: () => router.back() }]
        );
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={24} color={colors.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Data Bundles</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {/* Icon Card */}
                <View style={styles.iconCard}>
                    <View style={styles.iconContainer}>
                        <Ionicons name="wifi" size={32} color="#6366F1" />
                    </View>
                    <Text style={styles.iconTitle}>Data Bundles</Text>
                    <Text style={styles.iconSubtitle}>Choose the perfect bundle for you</Text>
                </View>

                {/* Phone Number */}
                <View style={styles.inputSection}>
                    <Text style={styles.label}>Phone Number</Text>
                    <View style={styles.inputContainer}>
                        <Ionicons name="call-outline" size={20} color={colors.textSecondary} />
                        <TextInput
                            style={styles.input}
                            placeholder="e.g. 0771234567"
                            placeholderTextColor={colors.textMuted}
                            value={phoneNumber}
                            onChangeText={setPhoneNumber}
                            keyboardType="phone-pad"
                        />
                    </View>
                </View>

                {/* Bundles Grid */}
                <View style={styles.inputSection}>
                    <Text style={styles.label}>Select Bundle</Text>
                    <View style={styles.bundlesGrid}>
                        {bundles.map((b) => (
                            <TouchableOpacity
                                key={b.id}
                                style={[
                                    styles.bundleCard,
                                    selectedBundle === b.id && { borderColor: b.color, borderWidth: 2 },
                                ]}
                                onPress={() => setSelectedBundle(b.id)}
                            >
                                <View style={[styles.bundleHeader, { backgroundColor: b.color + '20' }]}>
                                    <Text style={[styles.bundleData, { color: b.color }]}>{b.data}</Text>
                                </View>
                                <Text style={styles.bundleName}>{b.name}</Text>
                                <Text style={styles.bundleValidity}>{b.validity}</Text>
                                <Text style={styles.bundlePrice}>${b.price.toFixed(2)}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Summary */}
                {bundle && (
                    <View style={styles.summaryCard}>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Bundle</Text>
                            <Text style={styles.summaryValue}>{bundle.name} ({bundle.data})</Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Validity</Text>
                            <Text style={styles.summaryValue}>{bundle.validity}</Text>
                        </View>
                        <View style={[styles.summaryRow, styles.summaryTotal]}>
                            <Text style={styles.totalLabel}>Total</Text>
                            <Text style={styles.totalValue}>${bundle.price.toFixed(2)}</Text>
                        </View>
                    </View>
                )}
            </ScrollView>

            {/* Buy Button */}
            <View style={styles.bottomContainer}>
                <TouchableOpacity style={styles.buyButton} onPress={handleBuy}>
                    <Text style={styles.buyButtonText}>Buy Bundle</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.md,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: borderRadius.md,
        backgroundColor: colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
        ...shadows.small,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.text,
    },
    content: {
        paddingHorizontal: spacing.lg,
        paddingBottom: spacing.xl,
    },
    iconCard: {
        alignItems: 'center',
        backgroundColor: colors.surface,
        borderRadius: borderRadius.xl,
        padding: spacing.xl,
        marginBottom: spacing.xl,
        ...shadows.medium,
    },
    iconContainer: {
        width: 72,
        height: 72,
        borderRadius: borderRadius.lg,
        backgroundColor: '#E0E7FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.md,
    },
    iconTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.text,
    },
    iconSubtitle: {
        fontSize: 14,
        color: colors.textSecondary,
        marginTop: 4,
    },
    inputSection: {
        marginBottom: spacing.lg,
    },
    label: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.textSecondary,
        marginBottom: spacing.sm,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        borderRadius: borderRadius.lg,
        paddingHorizontal: spacing.md,
        ...shadows.small,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: colors.text,
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.sm,
    },
    bundlesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.md,
    },
    bundleCard: {
        width: '47%',
        backgroundColor: colors.surface,
        borderRadius: borderRadius.lg,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: colors.border,
        ...shadows.small,
    },
    bundleHeader: {
        paddingVertical: spacing.sm,
        alignItems: 'center',
    },
    bundleData: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    bundleName: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text,
        textAlign: 'center',
        marginTop: spacing.sm,
    },
    bundleValidity: {
        fontSize: 12,
        color: colors.textSecondary,
        textAlign: 'center',
        marginTop: 2,
    },
    bundlePrice: {
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.accent,
        textAlign: 'center',
        paddingVertical: spacing.sm,
    },
    summaryCard: {
        backgroundColor: colors.surface,
        borderRadius: borderRadius.lg,
        padding: spacing.lg,
        ...shadows.small,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: spacing.sm,
    },
    summaryLabel: {
        fontSize: 14,
        color: colors.textSecondary,
    },
    summaryValue: {
        fontSize: 14,
        color: colors.text,
        fontWeight: '500',
    },
    summaryTotal: {
        marginTop: spacing.sm,
        paddingTop: spacing.sm,
        borderTopWidth: 1,
        borderTopColor: colors.border,
        marginBottom: 0,
    },
    totalLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
    },
    totalValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.accent,
    },
    bottomContainer: {
        paddingHorizontal: spacing.lg,
        paddingBottom: spacing.xl,
        paddingTop: spacing.md,
    },
    buyButton: {
        backgroundColor: colors.primary,
        borderRadius: borderRadius.lg,
        paddingVertical: spacing.md + 4,
        alignItems: 'center',
        ...shadows.large,
    },
    buyButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.textLight,
    },
});
