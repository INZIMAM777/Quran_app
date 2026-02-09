# 🚀 QuranFlow - Quick Start Commands

## Development Server

The server is already running! You should see a QR code in your terminal.

If you need to restart it:
```bash
npx expo start
```

### Testing on Different Platforms

**Android Emulator:**
```bash
npx expo start --android
```

**iOS Simulator (Mac only):**
```bash
npx expo start --ios
```

**Web Browser:**
```bash
npx expo start --web
```

**Clear Cache (if needed):**
```bash
npx expo start --clear
```

## Testing the App

### On Your Phone:

1. **Install Expo Go:**
   - iOS: https://apps.apple.com/app/expo-go/id982107779
   - Android: https://play.google.com/store/apps/details?id=host.exp.exponent

2. **Scan QR Code:**
   - iOS: Open Camera app → Point at QR code
   - Android: Open Expo Go app → Scan QR code

3. **Features to Test:**
   - ✅ Scroll through all 114 Surahs (smooth!)
   - ✅ Go to Settings → Toggle theme (Light/Dark/Auto)
   - ✅ Check Bookmarks (empty state message)
   - ✅ Close app and reopen → Theme persists!

## Project Commands

**Install new package:**
```bash
npm install package-name --legacy-peer-deps
```

**Check for updates:**
```bash
npx expo-doctor
```

**Generate production build (later):**
```bash
eas build --platform android
eas build --platform ios
```

## Development Tips

### Hot Reload
- Shake device → Show Dev Menu → Enable Fast Refresh
- Edit any file → Saves automatically → App reloads!

### Debug Menu
- **Android**: Shake device or `adb shell input keyevent 82`
- **iOS**: Shake device or `⌘D` in simulator

### Common Issues

**Metro bundler not starting:**
```bash
# Kill existing process
taskkill /F /IM node.exe
# Restart
npx expo start --clear
```

**Module not found errors:**
```bash
rm -rf node_modules
npm install --legacy-peer-deps
npx expo start --clear
```

**TypeScript errors (we're using JavaScript):**
- Ignore them for now, or add TypeScript later

## Next Development Steps

### Phase 2: Surah Reading Screen

1. Create file: `app/surah/[id].jsx`
2. Make Surah cards clickable
3. Build Ayah display component
4. Add translation toggle

**Start with:**
```bash
# Create the file (already in right folder structure)
New-Item app/surah/[id].jsx -ItemType File
```

### Phase 3: Audio Integration

**Test audio URLs manually:**
```javascript
// In browser or app
const audioUrl = 'https://cdn.alquran.cloud/media/audio/ayah/ar.alafasy/1';
// Ayah 1 = Al-Fatiha, Ayah 1
```

## Useful Resources

**Expo Docs:**
- https://docs.expo.dev/

**AlQuran Cloud API:**
- https://alquran.cloud/api

**React Native Docs:**
- https://reactnative.dev/

**Expo Router:**
- https://docs.expo.dev/router/introduction/

## Environment Info

**Current Setup:**
- ✅ Expo SDK: 54
- ✅ React Native: 0.81.5
- ✅ Node Version: (check with `node -v`)
- ✅ Package Manager: npm

## Project Structure Quick Reference

```
app/
├── (tabs)/              # Bottom tab screens
│   ├── index.jsx       # ← Surah List (Read)
│   ├── bookmarks.jsx   # ← Bookmarks
│   ├── settings.jsx    # ← Settings
│   └── _layout.jsx     # Tab navigation config
├── surah/              # Reading screens (to build)
│   └── [id].jsx       # Dynamic route
└── _layout.jsx         # Root layout

contexts/
└── ThemeContext.jsx    # Theme state management

services/
└── api.js             # API calls to AlQuran Cloud

constants/
├── Colors.js          # Color palette
├── Fonts.js           # Typography
└── Layout.js          # Spacing
```

## Git Commands (Optional)

**Initialize repository:**
```bash
git init
git add .
git commit -m "Phase 1: Core setup, navigation, and Surah list"
```

**Push to GitHub:**
```bash
git remote add origin <your-repo-url>
git push -u origin main
```

---

**Happy Coding! May Allah bless this project. 🤲**
