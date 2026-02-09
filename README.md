# QuranFlow - Quran Mobile Application 🕌

A beautiful, halal, and distraction-free Quran reading app built with React Native and Expo.

## ✨ Features Implemented (Phase 1)

✅ **Core Setup**
- Expo Router navigation
- Bottom tab navigation (Read, Bookmarks, Settings)
- Theme system (Light, Dark, Auto modes)
- AsyncStorage for persistence

✅ **Surah List Screen**
- Beautiful card-based UI
- Displays all 114 Surahs
- Shows Arabic name, English name, revelation type, and ayah count
- Real-time API integration with AlQuran Cloud

✅ **Settings Screen**
- Theme toggle (Light/Dark/Auto)
- Reading preferences placeholders
- Audio settings placeholders
- About section

✅ **Design System**
- Calming color palette (soft greens #4A7C59 and gold #C9A961)
- Typography optimized for Arabic text
- Consistent spacing and layout
- Themed components

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- Expo Go app on your phone
  - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
  - [Android Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

### Installation

1. The project is already set up! Dependencies are installed.

2. Start the development server:
```bash
npx expo start
```

3. Scan the QR code with:
   - **iOS**: Camera app
   - **Android**: Expo Go app

## 📱 App Structure

```
app/
├── (tabs)/
│   ├── index.jsx          # Surah List (Read Tab)
│   ├── bookmarks.jsx      # Bookmarks Tab
│   ├── settings.jsx       # Settings Tab
│   └── _layout.jsx        # Tab Navigator
└── _layout.jsx            # Root Layout

components/              # Reusable components (to be built)
contexts/
├── ThemeContext.jsx     # Theme management
services/
├── api.js              # AlQuran Cloud API integration
constants/
├── Colors.js           # Color palette
├── Fonts.js            # Typography
└── Layout.js           # Spacing & dimensions
```

## 🎨 Design Philosophy

- **Halal First**: No ads, no tracking, no distractions
- **Spiritual Focus**: Calming colors, generous whitespace
- **Accessibility**: Large readable text, high contrast
- **Simplicity**: Easy navigation for all ages

## 🔮 Next Steps (Phase 2-3)

### Immediate Priority:
1. **Surah Reading Screen**
   - Ayah-by-ayah display
   - Translation toggle
   - Swipe navigation
   - Beautiful Bismillah header

2. **Audio Playback**
   - Play/pause per ayah
   - Reciter selection
   - Audio controls

3. **Bookmarks**
   - Save/delete bookmarks
   - Last read position
   - Quick navigation

### Future Enhancements:
- Offline reading support
- Multiple translations
- Tajweed color-coding
- Reading statistics
- Search functionality
- Juz navigation

## 🌐 API

Using [AlQuran Cloud API](https://alquran.cloud/api) - free and reliable.

**Endpoints in use:**
- GET `/surah` - All Surahs metadata
- GET `/surah/{number}/editions/{editions}` - Surah with translation

## 📄 License

This is a community project for the benefit of Muslims worldwide. Free to use and distribute.

## 🤲 Dua

May Allah accept this work and make it a source of benefit for the Ummah. Ameen.

---

**Built with ❤️ for the Ummah • 100% Halal**
