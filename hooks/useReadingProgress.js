import { useRef, useCallback, useEffect } from 'react';
import { useLastRead } from '../contexts/LastReadContext';

/**
 * Custom hook to handle reading progress, automatic saving, 
 * and scrolling to the last read ayah.
 */
export const useReadingProgress = (surah) => {
    const { saveLastRead, lastRead } = useLastRead();
    const flatListRef = useRef(null);
    const lastSavedAyah = useRef(0);
    const saveTimer = useRef(null);

    // Refs for stable callback access to prevent onViewableItemsChanged from changing
    // This is crucial for FlatList which forbids changing this prop on the fly
    const surahRef = useRef(surah);
    const saveLastReadRef = useRef(saveLastRead);

    useEffect(() => {
        surahRef.current = surah;
    }, [surah]);

    useEffect(() => {
        saveLastReadRef.current = saveLastRead;
    }, [saveLastRead]);

    // Function to scroll to specific ayah index
    const scrollToAyah = useCallback((index, animated = true) => {
        if (flatListRef.current && index >= 0) {
            flatListRef.current.scrollToIndex({
                index,
                animated,
                viewPosition: 0,
            });
        }
    }, []);

    // Effect to scroll to initial ayah ONLY when surah first loads
    useEffect(() => {
        if (surah && lastRead && lastRead.surahNumber === surah.number && lastRead.ayahNumber > 1) {
            // Small delay to ensure FlatList has rendered the items
            const timer = setTimeout(() => {
                scrollToAyah(lastRead.ayahNumber - 1, true);
            }, 600);
            return () => clearTimeout(timer);
        }
    }, [surah?.number]); // Only trigger on surah change

    // Stable listener for scrolling to update current ayah progress
    // Dependencies removed to prevent recreation (FlatList requires this to be stable)
    const onViewableItemsChanged = useCallback(({ viewableItems }) => {
        const currentSurah = surahRef.current;

        if (viewableItems.length > 0 && currentSurah) {
            const firstVisibleItem = viewableItems[0].item;
            const currentAyahNum = firstVisibleItem.numberInSurah;

            if (currentAyahNum !== lastSavedAyah.current) {
                lastSavedAyah.current = currentAyahNum;

                // Debounced save logic
                if (saveTimer.current) clearTimeout(saveTimer.current);

                saveTimer.current = setTimeout(() => {
                    if (saveLastReadRef.current) {
                        saveLastReadRef.current(
                            currentSurah.number,
                            currentSurah.englishName,
                            currentAyahNum
                        );
                    }
                }, 1000); // Wait 1 second of stillness before saving
            }
        }
    }, []);

    const viewabilityConfig = useRef({
        itemVisiblePercentThreshold: 50,
    }).current;

    return {
        flatListRef,
        onViewableItemsChanged,
        viewabilityConfig,
        scrollToAyah
    };
};
