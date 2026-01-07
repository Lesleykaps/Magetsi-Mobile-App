import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Linking,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows } from '../../constants/theme';

export default function ProfileScreen() {
    const router = useRouter();

    const menuItems = [
        {
            section: 'Account',
            items: [
                { icon: 'person-outline', title: 'Personal Information', iconBg: '#E0E7FF', iconColor: '#6366F1' },
                { icon: 'card-outline', title: 'Payment Methods', iconBg: '#D1FAE5', iconColor: '#10B981' },
                { icon: 'bookmark-outline', title: 'Saved Recipients', iconBg: '#FEF3C7', iconColor: '#F59E0B' },
                { icon: 'notifications-outline', title: 'Notifications', iconBg: '#FCE7F3', iconColor: '#EC4899' },
            ],
        },
        {
            section: 'Support',
            items: [
                { icon: 'help-circle-outline', title: 'Help Center', iconBg: '#DBEAFE', iconColor: '#3B82F6' },
                {
                    icon: 'logo-whatsapp',
                    title: 'Chat on WhatsApp',
                    iconBg: '#D1FAE5',
                    iconColor: '#10B981',
                    onPress: () => Linking.openURL('https://api.whatsapp.com/send/?phone=263785832033&text=Hi+Magetsi'),
                },
                { icon: 'call-outline', title: 'Call Support', iconBg: '#E0E7FF', iconColor: '#6366F1', onPress: () => Linking.openURL('tel:+2638612001813') },
            ],
        },
        {
            section: 'Legal',
            items: [
                { icon: 'document-text-outline', title: 'Terms of Service', iconBg: colors.surfaceLight, iconColor: colors.textSecondary },
                { icon: 'shield-checkmark-outline', title: 'Privacy Policy', iconBg: colors.surfaceLight, iconColor: colors.textSecondary },
            ],
        },
    ];

    const handleLogout = () => {
        Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Logout',
                    style: 'destructive',
                    onPress: () => router.replace('/(auth)/login'),
                },
            ]
        );
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Profile Card */}
                <View style={styles.profileCard}>
                    <View style={styles.avatarContainer}>
                        <View style={styles.avatar}>
                            <Text style={styles.avatarText}>JD</Text>
                        </View>
                        <TouchableOpacity style={styles.editButton}>
                            <Ionicons name="pencil" size={14} color={colors.textLight} />
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.userName}>John Doe</Text>
                    <Text style={styles.userPhone}>+263 77 123 4567</Text>
                    <Text style={styles.userEmail}>john.doe@email.com</Text>
                </View>

                {/* Menu Sections */}
                <View style={styles.content}>
                    {menuItems.map((section, sectionIndex) => (
                        <View key={sectionIndex} style={styles.section}>
                            <Text style={styles.sectionTitle}>{section.section}</Text>
                            <View style={styles.menuCard}>
                                {section.items.map((item, itemIndex) => (
                                    <TouchableOpacity
                                        key={itemIndex}
                                        style={[
                                            styles.menuItem,
                                            itemIndex < section.items.length - 1 && styles.menuItemBorder,
                                        ]}
                                        onPress={item.onPress}
                                    >
                                        <View style={styles.menuItemLeft}>
                                            <View style={[styles.menuItemIcon, { backgroundColor: item.iconBg }]}>
                                                <Ionicons name={item.icon as any} size={20} color={item.iconColor} />
                                            </View>
                                            <Text style={styles.menuItemText}>{item.title}</Text>
                                        </View>
                                        <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    ))}

                    {/* Logout Button */}
                    <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                        <Ionicons name="log-out-outline" size={22} color="#EF4444" />
                        <Text style={styles.logoutText}>Logout</Text>
                    </TouchableOpacity>

                    {/* App Info */}
                    <View style={styles.appInfo}>
                        <Text style={styles.appVersion}>Magetsi v1.0.0</Text>
                        <Text style={styles.appCopyright}>© 2026 Qwiktech Solutions</Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    profileCard: {
        alignItems: 'center',
        backgroundColor: colors.surface,
        marginHorizontal: spacing.lg,
        marginTop: spacing.lg,
        borderRadius: borderRadius.xl,
        padding: spacing.xl,
        marginBottom: spacing.lg,
        ...shadows.medium,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: spacing.md,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarText: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.textLight,
    },
    editButton: {
        position: 'absolute',
        bottom: 0,
        right: -4,
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: colors.accent,
        borderWidth: 3,
        borderColor: colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
    },
    userName: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 4,
    },
    userPhone: {
        fontSize: 14,
        color: colors.textSecondary,
        marginBottom: 2,
    },
    userEmail: {
        fontSize: 13,
        color: colors.textMuted,
    },
    content: {
        paddingHorizontal: spacing.lg,
    },
    section: {
        marginBottom: spacing.lg,
    },
    sectionTitle: {
        fontSize: 12,
        color: colors.textSecondary,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: spacing.sm,
        marginLeft: spacing.sm,
    },
    menuCard: {
        backgroundColor: colors.surface,
        borderRadius: borderRadius.lg,
        overflow: 'hidden',
        ...shadows.small,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: spacing.md,
    },
    menuItemBorder: {
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    menuItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
    },
    menuItemIcon: {
        width: 36,
        height: 36,
        borderRadius: borderRadius.sm,
        alignItems: 'center',
        justifyContent: 'center',
    },
    menuItemText: {
        fontSize: 15,
        color: colors.text,
        fontWeight: '500',
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.sm,
        backgroundColor: '#FEE2E2',
        borderRadius: borderRadius.lg,
        padding: spacing.md,
        marginBottom: spacing.xl,
    },
    logoutText: {
        fontSize: 15,
        color: '#EF4444',
        fontWeight: '600',
    },
    appInfo: {
        alignItems: 'center',
        paddingBottom: spacing.xl,
    },
    appVersion: {
        fontSize: 13,
        color: colors.textMuted,
        fontWeight: '500',
    },
    appCopyright: {
        fontSize: 11,
        color: colors.textMuted,
        marginTop: 2,
    },
});
