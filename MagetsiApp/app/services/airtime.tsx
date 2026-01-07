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

const networks = [
    { id: 'econet', name: 'Econet', color: '#E63946' },
    { id: 'netone', name: 'NetOne', color: '#10B981' },
    { id: 'telecel', name: 'Telecel', color: '#3B82F6' },
];

const quickAmounts = [1, 2, 5, 10, 20, 50];

export default function AirtimeScreen() {
    const router = useRouter();
    const [selectedNetwork, setSelectedNetwork] = useState('econet');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
    const [customAmount, setCustomAmount] = useState('');

    const amount = customAmount ? parseFloat(customAmount) : selectedAmount;

    const handleBuy = () => {
        if (!phoneNumber) {
            Alert.alert('Error', 'Please enter a phone number');
            return;
        }
        if (!amount || amount <= 0) {
            Alert.alert('Error', 'Please select or enter an amount');
            return;
        }
        const network = networks.find(n => n.id === selectedNetwork);
        Alert.alert(
            'Success!',
            `${network?.name} airtime of $${amount.toFixed(2)} sent to ${phoneNumber}`,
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
                <Text style={styles.headerTitle}>Buy Airtime</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {/* Icon Card */}
                <View style={styles.iconCard}>
                    <View style={styles.iconContainer}>
                        <Ionicons name="phone-portrait" size={32} color="#3B82F6" />
                    </View>
                    <Text style={styles.iconTitle}>Mobile Airtime</Text>
                    <Text style={styles.iconSubtitle}>All networks supported</Text>
                </View>

                {/* Network Selection */}
                <View style={styles.inputSection}>
                    <Text style={styles.label}>Select Network</Text>
                    <View style={styles.networksRow}>
                        {networks.map((network) => (
                            <TouchableOpacity
                                key={network.id}
                                style={[
                                    styles.networkButton,
                                    selectedNetwork === network.id && { borderColor: network.color, borderWidth: 2 },
                                ]}
                                onPress={() => setSelectedNetwork(network.id)}
                            >
                                <View style={[styles.networkDot, { backgroundColor: network.color }]} />
                                <Text style={[
                                    styles.networkText,
                                    selectedNetwork === network.id && { color: network.color, fontWeight: '600' },
                                ]}>
                                    {network.name}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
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
            </ScrollView>

            {/* Buy Button */}
            <View style={styles.bottomContainer}>
                <TouchableOpacity style={styles.buyButton} onPress={handleBuy}>
                    <Text style={styles.buyButtonText}>Buy Airtime</Text>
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
        backgroundColor: '#DBEAFE',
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
    networksRow: {
        flexDirection: 'row',
        gap: spacing.sm,
    },
    networkButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.xs,
        backgroundColor: colors.surface,
        borderRadius: borderRadius.lg,
        paddingVertical: spacing.md,
        borderWidth: 1,
        borderColor: colors.border,
        ...shadows.small,
    },
    networkDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    networkText: {
        fontSize: 14,
        color: colors.text,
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
