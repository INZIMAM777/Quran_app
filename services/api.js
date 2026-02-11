import quranData from '../assets/data/quran-uthmani.json';
import enData from '../assets/data/en.sahih.json';

// Constants
const BASE_AUDIO_URL = 'https://cdn.alquran.cloud/media/audio/ayah';

/**
 * Fetch all Surahs metadata
 * Now returns data from local JSON asset for offline capability
 */
export const getAllSurahs = async () => {
    // Return a simplified list for the picker/list view
    // Simulate async to match previous API contract
    return new Promise((resolve) => {
        const list = quranData.data.surahs.map(s => ({
            number: s.number,
            name: s.name,
            englishName: s.englishName,
            englishNameTranslation: s.englishNameTranslation,
            revelationType: s.revelationType,
            numberOfAyahs: s.ayahs.length
        }));
        resolve(list);
    });
};

/**
 * Fetch a specific Surah by number
 */
export const getSurah = async (surahNumber) => {
    return new Promise((resolve, reject) => {
        const surah = quranData.data.surahs.find(s => s.number === Number(surahNumber));
        if (surah) {
            resolve(surah);
        } else {
            reject(new Error(`Surah ${surahNumber} not found`));
        }
    });
};

/**
 * Fetch a Surah with translation
 * Combines local Arabic and English JSON data
 */
export const getSurahWithTranslation = async (surahNumber) => {
    return new Promise((resolve, reject) => {
        try {
            const sNum = Number(surahNumber);
            const arabicSurah = quranData.data.surahs.find(s => s.number === sNum);
            const translationSurah = enData.data.surahs.find(s => s.number === sNum);

            if (!arabicSurah) {
                throw new Error(`Surah ${surahNumber} not found data`);
            }

            // Combine them into a single structure
            const combinedAyahs = arabicSurah.ayahs.map((ayah, index) => {
                let cleanText = ayah.text;

                // Remove Bismillah from the first Ayah of every Surah except Al-Fatiha (1) and At-Tawbah (9)
                // The dataset includes Bismillah in the first ayah text for most surahs
                if (ayah.numberInSurah === 1 && sNum !== 1 && sNum !== 9) {
                    const bismillahPrefix = "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ";
                    const bismillahSimple = "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ";

                    if (cleanText.startsWith(bismillahPrefix)) {
                        cleanText = cleanText.substring(bismillahPrefix.length);
                    } else if (cleanText.startsWith(bismillahSimple)) {
                        cleanText = cleanText.substring(bismillahSimple.length);
                    }
                }

                return {
                    number: ayah.number, // Global number
                    numberInSurah: ayah.numberInSurah,
                    text: cleanText,
                    // Fallback to empty string if translation missing (shouldn't happen with valid data)
                    translation: translationSurah?.ayahs[index]?.text || '',
                    audio: getAudioUrl(ayah.number),
                    juz: ayah.juz,
                    page: ayah.page,
                };
            });

            const result = {
                number: arabicSurah.number,
                name: arabicSurah.name,
                englishName: arabicSurah.englishName,
                englishNameTranslation: arabicSurah.englishNameTranslation,
                revelationType: arabicSurah.revelationType,
                numberOfAyahs: arabicSurah.ayahs.length,
                ayahs: combinedAyahs,
            };

            resolve(result);
        } catch (error) {
            console.error(`Error loading Surah ${surahNumber}:`, error);
            reject(error);
        }
    });
};

/**
 * Get audio URL for an ayah
 * @param {number} ayahNumber - Global ayah number (1-6236)
 * @param {string} reciter - Reciter identifier
 */
export const getAudioUrl = (ayahNumber, reciter = 'ar.alafasy') => {
    return `${BASE_AUDIO_URL}/${reciter}/${ayahNumber}`;
};

/**
 * Available reciters
 */
export const RECITERS = [
    { id: 'ar.alafasy', name: 'Mishary Rashid Alafasy', language: 'Arabic' },
    { id: 'ar.abdulbasitmurattal', name: 'Abdul Basit (Murattal)', language: 'Arabic' },
    { id: 'ar.abdurrahmaansudais', name: 'Abdurrahman As-Sudais', language: 'Arabic' },
    { id: 'ar.minshawi', name: 'Mohamed Siddiq Al-Minshawi', language: 'Arabic' },
    { id: 'ar.shaatree', name: 'Abu Bakr Ash-Shaatree', language: 'Arabic' },
];

/**
 * Available translations
 */
export const TRANSLATIONS = [
    { id: 'en.sahih', name: 'Sahih International', language: 'English' },
    { id: 'en.yusufali', name: 'Yusuf Ali', language: 'English' },
    { id: 'en.pickthall', name: 'Pickthall', language: 'English' },
    { id: 'en.arberry', name: 'Arberry', language: 'English' },
    { id: 'ur.jalandhry', name: 'Jalandhry', language: 'Urdu' },
    { id: 'ur.maududi', name: 'Maududi', language: 'Urdu' },
];

export default {
    getAllSurahs,
    getSurah,
    getSurahWithTranslation,
    getAudioUrl,
    RECITERS,
    TRANSLATIONS,
};
