// Magetsi App Theme
// Brand Colors: Navy (#1C214B) + Orange (#F3532B)

export const colors = {
    // Primary colors (navy blue from brand)
    primary: 'rgba(28, 33, 75, 1)',  // #1C214B - Navy
    primaryLight: 'rgba(28, 33, 75, 0.8)',
    primaryDark: 'rgba(20, 24, 55, 1)',

    // Accent color (orange thunderbolt)
    accent: '#F3532B',              // Orange
    accentLight: '#FF6B47',

    // Background colors
    background: '#F5F5F5',          // Light gray
    surface: '#FFFFFF',             // Pure white cards
    surfaceLight: '#FAFAFA',        // Slightly off-white

    // Status colors
    success: '#10B981',             // Green
    warning: '#F59E0B',             // Orange
    error: '#EF4444',               // Red

    // Text colors
    text: 'rgba(28, 33, 75, 1)',    // Navy (same as primary)
    textSecondary: '#6B7280',       // Medium gray
    textMuted: '#9CA3AF',           // Light gray
    textLight: '#FFFFFF',           // White text on dark bg

    // Border colors
    border: '#E5E7EB',              // Light border
    borderLight: '#F3F4F6',         // Very light border

    // Gradient colors
    gradientStart: 'rgba(28, 33, 75, 1)',
    gradientEnd: 'rgba(28, 33, 75, 0.7)',
};

export const spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
};

export const borderRadius = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 999,
};

export const typography = {
    h1: {
        fontSize: 28,
        fontWeight: 'bold' as const,
        lineHeight: 36,
    },
    h2: {
        fontSize: 22,
        fontWeight: '600' as const,
        lineHeight: 28,
    },
    h3: {
        fontSize: 18,
        fontWeight: '600' as const,
        lineHeight: 24,
    },
    body: {
        fontSize: 16,
        fontWeight: '400' as const,
        lineHeight: 24,
    },
    bodySmall: {
        fontSize: 14,
        fontWeight: '400' as const,
        lineHeight: 20,
    },
    caption: {
        fontSize: 12,
        fontWeight: '400' as const,
        lineHeight: 16,
    },
    button: {
        fontSize: 16,
        fontWeight: '600' as const,
        lineHeight: 24,
    },
};

export const shadows = {
    small: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    medium: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
    },
    large: {
        shadowColor: 'rgba(28, 33, 75, 0.3)',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 20,
        elevation: 8,
    },
};
