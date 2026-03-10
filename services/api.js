import quranData from '../assets/data/quran-uthmani.json';
import enData from '../assets/data/en.sahih.json';

// Constants
const BASE_AUDIO_URL = 'https://cdn.alquran.cloud/media/audio/ayah';

/**
 * Fetch all Surahs metadata
 */
export const getAllSurahs = async () => {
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
 * Get all available sections based on type
 */
export const getSections = async (type) => {
    return new Promise((resolve) => {
        switch (type) {
            case 'surah':
                resolve(quranData.data.surahs.map(s => ({
                    id: s.number,
                    title: s.englishName,
                    subtitle: s.name,
                    meta: `${s.ayahs.length} Ayahs`
                })));
                break;
            case 'juz':
                const juzs = Array.from({ length: 30 }, (_, i) => ({
                    id: i + 1,
                    title: `Juz ${i + 1}`,
                    subtitle: `الجزء ${i + 1}`,
                    meta: ''
                }));
                resolve(juzs);
                break;
            case 'page':
                const pages = Array.from({ length: 604 }, (_, i) => ({
                    id: i + 1,
                    title: `Page ${i + 1}`,
                    subtitle: `صـ ${i + 1}`,
                    meta: ''
                }));
                resolve(pages);
                break;
            case 'ruku':
                const rukus = Array.from({ length: 556 }, (_, i) => ({
                    id: i + 1,
                    title: `Ruku ${i + 1}`,
                    subtitle: `ركوع ${i + 1}`,
                    meta: ''
                }));
                resolve(rukus);
                break;
            case 'hizb':
                const hizbs = Array.from({ length: 60 }, (_, i) => ({
                    id: i + 1,
                    title: `Hizb ${i + 1}`,
                    subtitle: `حزب ${i + 1}`,
                    meta: ''
                }));
                resolve(hizbs);
                break;
            default:
                resolve([]);
        }
    });
};

/**
 * Process ayah text (clean Bismillah etc)
 */
const processAyah = (ayah, sNum, translation) => {
    let cleanText = ayah.text;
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
        number: ayah.number,
        numberInSurah: ayah.numberInSurah,
        text: cleanText,
        translation: translation || '',
        audio: getAudioUrl(ayah.number),
        juz: ayah.juz,
        page: ayah.page,
        surahNumber: sNum,
        ruku: ayah.ruku,
        hizbQuarter: ayah.hizbQuarter,
    };
};

/**
 * Fetch data for a specific section
 */
export const getSectionData = async (type, id) => {
    return new Promise((resolve, reject) => {
        try {
            const idNum = Number(id);
            if (isNaN(idNum)) {
                return reject(new Error(`Invalid ${type} ID: ${id}`));
            }

            let ayahs = [];
            let title = '';

            // This is slightly inefficient but works for demonstration/local data
            // In a real app, we'd have indexed maps or a proper DB
            quranData.data.surahs.forEach((surah) => {
                const transSurah = enData.data.surahs.find(s => s.number === surah.number);

                surah.ayahs.forEach((ayah, index) => {
                    let match = false;
                    switch (type) {
                        case 'surah': match = surah.number === idNum; break;
                        case 'juz': match = ayah.juz === idNum; break;
                        case 'page': match = ayah.page === idNum; break;
                        case 'ruku': match = ayah.ruku === idNum; break;
                        case 'hizb': match = Math.ceil(ayah.hizbQuarter / 4) === idNum; break;
                    }

                    if (match) {
                        ayahs.push(processAyah(ayah, surah.number, transSurah?.ayahs[index]?.text));
                    }
                });
            });

            if (ayahs.length === 0) throw new Error(`${type} ${id} not found`);

            // Find name for title display
            if (type === 'surah') {
                const s = quranData.data.surahs.find(s => s.number === idNum);
                title = s.englishName;
            } else {
                title = `${type.charAt(0).toUpperCase() + type.slice(1)} ${idNum}`;
            }

            resolve({
                type,
                id: idNum,
                title,
                ayahs,
                // Add first ayah's surah details for banner info
                firstSurah: quranData.data.surahs.find(s => s.number === ayahs[0]?.surahNumber)
            });
        } catch (error) {
            reject(error);
        }
    });
};

/**
 * Backward compatibility and Surah Detail Screen support
 */
export const getSurahWithTranslation = async (surahNumber) => {
    return new Promise((resolve, reject) => {
        try {
            const sNum = Number(surahNumber);
            if (isNaN(sNum)) return reject(new Error('Invalid Surah number'));

            const arabicSurah = quranData.data.surahs.find(s => s.number === sNum);
            const translationSurah = enData.data.surahs.find(s => s.number === sNum);

            if (!arabicSurah) throw new Error(`Surah ${surahNumber} not found`);

            const combinedAyahs = arabicSurah.ayahs.map((ayah, index) =>
                processAyah(ayah, sNum, translationSurah?.ayahs[index]?.text)
            );

            resolve({
                number: arabicSurah.number,
                name: arabicSurah.name,
                englishName: arabicSurah.englishName,
                englishNameTranslation: arabicSurah.englishNameTranslation,
                revelationType: arabicSurah.revelationType,
                numberOfAyahs: arabicSurah.ayahs.length,
                ayahs: combinedAyahs,
            });
        } catch (error) {
            reject(error);
        }
    });
};

/**
 * Get audio URL for an ayah
 */
export const getAudioUrl = (ayahNumber, reciter = 'ar.alafasy') => {
    return `${BASE_AUDIO_URL}/${reciter}/${ayahNumber}`;
};

/**
 * Constants
 */
export const RECITERS = [
    { id: 'ar.alafasy', name: 'Mishary Rashid Alafasy', language: 'Arabic' },
    { id: 'ar.abdulbasitmurattal', name: 'Abdul Basit (Murattal)', language: 'Arabic' },
    { id: 'ar.abdurrahmaansudais', name: 'Abdurrahman As-Sudais', language: 'Arabic' },
    { id: 'ar.minshawi', name: 'Mohamed Siddiq Al-Minshawi', language: 'Arabic' },
    { id: 'ar.shaatree', name: 'Abu Bakr Ash-Shaatree', language: 'Arabic' },
];

export const TRANSLATIONS = [
    { id: 'en.sahih', name: 'Sahih International', language: 'English' },
    { id: 'en.yusufali', name: 'Yusuf Ali', language: 'English' },
];

export default {
    getAllSurahs,
    getSections,
    getSectionData,
    getAudioUrl,
    RECITERS,
    TRANSLATIONS,
};

