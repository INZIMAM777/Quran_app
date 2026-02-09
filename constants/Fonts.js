/**
 * Typography System for Quran App
 * Font sizes, families, and weights
 */

export const FontSizes = {
    // Arabic Text - Large and readable
    arabicXL: 32,
    arabicLarge: 28,
    arabicMedium: 24,
    arabicSmall: 20,

    // UI Text
    heading1: 24,
    heading2: 20,
    heading3: 18,
    body: 16,
    bodyLarge: 18,
    caption: 14,
    small: 12,

    // Ayah Number
    ayahNumber: 14,
};

export const FontWeights = {
    light: '300',
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
};

export const LineHeights = {
    // Arabic needs extra spacing
    arabicTight: 1.6,
    arabicNormal: 1.8,
    arabicRelaxed: 2.0,
    arabicLoose: 2.2,

    // UI text
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
};

// Font families will be loaded via expo-font
// For now, we'll use system defaults and plan for custom fonts
export const FontFamilies = {
    // Arabic - To be loaded
    arabic: 'System', // Will be replaced with Amiri or Uthmani
    arabicBold: 'System',

    // English/UI - System fonts work well
    ui: 'System',
    uiBold: 'System',
};

// Text presets for common use cases
export const TextPresets = {
    // Arabic text styles
    arabicLarge: {
        fontSize: FontSizes.arabicLarge,
        lineHeight: FontSizes.arabicLarge * LineHeights.arabicRelaxed,
        fontFamily: FontFamilies.arabic,
    },
    arabicMedium: {
        fontSize: FontSizes.arabicMedium,
        lineHeight: FontSizes.arabicMedium * LineHeights.arabicNormal,
        fontFamily: FontFamilies.arabic,
    },

    // UI text styles
    heading1: {
        fontSize: FontSizes.heading1,
        fontWeight: FontWeights.bold,
        lineHeight: FontSizes.heading1 * LineHeights.tight,
    },
    heading2: {
        fontSize: FontSizes.heading2,
        fontWeight: FontWeights.semibold,
        lineHeight: FontSizes.heading2 * LineHeights.normal,
    },
    body: {
        fontSize: FontSizes.body,
        fontWeight: FontWeights.regular,
        lineHeight: FontSizes.body * LineHeights.normal,
    },
    caption: {
        fontSize: FontSizes.caption,
        fontWeight: FontWeights.regular,
        lineHeight: FontSizes.caption * LineHeights.normal,
    },
};

export default {
    FontSizes,
    FontWeights,
    LineHeights,
    FontFamilies,
    TextPresets,
};
