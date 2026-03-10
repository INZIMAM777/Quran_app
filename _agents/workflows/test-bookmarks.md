---
description: Test Mushaf Bookmarking and Navigation
---

This workflow helps verify the fix for bookmark metadata and navigation from the Mushaf view.

1. **Setup & Clean**
   - Ensure the app is running: `npx expo start`
   - Open the app on a device/emulator.

2. **Test: Add Bookmark from Mushaf**
   - Navigate to the **Mushaf** tab.
   - Select any division (e.g., **Juz 1**).
   - Long-press on an Ayah.
   - Click **Add Bookmark** when the alert appears.
   - Observe that the Ayah now has a **Gold tint background** and the number is gold and bold.

3. **Test: Verify Bookmark Info**
   - Navigate to the **Bookmarks** tab.
   - Verify the new bookmark card displays:
     - The **Surah Name** (e.g., Al-Fatiha).
     - The **Arabic preview** of the verse.
     - The **Translation** text underneath.
     - A gold bookmark icon badge.

4. **Test: Navigation (Deep Linking)**
   - Click on the bookmark card.
   - The app should automatically return to the **Mushaf** tab.
   - It should jump to the correct **Surah** and highlight the bookmarked verse.

5. **Test: Origin persistence**
   - Go to the **Home** (Surah List) screen.
   - Open a Surah (e.g., Baqarah).
   - Bookmark an Ayah from this list view.
   - Return to **Bookmarks** tab.
   - Click the Baqarah bookmark -> it should take you to the **Reading Screen** (List view).
   - Click the Al-Fatiha bookmark (from step 2) -> it should take you to the **Mushaf Screen** (Paragraph view).
