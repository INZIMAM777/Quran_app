/**
 * Spacing and Layout Constants
 */

export const Spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
    xxxl: 64,
};

export const BorderRadius = {
    small: 4,
    medium: 8,
    large: 12,
    xlarge: 16,
    xxlarge: 24,
    circle: 9999,
};

export const IconSizes = {
    small: 16,
    medium: 24,
    large: 32,
    xlarge: 48,
};

export const Layout = {
    screenPadding: Spacing.md,
    cardPadding: Spacing.md,
    sectionSpacing: Spacing.lg,

    // Common dimensions
    tabBarHeight: 60,
    headerHeight: 56,

    // Touch targets (accessibility)
    minTouchTarget: 44,
};

export default {
    Spacing,
    BorderRadius,
    IconSizes,
    Layout,
};
