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

// Font families loaded via expo-font in _layout.jsx
export const FontFamilies = {
    // Arabic - Default Indo-Pak Nastaliq style
    arabic: 'IndoPak',
    arabicBold: 'IndoPak',

    // English/UI - System fonts work well
    ui: 'System',
    uiBold: 'System',
};

// Available Quran font options — all bundled locally (offline)
export const QURAN_FONTS = [
    {
        id: 'IndoPak',
        name: 'Indo-Pak (PDMS)',
        style: 'Nastaliq',
        description: 'Traditional Pakistani/Indian Mushaf style',
        preview: 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
        lineHeightMultiplier: 2.2,
    },
    {
        id: 'NotoNastaliq',
        name: 'Noto Nastaliq',
        style: 'Nastaliq',
        description: 'Modern Nastaliq style by Google',
        preview: 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
        lineHeightMultiplier: 2.2,
    },
    {
        id: 'AmiriQuran',
        name: 'Amiri Quran',
        style: 'Naskh',
        description: 'Classic Naskh Quran typeface',
        preview: 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
        lineHeightMultiplier: 1.8,
    },
    {
        id: 'Amiri',
        name: 'Amiri',
        style: 'Naskh',
        description: 'Elegant Naskh inspired by Cairo press',
        preview: 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
        lineHeightMultiplier: 1.8,
    },
    {
        id: 'Scheherazade',
        name: 'Scheherazade',
        style: 'Naskh',
        description: 'Traditional Naskh by SIL International',
        preview: 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
        lineHeightMultiplier: 1.8,
    },
];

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
    QURAN_FONTS,
    TextPresets,
};
