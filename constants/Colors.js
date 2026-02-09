/**
 * Color Palette for Quran App
 * Designed for calm, spiritual reading experience
 */

export const LightColors = {
  // Backgrounds
  background: '#FAF9F6',        // Off-white, easy on eyes
  surface: '#FFFFFF',           // Card backgrounds
  surfaceVariant: '#F1F0EC',    // Subtle variation
  
  // Text
  textPrimary: '#1F2937',       // Arabic text, headings
  textSecondary: '#6B7280',     // Translation, metadata
  textTertiary: '#9CA3AF',      // Hints, disabled
  
  // Accent
  primary: '#4A7C59',           // Green - buttons, active states
  primaryLight: '#6B9D7C',      // Hover, pressed states
  primaryDark: '#2D5F4C',       // Darker shade
  accent: '#C9A961',            // Gold - highlights, special UI
  accentLight: '#D4AF37',       // Lighter gold
  
  // Functional
  border: '#E5E7EB',
  divider: '#F3F4F6',
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  
  // Special
  ayahNumberBg: '#C9A961',      // Gold circle for ayah numbers
  bismillah: '#4A7C59',         // Color for Bismillah text
};

export const DarkColors = {
  // Backgrounds
  background: '#0F1419',        // Deep dark blue-black
  surface: '#1A1F2E',           // Card backgrounds
  surfaceVariant: '#252B3B',    // Subtle variation
  
  // Text
  textPrimary: '#F9FAFB',       // Arabic text, headings
  textSecondary: '#D1D5DB',     // Translation, metadata
  textTertiary: '#9CA3AF',      // Hints, disabled
  
  // Accent
  primary: '#6B9D7C',           // Lighter green for contrast
  primaryLight: '#8AB99A',      // Hover states
  primaryDark: '#4A7C59',       // Darker shade
  accent: '#D4AF37',            // Brighter gold for dark mode
  accentLight: '#E5C158',       // Lighter gold
  
  // Functional
  border: '#374151',
  divider: '#1F2937',
  success: '#34D399',
  error: '#F87171',
  warning: '#FBBF24',
  
  // Special
  ayahNumberBg: '#D4AF37',      // Gold circle for ayah numbers
  bismillah: '#6B9D7C',         // Color for Bismillah text
};

// Theme selector
export const Colors = {
  light: LightColors,
  dark: DarkColors,
};

export default Colors;
