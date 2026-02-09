# Quran Mobile Application - Design & Architecture Document

## 📱 App Overview

**Name:** QuranFlow (suggested name - can be customized)

**Purpose:** A distraction-free, halal Quran reading application that provides a calm and spiritually focused experience for Muslims of all ages.

**Target Users:**
- Muslims seeking daily Quran reading
- Students of Islamic studies
- New Muslims learning to read Quran
- Elderly users needing large, clear text
- Anyone wanting offline Quran access

**Core Values:**
- **Halal First:** No ads, no user tracking, no distractions
- **Simplicity:** Easy navigation for all age groups
- **Accessibility:** Large text, clear fonts, high contrast
- **Spiritual Focus:** Design encourages contemplation and focus

---

## 🎨 UI/UX Principles Specific to Quran Apps

### 1. **Respect & Reverence**
- Use calming colors that evoke peace and spirituality
- Avoid flashy animations or distracting elements
- Maintain clean whitespace for visual breathing room
- Treat Arabic text as primary, not secondary

### 2. **Readability First**
- **Font Sizes:** 
  - Arabic text: 24-32px minimum
  - Translation: 16-18px
  - Headers: 20-24px
- **Line Height:** 1.8-2.2 for Arabic text (wider spacing)
- **Font Choices:**
  - Arabic: Amiri, Uthmani, KFGQPC Uthman Taha, Scheherazade
  - English: Lato, Roboto, Open Sans

