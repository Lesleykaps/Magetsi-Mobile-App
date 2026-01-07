import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows } from '../../constants/theme';

type Transaction = {
    id: string;
    type: 'zesa' | 'airtime' | 'bundles' | 'telone';
    status: 'success' | 'pending' | 'failed';
    amount: string;
    reference: string;
    recipient: string;
    date: string;
    time: string;
};

const transactions: Transaction[] = [
    { id: '1', type: 'zesa', status: 'success', amount: '$25.00', reference: 'TXN001234', recipient: 'Meter: 12345678', date: '2026-01-06', time: '10:30 AM' },
    { id: '2', type: 'airtime', status: 'success', amount: '$5.00', reference: 'TXN001235', recipient: 'NetOne: 0771234567', date: '2026-01-05', time: '2:15 PM' },
    { id: '3', type: 'bundles', status: 'pending', amount: '$10.00', reference: 'TXN001236', recipient: 'Econet: 0712345678', date: '2026-01-05', time: '11:00 AM' },
    { id: '4', type: 'zesa', status: 'success', amount: '$50.00', reference: 'TXN001237', recipient: 'Meter: 12345678', date: '2026-01-04', time: '9:45 AM' },
    { id: '5', type: 'telone', status: 'failed', amount: '$30.00', reference: 'TXN001238', recipient: 'Account: 0242123456', date: '2026-01-03', time: '4:20 PM' },
];

const filters = ['All', 'ZESA', 'Airtime', 'Bundles'];

export default function HistoryScreen() {
    const [activeFilter, setActiveFilter] = useState('All');

    const getIcon = (type: string) => {
        switch (type) {
            case 'zesa': return { name: 'flash', bg: '#FEF3C7', color: '#F59E0B' };
            case 'airtime': return { name: 'phone-portrait', bg: '#DBEAFE', color: '#3B82F6' };
            case 'bundles': return { name: 'wifi', bg: '#E0E7FF', color: '#6366F1' };
            case 'telone': return { name: 'globe', bg: '#D1FAE5', color: '#10B981' };
            default: return { name: 'card', bg: colors.surfaceLight, color: colors.primary };
        }
    };

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'success': return { bg: '#D1FAE5', color: '#10B981' };
            case 'pending': return { bg: '#FEF3C7', color: '#F59E0B' };
            case 'failed': return { bg: '#FEE2E2', color: '#EF4444' };
            default: return { bg: colors.surfaceLight, color: colors.textSecondary };
        }
    };

    const filteredTransactions = activeFilter === 'All'
        ? transactions
        : transactions.filter(tx => tx.type.toLowerCase() === activeFilter.toLowerCase());

    const renderTransaction = ({ item }: { item: Transaction }) => {
        const icon = getIcon(item.type);
        const status = getStatusStyle(item.status);

        return (
            <TouchableOpacity style={styles.transactionCard}>
                <View style={[styles.transactionIcon, { backgroundColor: icon.bg }]}>
                    <Ionicons name={icon.name as any} size={22} color={icon.color} />
                </View>
                <View style={styles.transactionDetails}>
                    <View style={styles.transactionHeader}>
                        <Text style={styles.transactionType}>{item.type.toUpperCase()}</Text>
                        <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
                            <Text style={[styles.statusText, { color: status.color }]}>
                                {item.status}
                            </Text>
                        </View>
                    </View>
                    <Text style={styles.transactionRecipient}>{item.recipient}</Text>
                </View>
                <View style={styles.transactionRight}>
                    <Text style={styles.transactionAmount}>{item.amount}</Text>
                    <Text style={styles.transactionDate}>{item.date}</Text>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>History</Text>
                <Text style={styles.headerSubtitle}>Your recent transactions</Text>
            </View>

            {/* Filters */}
            <View style={styles.filtersContainer}>
                <FlatList
                    data={filters}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.filtersList}
                    keyExtractor={(item) => item}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={[
                                styles.filterButton,
                                activeFilter === item && styles.filterButtonActive,
                            ]}
                            onPress={() => setActiveFilter(item)}
                        >
                            <Text
                                style={[
                                    styles.filterText,
                                    activeFilter === item && styles.filterTextActive,
                                ]}
                            >
                                {item}
                            </Text>
                        </TouchableOpacity>
                    )}
                />
            </View>

            {/* Transactions List */}
            <FlatList
                data={filteredTransactions}
                keyExtractor={(item) => item.id}
                renderItem={renderTransaction}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Ionicons name="receipt-outline" size={64} color={colors.textMuted} />
                        <Text style={styles.emptyTitle}>No transactions yet</Text>
                        <Text style={styles.emptySubtitle}>Your payment history will appear here</Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        paddingHorizontal: spacing.lg,
        paddingBottom: spacing.md,
        paddingTop: spacing.sm,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.text,
    },
    headerSubtitle: {
        fontSize: 14,
        color: colors.textSecondary,
        marginTop: 4,
    },
    filtersContainer: {
        marginBottom: spacing.md,
    },
    filtersList: {
        paddingHorizontal: spacing.lg,
        gap: spacing.sm,
    },
    filterButton: {
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: borderRadius.full,
        backgroundColor: colors.surface,
        marginRight: spacing.sm,
        ...shadows.small,
    },
    filterButtonActive: {
        backgroundColor: colors.primary,
    },
    filterText: {
        fontSize: 13,
        color: colors.textSecondary,
        fontWeight: '500',
    },
    filterTextActive: {
        color: colors.textLight,
        fontWeight: '600',
    },
    listContent: {
        paddingHorizontal: spacing.lg,
        paddingBottom: spacing.xl,
    },
    transactionCard: {
        flexDirection: 'row',
        backgroundColor: colors.surface,
        borderRadius: borderRadius.lg,
        padding: spacing.md,
        marginBottom: spacing.md,
        ...shadows.small,
    },
    transactionIcon: {
        width: 48,
        height: 48,
        borderRadius: borderRadius.md,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: spacing.md,
    },
    transactionDetails: {
        flex: 1,
    },
    transactionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
        marginBottom: 4,
    },
    transactionType: {
        fontSize: 15,
        color: colors.text,
        fontWeight: '600',
    },
    statusBadge: {
        paddingHorizontal: spacing.sm,
        paddingVertical: 2,
        borderRadius: borderRadius.full,
    },
    statusText: {
        fontSize: 10,
        fontWeight: '600',
        textTransform: 'capitalize',
    },
    transactionRecipient: {
        fontSize: 13,
        color: colors.textSecondary,
    },
    transactionRight: {
        alignItems: 'flex-end',
    },
    transactionAmount: {
        fontSize: 15,
        color: colors.text,
        fontWeight: 'bold',
    },
    transactionDate: {
        fontSize: 12,
        color: colors.textSecondary,
        marginTop: 4,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: spacing.xxl,
    },
    emptyTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.text,
        marginTop: spacing.md,
    },
    emptySubtitle: {
        fontSize: 14,
        color: colors.textSecondary,
        marginTop: spacing.xs,
    },
});
