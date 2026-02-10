/**
 * AlQuran Cloud API Service
 * Documentation: https://alquran.cloud/api
 */

const BASE_URL = 'https://api.alquran.cloud/v1';

/**
 * Fetch all Surahs metadata (names, ayah count, revelation type)
 */
export const getAllSurahs = async () => {
    try {
        const response = await fetch(`${BASE_URL}/surah`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data.data; // Returns array of 114 Surahs
    } catch (error) {
        console.error('Error fetching Surahs:', error);
        throw error;
    }
};

/**
 * Fetch a specific Surah by number (1-114)
 * @param {number} surahNumber - Surah number (1-114)
 * @param {string} edition - Edition identifier (default: 'quran-uthmani')
 */
export const getSurah = async (surahNumber, edition = 'quran-uthmani') => {
    try {
        const response = await fetch(`${BASE_URL}/surah/${surahNumber}/${edition}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error(`Error fetching Surah ${surahNumber}:`, error);
        throw error;
    }
};

/**
 * Fetch a Surah with translation
 * @param {number} surahNumber - Surah number (1-114)
 * @param {string} translationEdition - Translation edition (default: 'en.sahih')
 */
export const getSurahWithTranslation = async (
    surahNumber,
    translationEdition = 'en.sahih'
) => {
    try {
        // Fetch both Arabic and translation in one call
        const editions = `quran-uthmani,${translationEdition}`;
        const response = await fetch(
            `${BASE_URL}/surah/${surahNumber}/editions/${editions}`
        );

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // data.data is an array with 2 elements: [arabicSurah, translationSurah]
        const [arabicSurah, translationSurah] = data.data;

        // Combine them into a single structure
        const combinedAyahs = arabicSurah.ayahs.map((ayah, index) => {
            let cleanText = ayah.text;

            // Remove Bismillah from the first Ayah of every Surah except Al-Fatiha (1) and At-Tawbah (9)
            const sNum = Number(surahNumber);
            if (ayah.numberInSurah === 1 && sNum !== 1 && sNum !== 9) {
                const bismillahPrefix = "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ";
                if (cleanText.startsWith(bismillahPrefix)) {
                    cleanText = cleanText.substring(bismillahPrefix.length);
                } else if (cleanText.startsWith("بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ")) {
                    // Fallback for non-uthmani style if ever used
                    cleanText = cleanText.substring("بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ".length);
                }
            }

            return {
                number: ayah.number,
                numberInSurah: ayah.numberInSurah,
                text: cleanText,
                translation: translationSurah.ayahs[index]?.text || '',
                audio: getAudioUrl(ayah.number),
            };
        });

        return {
            number: arabicSurah.number,
            name: arabicSurah.name,
            englishName: arabicSurah.englishName,
            englishNameTranslation: arabicSurah.englishNameTranslation,
            revelationType: arabicSurah.revelationType,
            numberOfAyahs: arabicSurah.numberOfAyahs,
            ayahs: combinedAyahs,
        };
    } catch (error) {
        console.error(`Error fetching Surah ${surahNumber} with translation:`, error);
        throw error;
    }
};

/**
 * Get audio URL for an ayah
 * @param {number} ayahNumber - Global ayah number (1-6236)
 * @param {string} reciter - Reciter identifier
 */
export const getAudioUrl = (ayahNumber, reciter = 'ar.alafasy') => {
    return `https://cdn.alquran.cloud/media/audio/ayah/${reciter}/${ayahNumber}`;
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
