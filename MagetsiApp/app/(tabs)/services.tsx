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

export default function ServicesScreen() {
    const router = useRouter();

    const categories = [
        {
            title: 'Utilities',
            services: [
                { id: 'zesa', title: 'ZESA Tokens', subtitle: 'Prepaid electricity', icon: 'flash', iconBg: '#FEF3C7', iconColor: '#F59E0B' },
                { id: 'telone', title: 'TelOne', subtitle: 'Internet bills', icon: 'globe', iconBg: '#D1FAE5', iconColor: '#10B981' },
                { id: 'water', title: 'Water Bills', subtitle: 'Coming soon', icon: 'water', iconBg: '#DBEAFE', iconColor: '#3B82F6' },
            ],
        },
        {
            title: 'Mobile',
            services: [
                { id: 'airtime', title: 'Airtime', subtitle: 'All networks', icon: 'phone-portrait', iconBg: '#DBEAFE', iconColor: '#3B82F6' },
                { id: 'bundles', title: 'Data Bundles', subtitle: 'Internet packages', icon: 'wifi', iconBg: '#E0E7FF', iconColor: '#6366F1' },
                { id: 'sms', title: 'SMS Bundles', subtitle: 'Coming soon', icon: 'chatbubbles', iconBg: '#FEE2E2', iconColor: '#EF4444' },
            ],
        },
        {
            title: 'Other Services',
            services: [
                { id: 'insurance', title: 'Insurance', subtitle: 'Auto & more', icon: 'car', iconBg: '#D1FAE5', iconColor: '#10B981' },
                { id: 'tickets', title: 'Event Tickets', subtitle: 'Shows & events', icon: 'ticket', iconBg: '#FCE7F3', iconColor: '#EC4899' },
                { id: 'dstv', title: 'DStv', subtitle: 'Coming soon', icon: 'tv', iconBg: '#E0E7FF', iconColor: '#6366F1' },
            ],
        },
    ];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Services</Text>
                <Text style={styles.headerSubtitle}>Choose a service to get started</Text>
            </View>
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                {categories.map((category, index) => (
                    <View key={index} style={styles.category}>
                        <Text style={styles.categoryTitle}>{category.title}</Text>
                        <View style={styles.servicesGrid}>
                            {category.services.map((service) => (
                                <TouchableOpacity
                                    key={service.id}
                                    style={styles.serviceCard}
                                    onPress={() => {
                                        if (['zesa', 'airtime', 'bundles'].includes(service.id)) {
                                            router.push(`/services/${service.id}` as any);
                                        }
                                    }}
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
                ))}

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
    content: {
        paddingHorizontal: spacing.lg,
    },
    category: {
        marginBottom: spacing.xl,
    },
    categoryTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.textSecondary,
        marginBottom: spacing.md,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    servicesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.md,
    },
    serviceCard: {
        width: '30%',
        minWidth: 95,
        backgroundColor: colors.surface,
        borderRadius: borderRadius.lg,
        padding: spacing.md,
        alignItems: 'center',
        ...shadows.small,
    },
    serviceIcon: {
        width: 48,
        height: 48,
        borderRadius: borderRadius.md,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.sm,
    },
    serviceTitle: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.text,
        textAlign: 'center',
    },
    serviceSubtitle: {
        fontSize: 10,
        color: colors.textSecondary,
        textAlign: 'center',
        marginTop: 2,
    },
});
