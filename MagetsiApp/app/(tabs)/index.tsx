import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows } from '../../constants/theme';

export default function HomeScreen() {
    const router = useRouter();

    const services = [
        { id: 'zesa', title: 'ZESA', subtitle: 'Electricity', icon: 'flash', iconBg: '#FEF3C7', iconColor: '#F59E0B' },
        { id: 'airtime', title: 'Airtime', subtitle: 'All networks', icon: 'phone-portrait', iconBg: '#DBEAFE', iconColor: '#3B82F6' },
        { id: 'bundles', title: 'Bundles', subtitle: 'Data packs', icon: 'wifi', iconBg: '#E0E7FF', iconColor: '#6366F1' },
        { id: 'telone', title: 'TelOne', subtitle: 'Internet', icon: 'globe', iconBg: '#D1FAE5', iconColor: '#10B981' },
    ];

    const recentTransactions = [
        { id: '1', type: 'ZESA', amount: '$25.00', meter: '12345678', date: 'Today', icon: 'flash', status: 'success' },
        { id: '2', type: 'Airtime', amount: '$5.00', meter: '0771234567', date: 'Yesterday', icon: 'phone-portrait', status: 'success' },
    ];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.headerLeft}>
                        {/* Custom Logo */}
                        <View style={styles.logoRow}>
                            <Ionicons name="flash" size={24} color={colors.accent} />
                            <Text style={styles.logoText}>magetsi</Text>
                        </View>
                    </View>
                    <TouchableOpacity style={styles.notificationButton}>
                        <Ionicons name="notifications-outline" size={24} color={colors.text} />
                    </TouchableOpacity>
                </View>

                {/* Greeting */}
                <View style={styles.greetingSection}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>👤</Text>
                    </View>
                    <View>
                        <Text style={styles.greeting}>Hello, User</Text>
                        <Text style={styles.subtitle}>3 services active</Text>
                    </View>
                </View>

                {/* Balance Card */}
                <View style={styles.balanceContainer}>
                    <View style={styles.balanceCard}>
                        <View style={styles.balanceRow}>
                            <View>
                                <Text style={styles.balanceDate}>Jan 6, 2026</Text>
                                <Text style={styles.balanceLabel}>Account Balance</Text>
                            </View>
                            <Text style={styles.balanceAmount}>$127.50</Text>
                        </View>

                        {/* Stats Row */}
                        <View style={styles.statsRow}>
                            <View style={styles.statItem}>
                                <Ionicons name="flash-outline" size={18} color="rgba(255,255,255,0.8)" />
                                <Text style={styles.statValue}>3</Text>
                                <Text style={styles.statLabel}>ZESA</Text>
                            </View>
                            <View style={styles.statItem}>
                                <Ionicons name="phone-portrait-outline" size={18} color="rgba(255,255,255,0.8)" />
                                <Text style={styles.statValue}>5</Text>
                                <Text style={styles.statLabel}>Airtime</Text>
                            </View>
                            <View style={styles.statItem}>
                                <Ionicons name="wifi-outline" size={18} color="rgba(255,255,255,0.8)" />
                                <Text style={styles.statValue}>2</Text>
                                <Text style={styles.statLabel}>Bundles</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Quick Actions */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Quick Actions</Text>
                    <View style={styles.servicesGrid}>
                        {services.map((service) => (
                            <TouchableOpacity
                                key={service.id}
                                style={styles.serviceCard}
                                onPress={() => router.push(`/services/${service.id}` as any)}
                            >
                                <View style={[styles.serviceIcon, { backgroundColor: service.iconBg }]}>
                                    <Ionicons name={service.icon as any} size={24} color={service.iconColor} />
                                </View>
                                <Text style={styles.serviceTitle}>{service.title}</Text>
                                <Text style={styles.serviceSubtitle}>{service.subtitle}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Recent Activity */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Recent Activity</Text>
                        <TouchableOpacity onPress={() => router.push('/(tabs)/history')}>
                            <Text style={styles.seeAll}>See all</Text>
                        </TouchableOpacity>
                    </View>

                    {recentTransactions.map((tx) => (
                        <View key={tx.id} style={styles.transactionCard}>
                            <View style={styles.transactionLeft}>
                                <View style={styles.transactionIcon}>
                                    <Ionicons name={tx.icon as any} size={20} color={colors.accent} />
                                </View>
                                <View>
                                    <Text style={styles.transactionTitle}>{tx.type}</Text>
                                    <Text style={styles.transactionSubtitle}>{tx.meter}</Text>
                                </View>
                            </View>
                            <View style={styles.transactionRight}>
                                <Text style={styles.transactionAmount}>{tx.amount}</Text>
                                <Text style={styles.transactionDate}>{tx.date}</Text>
                            </View>
                        </View>
                    ))}
                </View>

                <View style={{ height: spacing.xl }} />
            </ScrollView>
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
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.md,
    },
    headerLeft: {},
    logoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    logoText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.primary,
        letterSpacing: 1,
    },
    notificationButton: {
        width: 44,
        height: 44,
        borderRadius: borderRadius.md,
        backgroundColor: colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
        ...shadows.small,
    },
    greetingSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
        paddingHorizontal: spacing.lg,
        marginBottom: spacing.lg,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: colors.primary,
    },
    avatarText: {
        fontSize: 24,
    },
    greeting: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.text,
    },
    subtitle: {
        fontSize: 13,
        color: colors.textSecondary,
    },
    balanceContainer: {
        paddingHorizontal: spacing.lg,
        marginBottom: spacing.lg,
    },
    balanceCard: {
        backgroundColor: colors.primary,
        borderRadius: borderRadius.xl,
        padding: spacing.lg,
        ...shadows.large,
    },
    balanceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: spacing.lg,
    },
    balanceDate: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.7)',
        marginBottom: 4,
    },
    balanceLabel: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.9)',
        fontWeight: '500',
    },
    balanceAmount: {
        fontSize: 32,
        fontWeight: 'bold',
        color: colors.textLight,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: borderRadius.md,
        padding: spacing.md,
    },
    statItem: {
        alignItems: 'center',
        gap: 4,
    },
    statValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.textLight,
    },
    statLabel: {
        fontSize: 11,
        color: 'rgba(255,255,255,0.7)',
    },
    section: {
        paddingHorizontal: spacing.lg,
        marginBottom: spacing.lg,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.md,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.text,
        marginBottom: spacing.md,
    },
    seeAll: {
        fontSize: 14,
        color: colors.accent,
        fontWeight: '500',
    },
    servicesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.md,
    },
    serviceCard: {
        width: '47%',
        backgroundColor: colors.surface,
        borderRadius: borderRadius.lg,
        padding: spacing.md,
        alignItems: 'center',
        ...shadows.small,
    },
    serviceIcon: {
        width: 56,
        height: 56,
        borderRadius: borderRadius.md,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.sm,
    },
    serviceTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
        textAlign: 'center',
    },
    serviceSubtitle: {
        fontSize: 12,
        color: colors.textSecondary,
        textAlign: 'center',
        marginTop: 2,
    },
    transactionCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: colors.surface,
        borderRadius: borderRadius.lg,
        padding: spacing.md,
        marginBottom: spacing.sm,
        ...shadows.small,
    },
    transactionLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
    },
    transactionIcon: {
        width: 40,
        height: 40,
        borderRadius: borderRadius.md,
        backgroundColor: '#FEF3C7',
        alignItems: 'center',
        justifyContent: 'center',
    },
    transactionTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: colors.text,
    },
    transactionSubtitle: {
        fontSize: 12,
        color: colors.textSecondary,
        marginTop: 2,
    },
    transactionRight: {
        alignItems: 'flex-end',
    },
    transactionAmount: {
        fontSize: 15,
        fontWeight: 'bold',
        color: colors.text,
    },
    transactionDate: {
        fontSize: 12,
        color: colors.textSecondary,
        marginTop: 2,
    },
});