### 3. **Color Psychology for Islamic Apps**
- **Primary:** Soft greens (#2D5F4C, #4A7C59) - symbolizing peace, paradise
- **Accent:** Gold/warm tones (#C9A961, #D4AF37) - symbolizing light, guidance
- **Background Light:** Off-white (#F8F6F1, #FAF9F6) - reduces eye strain
- **Background Dark:** Deep blue-black (#0F1419, #1A1F2E) - night reading
- **Text:** High contrast but not pure black (#2C2C2C vs #FFFFFF)

### 4. **Navigation Patterns**
- **Bottom Tab Navigation:** Easy thumb reach
- **Swipe Gestures:** Natural page turning (right-to-left for Arabic flow)
- **Back Button:** Always visible and intuitive
- **No Dead Ends:** Every screen has clear exit path

### 5. **Arabic Text Handling**
- **RTL Support:** Proper right-to-left rendering
- **Tajweed Colors (Optional):** Color-coded rules for proper recitation
- **No Text Breaking:** Keep ayah numbers with their ayahs
- **Verse Numbering:** Use Arabic-Indic numerals (۱، ۲، ۳)

### 6. **Spiritual UX Considerations**
- **Wudu Reminder (Optional):** Gentle reminder before reading
- **Quiet Transitions:** Smooth, non-distracting animations (200-300ms)
- **Minimal Notifications:** Only for reading goals if enabled
- **Respect for Sacred Text:** No editing, copying individual words out of context

---

## 📋 Screen List & Structure

```
App
├── (Auth - Optional Future Feature)
│   └── Welcome Screen
│
└── Main App (Bottom Tabs)
    ├── 📖 Read Tab
    │   ├── Surah List Screen (Home)
    │   ├── Juz List Screen (Optional)
    │   └── Surah Reading Screen
    │
    ├── 🔖 Bookmarks Tab
    │   └── Bookmarks List Screen
    │
    └── ⚙️ Settings Tab
        └── Settings Screen
```

### Screen Details

#### 1. **Surah List Screen** (Home - Read Tab)
**Purpose:** Browse and select a Surah to read

**UI Elements:**
- Search bar (search by Surah name/number)
- Scrollable list of all 114 Surahs
- Each list item shows:
  - Surah number (Arabic-Indic numerals)
  - Arabic name (large, bold)
  - English name + translation
  - Revelation type (Meccan/Medinan) - small badge
  - Number of ayahs
  - Play icon for full Surah audio (optional)

**Interactions:**
- Tap Surah → Navigate to Reading Screen
- Search → Filter list in real-time
- Long press → Quick bookmark option

---

#### 2. **Surah Reading Screen**
**Purpose:** Read Quran ayah by ayah with optional translation

**UI Elements:**

**Header:**
- Surah name (Arabic + English)
- Bismillah (at top, decorative)
- Back button
- Options menu (font size, translation toggle, audio)

**Main Content Area:**
- Ayah display (one or multiple per view - user preference)
- Each ayah card contains:
  - Arabic text (large, centered or right-aligned)
  - Ayah number in circle (decorative)
  - Translation (if toggled on) - smaller, below Arabic
  - Audio play button (mini icon per ayah)

**Footer:**
- Previous/Next ayah buttons
- Bookmark current ayah
- Page/Ayah progress indicator

**Interactions:**
- Swipe right → Previous ayah
- Swipe left → Next ayah
- Tap ayah → Show options (bookmark, share, copy, play audio)
- Tap audio icon → Play/pause recitation for that ayah
- Pinch to zoom → Adjust text size

---

#### 3. **Bookmarks Screen**
**Purpose:** Access saved ayahs and resume reading

**UI Elements:**
- List of bookmarked ayahs
- Each bookmark shows:
  - Surah name + Ayah number
  - First few words of ayah (Arabic)
  - Date bookmarked
  - Delete/Edit icon

**Special Item:**
- "Last Read" bookmark (auto-saved, highlighted)

**Interactions:**
- Tap bookmark → Navigate to that ayah in Reading Screen
- Swipe to delete
- Empty state: Gentle message encouraging reading

---

#### 4. **Settings Screen**
**Purpose:** Customize reading experience

**Settings Groups:**

**Reading Preferences:**
- Theme: Light / Dark / Auto
- Font Size: Slider (Small, Medium, Large, Extra Large)
- Arabic Font: Dropdown (Amiri, Uthmani, etc.)
- Translation Language: Dropdown (English, Urdu, etc.)
- Show Translation by Default: Toggle
- Translation Font Size: Slider

**Audio Settings:**
- Reciter Selection: Dropdown (AbdulBaset, Sudais, Minshawi, etc.)
- Audio Quality: High / Medium / Low
- Auto-play next ayah: Toggle

**App Settings:**
- Notifications: On/Off
- Daily Reading Reminder: Time picker
- Keep Screen Awake while reading: Toggle

**About:**
- App version
- Data source (AlQuran Cloud API)
- Developers/Credits
- Privacy Policy (confirming no tracking)
- Share App

---

## 🔄 User Flow Diagram

```
[App Launch]
    ↓
[Surah List Screen]
    ↓
    ├─→ [Search Surah] → [Filtered Results] → [Select Surah]
    ├─→ [Tap Surah directly]
    └─→ [Bookmarks Tab] → [Tap Bookmark]
              ↓
    [Surah Reading Screen]
              ↓
    ├─→ Read ayah by ayah (swipe/tap)
    ├─→ Toggle translation on/off
    ├─→ Play audio for ayah
    ├─→ Bookmark ayah
    ├─→ Adjust settings (font size, theme)
    └─→ [Back to Surah List]
              ↓
    [Settings Tab] → Customize experience
```

### Key User Journeys

**Journey 1: First Time Reader**
1. Launch app → See Surah List
2. Read brief onboarding tooltip (optional)
3. Tap "Al-Fatihah" (Surah 1)
4. Read with translation enabled
5. Tap audio to hear recitation
6. App auto-saves progress as "Last Read"

**Journey 2: Daily Reader (Returning User)**
1. Launch app
2. Tap "Resume" button (shows last read ayah)
3. Continue reading from bookmark
4. Swipe through ayahs
5. Toggle translation off (already memorized)
6. Exit - progress auto-saved

**Journey 3: Bookmark & Reference**
1. Reading Surah Kahf (Friday routine)
2. Find meaningful ayah
3. Long-press → Bookmark
4. Later: Go to Bookmarks tab
5. Review saved ayahs
6. Tap to revisit in context

---

## 🧩 Component Breakdown

### 1. **Navigation Components**

#### `BottomTabNavigator`
- Contains 3 tabs: Read, Bookmarks, Settings
- Custom tab bar with icons and labels
- Active tab highlighted with accent color

#### `Header`
- Reusable header component
- Props: `title`, `showBack`, `rightAction`
- Used across all screens

---

### 2. **Surah List Components**

#### `SurahListScreen`
- Container component
- Manages search state
- Fetches Surah metadata

#### `SearchBar`
- Input field with search icon
- Real-time filtering
- Clear button

#### `SurahCard`
- Props: `surahNumber`, `arabicName`, `englishName`, `revelationType`, `ayahCount`
- Renders individual Surah in list
- Ripple effect on press (Android)
- Hover effect (if web)

#### `SectionHeader`
- Groups Surahs by Juz (optional feature)
- Sticky header behavior

---

### 3. **Reading Screen Components**

#### `SurahReadingScreen`
- Container with lazy loading for ayahs
- Manages audio player state
- Handles bookmarking logic

#### `BismillahHeader`
- Decorative component
- Shows at top of Surah (except Surah 9)
- Centered, calligraphic style

#### `AyahCard`
- Props: `ayahNumber`, `arabicText`, `translation`, `showTranslation`, `onPlay`, `onBookmark`
- Main reading component
- Touchable for interactions

#### `AyahNumber`
- Circular decorative badge
- Arabic-Indic numerals
- Gold accent color

#### `AudioPlayer`
- Mini player for ayah audio
- Play/pause button
- Progress indicator (optional)

#### `ReadingControls`
- Bottom sheet / floating action buttons
- Font size adjustment
- Translation toggle
- Share/Copy options

---

### 4. **Bookmark Components**

#### `BookmarksScreen`
- Fetches bookmarks from async storage
- Empty state component

#### `BookmarkCard`
- Props: `surahName`, `ayahNumber`, `arabicPreview`, `dateAdded`
- Swipeable for delete
- Tap to navigate

#### `LastReadBanner`
- Special highlighted card
- Shows last reading position
- Quick resume button

---

### 5. **Settings Components**

#### `SettingsScreen`
- Grouped list of settings

#### `SettingGroup`
- Section header + settings items
- Collapsible (optional)

#### `SettingRow`
- Reusable setting item
- Types: Toggle, Dropdown, Slider, Navigation
- Props: `label`, `value`, `type`, `onChange`

#### `ThemeToggle`
- Light/Dark/Auto selector
- Visual preview of theme

#### `FontSizeSlider`
- Interactive slider
- Live preview of text size

---

### 6. **Shared/Common Components**

#### `LoadingSpinner`
- Used during API calls
- Islamic geometric pattern animation (optional)

#### `ErrorDisplay`
- Shows when API fails
- Friendly message + retry button

#### `EmptyState`
- Used in bookmarks, search results
- Encouraging message with icon

#### `Button`
- Primary, Secondary, Text variants
- Consistent styling across app

#### `Modal`
- Reusable modal wrapper
- Used for settings overlays, confirmations

---

## 📊 Data Flow Architecture

### API Integration: AlQuran Cloud

**Base URL:** `https://api.alquran.cloud/v1`

**Key Endpoints:**

1. **Get all Surahs (metadata):**
   ```
   GET /surah
   ```
   Returns: List of 114 Surahs with names, revelation type, ayah count

2. **Get specific Surah:**
   ```
   GET /surah/{surahNumber}
   ```
   Returns: All ayahs of the Surah in Arabic

3. **Get Surah with translation:**
   ```
   GET /surah/{surahNumber}/editions/{edition1},{edition2}
   ```
   Example: `/surah/1/editions/quran-uthmani,en.sahih`
   Returns: Arabic + English translation combined

4. **Get specific Ayah:**
   ```
   GET /ayah/{ayahKey}
   ```
   Example: `/ayah/1:1` (Surah 1, Ayah 1)

5. **Audio files:**
   ```
   https://cdn.alquran.cloud/media/audio/ayah/{reciter}/{ayahGlobalNumber}
   ```
   Example: `https://cdn.alquran.cloud/media/audio/ayah/ar.alafasy/1`

**Available Reciters:**
- `ar.alafasy` - Mishary Rashid Alafasy
- `ar.abdulbasitmurattal` - Abdul Basit (Murattal)
- `ar.abdurrahmaansudais` - Abdurrahman As-Sudais
- `ar.minshawi` - Mohamed Siddiq Al-Minshawi

**Translation Editions:**
- `en.sahih` - Sahih International
- `en.yusufali` - Yusuf Ali
- `en.pickthall` - Pickthall
- `ur.jalandhry` - Urdu translation by Jalandhry

---

### State Management

**Options:**
1. **React Context API** (Recommended for this app)
   - Lightweight, built-in
   - Good for moderate complexity
   - Contexts: ThemeContext, SettingsContext, BookmarkContext

2. **Redux Toolkit** (If app grows)
   - For complex state
   - Better devtools
   - Slices: user, settings, bookmarks, audio

**Recommended: Context API Setup**

```javascript
// ThemeContext - Dark/Light mode
// SettingsContext - User preferences (font size, translation, etc.)
// BookmarkContext - Saved ayahs and last read position
// AudioContext - Current playing ayah, reciter, playback state
```

---

### Local Data Storage

**AsyncStorage** (Expo's async-storage)

**Stored Data:**

1. **User Settings:**
   ```json
   {
     "theme": "dark",
     "fontSize": 28,
     "arabicFont": "Amiri",
     "translationLanguage": "en.sahih",
     "showTranslation": true,
     "reciter": "ar.alafasy",
     "autoPlayNext": false,
     "keepScreenAwake": true
   }
   ```

2. **Bookmarks:**
   ```json
   [
     {
       "id": "uuid",
       "surahNumber": 18,
       "ayahNumber": 10,
       "arabicPreview": "إِذْ أَوَى ٱلْفِتْيَةُ...",
       "surahName": "Al-Kahf",
       "dateAdded": "2026-02-06T18:30:00Z"
     }
   ]
   ```

3. **Last Read Position:**
   ```json
   {
     "surahNumber": 2,
     "ayahNumber": 45,
     "timestamp": "2026-02-06T22:15:00Z"
   }
   ```

4. **Offline Cache (Future Feature):**
   - Cache entire Quran text
   - Download audio files for offline playback

---

### Data Flow Diagram

```
┌─────────────────┐
│   User Action   │
└────────┬────────┘
         │
         ↓
┌─────────────────┐     ┌──────────────┐
│   Component     │────→│    Context   │
│  (UI Layer)     │←────│   (State)    │
└────────┬────────┘     └──────────────┘
         │
         ↓
┌─────────────────┐
│   API Service   │ ← Fetch from AlQuran Cloud
│  (Data Layer)   │ → Return formatted data
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│  AsyncStorage   │ ← Save bookmarks, settings
│  (Persistence)  │ → Load on app launch
└─────────────────┘
```

**Example Flow: User Bookmarks an Ayah**

1. User taps bookmark icon on `AyahCard`
2. `AyahCard` calls `onBookmark()` passed from parent
3. Parent component (`SurahReadingScreen`) calls `BookmarkContext.addBookmark()`
4. Context updates state (adds bookmark to array)
5. Context calls `AsyncStorage.setItem()` to persist
6. UI updates (bookmark icon changes to "filled")
7. Bookmarks Screen automatically reflects new bookmark

---

## 🎯 Implementation Phases

### Phase 1: Core Setup (Week 1)
- [ ] Initialize Expo project
- [ ] Setup Expo Router / React Navigation
- [ ] Install dependencies (fonts, icons, async-storage)
- [ ] Create folder structure
- [ ] Setup theme system (colors, fonts)
- [ ] Create basic navigation (bottom tabs)

### Phase 2: Surah List (Week 1-2)
- [ ] API integration for Surah metadata
- [ ] Build `SurahListScreen`
- [ ] Create `SurahCard` component
- [ ] Implement search functionality
- [ ] Add loading and error states

### Phase 3: Reading Screen (Week 2-3)
- [ ] API integration for Surah text + translation
- [ ] Build `SurahReadingScreen`
- [ ] Create `AyahCard` component
- [ ] Implement swipe navigation
- [ ] Add Bismillah header
- [ ] Implement font size adjustment

### Phase 4: Audio Playback (Week 3)
- [ ] Integrate Expo AV for audio
- [ ] Build audio player controls
- [ ] Implement play/pause per ayah
- [ ] Add reciter selection
- [ ] Handle audio loading states

### Phase 5: Bookmarks (Week 3-4)
- [ ] Setup AsyncStorage
- [ ] Implement bookmark add/remove
- [ ] Build `BookmarksScreen`
- [ ] Create "Last Read" auto-bookmark
- [ ] Add bookmark sync across app

### Phase 6: Settings (Week 4)
- [ ] Build `SettingsScreen`
- [ ] Implement theme toggle (Light/Dark)
- [ ] Add all user preferences
- [ ] Save settings to AsyncStorage
- [ ] Apply settings app-wide via Context

### Phase 7: Polish & Testing (Week 5)
- [ ] Test on iOS and Android
- [ ] Test RTL text rendering
- [ ] Optimize performance (FlatList, memoization)
- [ ] Add splash screen
- [ ] Add app icon
- [ ] Write basic documentation

### Phase 8: Optional Future Features
- [ ] Offline mode (download Quran)
- [ ] Tajweed color-coding
- [ ] Juz navigation
- [ ] Reading statistics
- [ ] Multiple translations side-by-side
- [ ] Prayer times integration
- [ ] Daily reminders
- [ ] Tafsir (commentary) integration

---

## 📁 Project File Structure

```
quran-app/
├── app/                          # Expo Router screens
│   ├── (tabs)/                   # Tab navigation group
│   │   ├── _layout.jsx           # Tab navigator
│   │   ├── index.jsx             # Surah List (Read tab)
│   │   ├── bookmarks.jsx         # Bookmarks tab
│   │   └── settings.jsx          # Settings tab
│   ├── surah/
│   │   └── [id].jsx              # Dynamic route for Surah reading
│   └── _layout.jsx               # Root layout
│
├── components/
│   ├── common/
│   │   ├── Button.jsx
│   │   ├── LoadingSpinner.jsx
│   │   ├── ErrorDisplay.jsx
│   │   └── EmptyState.jsx
│   ├── surah/
│   │   ├── SurahCard.jsx
│   │   ├── SearchBar.jsx
│   │   └── SurahListHeader.jsx
│   ├── reading/
│   │   ├── AyahCard.jsx
│   │   ├── AyahNumber.jsx
│   │   ├── BismillahHeader.jsx
│   │   ├── AudioPlayer.jsx
│   │   └── ReadingControls.jsx
│   ├── bookmarks/
│   │   ├── BookmarkCard.jsx
│   │   └── LastReadBanner.jsx
│   └── settings/
│       ├── SettingRow.jsx
│       ├── ThemeToggle.jsx
│       └── FontSizeSlider.jsx
│
├── contexts/
│   ├── ThemeContext.jsx
│   ├── SettingsContext.jsx
│   ├── BookmarkContext.jsx
│   └── AudioContext.jsx
│
├── services/
│   ├── api.js                    # AlQuran Cloud API functions
│   ├── storage.js                # AsyncStorage wrapper
│   └── audio.js                  # Audio playback helpers
│
├── constants/
│   ├── Colors.js                 # Color palette
│   ├── Fonts.js                  # Font definitions
│   ├── Reciters.js               # List of available reciters
│   └── Translations.js           # Available translations
│
├── utils/
│   ├── helpers.js                # General utility functions
│   └── arabicNumerals.js         # Convert to Arabic-Indic numerals
│
├── assets/
│   ├── fonts/                    # Amiri, Uthmani fonts
│   ├── images/                   # App icon, splash
│   └── sounds/                   # UI sounds (optional)
│
├── app.json                      # Expo configuration
├── package.json
└── README.md
```

---

## 🎨 Design System

### Color Palette

**Light Theme:**
```javascript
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
  accent: '#C9A961',            // Gold - highlights, special UI
  
  // Functional
  border: '#E5E7EB',
  divider: '#F3F4F6',
  success: '#10B981',
  error: '#EF4444',
};
```

**Dark Theme:**
```javascript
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
  accent: '#D4AF37',            // Brighter gold for dark mode
  
  // Functional
  border: '#374151',
  divider: '#1F2937',
  success: '#34D399',
  error: '#F87171',
};
```

### Typography Scale

```javascript
export const FontSizes = {
  // Arabic Text
  arabicXL: 32,
  arabicLarge: 28,
  arabicMedium: 24,
  arabicSmall: 20,
  
  // UI Text
  heading1: 24,
  heading2: 20,
  heading3: 18,
  body: 16,
  caption: 14,
  small: 12,
};

export const FontFamilies = {
  // Arabic
  amiri: 'Amiri-Regular',
  amiriBold: 'Amiri-Bold',
  uthmani: 'UthmanicHafs',          // Needs to be loaded
  scheherazade: 'Scheherazade-Regular',
  
  // English/UI
  lato: 'Lato-Regular',
  latoBold: 'Lato-Bold',
  roboto: 'Roboto-Regular',
  robotoBold: 'Roboto-Bold',
};
```

### Spacing System

```javascript
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};
```

### Border Radius

```javascript
export const BorderRadius = {
  small: 4,
  medium: 8,
  large: 12,
  xlarge: 16,
  circle: 9999,
};
```

---

## 🔧 Technical Considerations

### 1. **Performance Optimization**
- Use `FlatList` with `windowSize` optimization for Surah list
- Implement `React.memo()` for `AyahCard` to prevent unnecessary re-renders
- Lazy load ayahs (paginate if Surah is very long like Baqarah - 286 ayahs)
- Cache API responses in memory for recently viewed Surahs
- Use `useMemo` and `useCallback` appropriately

### 2. **Arabic Text Rendering**
- Install and load custom Arabic fonts (Amiri is available via Google Fonts)
- Test RTL layout across all screens
- Ensure proper text wrapping (no broken words)
- Use `textAlign: 'right'` for Arabic, `writingDirection: 'rtl'`
- Handle Arabic-Indic numerals (۱۲۳۴۵۶۷۸۹۰)

### 3. **Audio Handling**
- Use **Expo AV** library (`expo-av`)
- Preload next ayah audio for seamless playback
- Handle network errors gracefully (offline mode)
- Implement audio caching (optional)
- Show loading state while audio loads
- Pause audio when app goes to background

### 4. **Offline Support (Future)**
- Use **Expo FileSystem** to download and store Quran text locally
- Download audio files for selected Surahs
- Implement sync logic (check for updates)
- Show offline indicator when no internet

### 5. **Accessibility**
- High contrast text (especially in dark mode)
- Large touch targets (minimum 44x44px)
- Screen reader support for visually impaired
- Font scaling (respect system font size settings)
- Haptic feedback for important actions

### 6. **Platform-Specific Considerations**
- **iOS:** 
  - Test on iPhone SE (small screen) and Pro Max (large screen)
  - Respect safe area insets (notch, home indicator)
  - Use iOS-style modals and alerts
- **Android:**
  - Test Material Design ripple effects
  - Handle back button properly
  - Test on various screen sizes (tablets too)
- **Both:**
  - Landscape mode support (optional - reading might be better)

### 7. **Testing Strategy**
- Unit tests for utility functions (Arabic numeral conversion, etc.)
- Integration tests for API service
- Manual testing on real devices (iOS + Android)
- Test with slow internet (API loading states)
- Test RTL with Arabic system language

---

## 📦 Key Dependencies

```json
{
  "dependencies": {
    "expo": "~51.0.0",
    "expo-router": "~3.5.0",
    "react-native": "0.74.0",
    "react-native-safe-area-context": "^4.10.0",
    "react-native-screens": "^3.31.0",
    
    "expo-av": "~14.0.0",                    // Audio playback
    "@react-native-async-storage/async-storage": "^1.23.0",  // Storage
    "expo-font": "~12.0.0",                  // Custom fonts
    "expo-splash-screen": "~0.27.0",         // Splash screen
    "expo-status-bar": "~1.12.0",            // Status bar
    
    "axios": "^1.7.0",                       // API calls (or use fetch)
    "react-native-gesture-handler": "~2.16.0", // Swipe gestures
    "react-native-reanimated": "~3.10.0"     // Smooth animations
  }
}
```

---

## 🚀 Getting Started (Next Steps)

Once you're ready to implement, here's how to start:

### 1. Initialize Expo Project
```bash
npx create-expo-app quran-app --template blank
cd quran-app
```

### 2. Install Expo Router
```bash
npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar
```

### 3. Install Core Dependencies
```bash
npx expo install expo-av @react-native-async-storage/async-storage expo-font
```

### 4. Setup Project Structure
Create folders: `components`, `contexts`, `services`, `constants`, `utils`, `assets/fonts`

### 5. Configure Fonts
Download Amiri font, add to `assets/fonts`, load in `app/_layout.jsx`

### 6. Start Development
```bash
npx expo start
```

---

## 📝 Notes & Best Practices

1. **Respect the Sacred Text:**
   - Never allow users to edit Quran text
   - Be careful with copy/paste (context matters)
   - Include source attribution (AlQuran Cloud)

2. **Community Feedback:**
   - Beta test with Muslims of different ages
   - Get feedback on font sizes, colors
   - Test with Arabic native speakers

3. **Continuous Improvement:**
   - Monitor API changes (AlQuran Cloud)
   - Update translations when better ones available
   - Add features based on user requests

4. **Halal Revenue (Future):**
   - If monetization needed: one-time purchase, no ads
   - Optional donations (never required)
   - Sadaqah Jariyah model (ongoing charity)

---

## 📚 Additional Resources

**Quran APIs:**
- [AlQuran Cloud API Docs](https://alquran.cloud/api)
- [Quran.com API](https://quran.api-docs.io/)

**Arabic Fonts:**
- [Amiri Font](https://fonts.google.com/specimen/Amiri)
- [Scheherazade New](https://software.sil.org/scheherazade/)
- [KFGQPC Uthman Taha](https://fonts.qurancomplex.gov.sa/)

**Design Inspiration:**
- Quran.com app
- Muslim Pro (UI patterns)
- Ayah.app

**React Native Resources:**
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Expo Router](https://expo.github.io/router/docs/)

---

## ✅ Ready to Build?

This document provides a complete blueprint. You can now:

1. **Review and Customize:** Adjust colors, features, or flow as needed
2. **Set Up Project:** Follow "Getting Started" section
3. **Start with Phase 1:** Core setup and navigation
4. **Iterate:** Build phase by phase, test frequently

**May Allah make this project a source of benefit and ease for those seeking to read His book. Ameen.**

---

*Document Version: 1.0*
*Last Updated: February 6, 2026*
