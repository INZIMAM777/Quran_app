import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Audio } from 'expo-av';
import { getAudioUrl } from '../services/api';
import { useSettings } from './SettingsContext';

const AudioContext = createContext();

export const useAudio = () => {
    const context = useContext(AudioContext);
    if (!context) {
        throw new Error('useAudio must be used within AudioProvider');
    }
    return context;
};

export const AudioProvider = ({ children }) => {
    const { settings } = useSettings();
    const [sound, setSound] = useState(null);
    const [nextSound, setNextSound] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentAyah, setCurrentAyah] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    // Playlist state
    const [playlist, setPlaylist] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(-1);

    // Refs to avoid stale closures in audio callbacks
    const playlistRef = useRef([]);
    const currentIndexRef = useRef(-1);
    const nextSoundRef = useRef(null);

    useEffect(() => {
        playlistRef.current = playlist;
        currentIndexRef.current = currentIndex;
    }, [playlist, currentIndex]);

    useEffect(() => {
        nextSoundRef.current = nextSound;
    }, [nextSound]);

    // One-time audio config
    useEffect(() => {
        Audio.setAudioModeAsync({
            staysActiveInBackground: true,
            playsInSilentModeIOS: true,
            shouldDuckAndroid: true,
            playThroughEarpieceAndroid: false,
        });

        return () => {
            if (sound) sound.unloadAsync();
            if (nextSound) nextSound.unloadAsync();
        };
    }, []);

    const preloadNext = async (list, idx) => {
        if (list.length > 0 && idx < list.length - 1) {
            const nextAyah = list[idx + 1];
            const url = getAudioUrl(nextAyah.number, settings.reciter);
            try {
                // Clear existing preload if any
                if (nextSoundRef.current) {
                    await nextSoundRef.current.unloadAsync();
                }

                const { sound: preloaded } = await Audio.Sound.createAsync(
                    { uri: url },
                    { shouldPlay: false },
                    onPlaybackStatusUpdate
                );
                setNextSound(preloaded);
            } catch (e) {
                console.log('Preload error:', e);
            }
        }
    };

    const playSound = async (ayah, isAuto = false) => {
        try {
            if (!isAuto) setIsLoading(true);
            setCurrentAyah(ayah);

            // If we have a preloaded sound, use it immediately
            if (isAuto && nextSoundRef.current) {
                const preloaded = nextSoundRef.current;
                if (sound) await sound.unloadAsync();

                setSound(preloaded);
                setNextSound(null);
                await preloaded.playAsync();
                setIsPlaying(true);
            } else {
                // Manual play or no preload available
                if (sound) await sound.unloadAsync();
                if (nextSound) await nextSound.unloadAsync();
                setNextSound(null);

                const url = getAudioUrl(ayah.number, settings.reciter);
                const { sound: newSound } = await Audio.Sound.createAsync(
                    { uri: url },
                    { shouldPlay: true },
                    onPlaybackStatusUpdate
                );
                setSound(newSound);
                setIsPlaying(true);
            }

            // Immediately trigger preload for the NEXT one
            const updatedList = playlistRef.current;
            const updatedIdx = currentIndexRef.current;
            preloadNext(updatedList, updatedIdx);

        } catch (error) {
            console.error('Playback error:', error);
            setIsPlaying(false);
        } finally {
            setIsLoading(false);
        }
    };

    const playAyah = async (ayah) => {
        if (currentAyah?.number === ayah.number && sound) {
            const status = await sound.getStatusAsync();
            if (status.isPlaying) {
                await sound.pauseAsync();
                setIsPlaying(false);
            } else {
                await sound.playAsync();
                setIsPlaying(true);
            }
            return;
        }

        setPlaylist([]);
        setCurrentIndex(-1);
        await playSound(ayah);
    };

    const playSurah = async (ayahs, startIndex = 0) => {
        if (!ayahs || ayahs.length === 0) return;
        setPlaylist(ayahs);
        setCurrentIndex(startIndex);
        await playSound(ayahs[startIndex]);
    };

    const stopAudio = async () => {
        if (sound) await sound.stopAsync();
        if (nextSound) await nextSound.unloadAsync();
        setNextSound(null);
        setIsPlaying(false);
        setPlaylist([]);
        setCurrentIndex(-1);
    };

    const onPlaybackStatusUpdate = (status) => {
        if (status.didJustFinish) {
            const list = playlistRef.current;
            const idx = currentIndexRef.current;

            if (list.length > 0 && idx < list.length - 1) {
                const nextIdx = idx + 1;
                setCurrentIndex(nextIdx);
                // Trigger auto-play using preloaded sound
                playSound(list[nextIdx], true);
            } else {
                setIsPlaying(false);
            }
        }
    };

    const value = {
        playAyah,
        playSurah,
        stopAudio,
        isPlaying,
        currentAyah,
        isLoading,
        playlist,
        currentIndex,
    };

    return (
        <AudioContext.Provider value={value}>
            {children}
        </AudioContext.Provider>
    );
};

export default AudioContext;
