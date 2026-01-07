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

const quickAmounts = [5, 10, 20, 50, 100, 200];

export default function ZesaScreen() {
    const router = useRouter();
    const [meterNumber, setMeterNumber] = useState('');
    const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
    const [customAmount, setCustomAmount] = useState('');

    const amount = customAmount ? parseFloat(customAmount) : selectedAmount;

    const handleBuy = () => {
        if (!meterNumber) {
            Alert.alert('Error', 'Please enter your meter number');
            return;
        }
        if (!amount || amount <= 0) {
            Alert.alert('Error', 'Please select or enter an amount');
            return;
        }
        Alert.alert(
            'Success!',
            `ZESA token of $${amount.toFixed(2)} purchased for meter ${meterNumber}`,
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
                <Text style={styles.headerTitle}>Buy ZESA</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {/* Icon Card */}
                <View style={styles.iconCard}>
                    <View style={styles.iconContainer}>
                        <Ionicons name="flash" size={32} color={colors.accent} />
                    </View>
                    <Text style={styles.iconTitle}>ZESA Prepaid Electricity</Text>
                    <Text style={styles.iconSubtitle}>Enter your meter details below</Text>
                </View>

                {/* Meter Number */}
                <View style={styles.inputSection}>
                    <Text style={styles.label}>Meter Number</Text>
                    <View style={styles.inputContainer}>
                        <Ionicons name="flash-outline" size={20} color={colors.textSecondary} />
                        <TextInput
                            style={styles.input}
                            placeholder="Enter meter number"
                            placeholderTextColor={colors.textMuted}
                            value={meterNumber}
                            onChangeText={setMeterNumber}
                            keyboardType="number-pad"
                        />
                    </View>
                </View>

                {/* Quick Amounts */}
                <View style={styles.inputSection}>
                    <Text style={styles.label}>Select Amount</Text>
                    <View style={styles.amountsGrid}>
                        {quickAmounts.map((amt) => (
                            <TouchableOpacity
                                key={amt}
                                style={[
                                    styles.amountButton,
                                    selectedAmount === amt && !customAmount && styles.amountButtonActive,
                                ]}
                                onPress={() => {
                                    setSelectedAmount(amt);
                                    setCustomAmount('');
                                }}
                            >
                                <Text style={[
                                    styles.amountText,
                                    selectedAmount === amt && !customAmount && styles.amountTextActive,
                                ]}>
                                    ${amt}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Custom Amount */}
                <View style={styles.inputSection}>
                    <Text style={styles.label}>Or enter custom amount</Text>
                    <View style={styles.inputContainer}>
                        <Text style={styles.currencyPrefix}>$</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="0.00"
                            placeholderTextColor={colors.textMuted}
                            value={customAmount}
                            onChangeText={(text) => {
                                setCustomAmount(text);
                                setSelectedAmount(null);
                            }}
                            keyboardType="decimal-pad"
                        />
                    </View>
                </View>

                {/* Summary */}
                {amount && amount > 0 && (
                    <View style={styles.summaryCard}>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Amount</Text>
                            <Text style={styles.summaryValue}>${amount.toFixed(2)}</Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Service Fee</Text>
                            <Text style={styles.summaryValue}>$0.50</Text>
                        </View>
                        <View style={[styles.summaryRow, styles.summaryTotal]}>
                            <Text style={styles.totalLabel}>Total</Text>
                            <Text style={styles.totalValue}>${(amount + 0.5).toFixed(2)}</Text>
                        </View>
                    </View>
                )}
            </ScrollView>

            {/* Buy Button */}
            <View style={styles.bottomContainer}>
                <TouchableOpacity style={styles.buyButton} onPress={handleBuy}>
                    <Text style={styles.buyButtonText}>Buy ZESA Token</Text>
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
        backgroundColor: '#FEF3C7',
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
    currencyPrefix: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.text,
    },
    amountsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.sm,
    },
    amountButton: {
        width: '31%',
        backgroundColor: colors.surface,
        borderRadius: borderRadius.lg,
        paddingVertical: spacing.md,
        alignItems: 'center',
        ...shadows.small,
    },
    amountButtonActive: {
        backgroundColor: colors.primary,
    },
    amountText: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
    },
    amountTextActive: {
        color: colors.textLight,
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
