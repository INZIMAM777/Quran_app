import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { useAudioPlayer, useAudioPlayerStatus, createAudioPlayer, setAudioModeAsync } from 'expo-audio';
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
    // Initialize with a dummy player
    const [player, setPlayer] = useState(() => createAudioPlayer(null));
    const [nextPlayer, setNextPlayer] = useState(null);
    const [currentAyah, setCurrentAyah] = useState(null);

    // Playlist state
    const [playlist, setPlaylist] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(-1);

    // Refs to avoid stale closures
    const playlistRef = useRef([]);
    const currentIndexRef = useRef(-1);
    const nextPlayerRef = useRef(null);
    const isAutoPlayingRef = useRef(false);

    // Use hook to track player status
    const status = useAudioPlayerStatus(player);

    useEffect(() => {
        playlistRef.current = playlist;
        currentIndexRef.current = currentIndex;
    }, [playlist, currentIndex]);

    useEffect(() => {
        nextPlayerRef.current = nextPlayer;
    }, [nextPlayer]);

    // Handle playback finish for auto-play
    useEffect(() => {
        if (status.didJustFinish && !isAutoPlayingRef.current) {
            isAutoPlayingRef.current = true;
            const list = playlistRef.current;
            const idx = currentIndexRef.current;

            if (list.length > 0 && idx < list.length - 1) {
                const nextIdx = idx + 1;
                setCurrentIndex(nextIdx);
                const nextAyah = list[nextIdx];
                playAyahFromList(nextAyah, true);
            } else {
                isAutoPlayingRef.current = false;
            }
        }
    }, [status.didJustFinish]);

    useEffect(() => {
        isAutoPlayingRef.current = false;
    }, [currentAyah]);

    // One-time audio config
    useEffect(() => {
        setAudioModeAsync({
            playsInSilentModeIOS: true,
            interruptionMode: 'doNotMix',
            staysActiveInBackground: true,
            shouldRouteThroughEarpieceAndroid: false,
        }).catch(err => console.log('Audio mode config error:', err));

        return () => {
            if (player) player.remove();
            if (nextPlayer) nextPlayer.remove();
        };
    }, []);

    const preloadNext = (list, idx) => {
        if (list.length > 0 && idx < list.length - 1) {
            const nextAyah = list[idx + 1];
            const url = getAudioUrl(nextAyah.number, settings.reciter);

            if (nextPlayerRef.current) {
                nextPlayerRef.current.remove();
            }

            const preloaded = createAudioPlayer(url);
            setNextPlayer(preloaded);
        }
    };

    const playAyahFromList = async (ayah, isAuto = false) => {
        try {
            setCurrentAyah(ayah);

            if (isAuto && nextPlayerRef.current) {
                const preloaded = nextPlayerRef.current;

                if (player) player.remove();

                setPlayer(preloaded);
                setNextPlayer(null);
                preloaded.play();
            } else {
                const url = getAudioUrl(ayah.number, settings.reciter);
                let activePlayer = player;

                if (player && status.isLoaded) {
                    player.replace(url);
                } else {
                    if (player) player.remove();
                    activePlayer = createAudioPlayer(url);
                    setPlayer(activePlayer);
                }

                activePlayer.play();

                if (nextPlayer) {
                    nextPlayer.remove();
                    setNextPlayer(null);
                }
            }

            setTimeout(() => {
                preloadNext(playlistRef.current, currentIndexRef.current);
            }, 800);

        } catch (error) {
            console.error('Playback error:', error);
            isAutoPlayingRef.current = false;
        }
    };

    const playAyah = async (ayah) => {
        if (currentAyah?.number === ayah.number && player) {
            if (status.playing) {
                player.pause();
            } else {
                player.play();
            }
            return;
        }

        setPlaylist([]);
        setCurrentIndex(-1);
        setCurrentAyah(ayah);

        const url = getAudioUrl(ayah.number, settings.reciter);
        let activePlayer = player;

        if (player && status.isLoaded) {
            player.replace(url);
        } else {
            if (player) player.remove();
            activePlayer = createAudioPlayer(url);
            setPlayer(activePlayer);
        }
        activePlayer.play();
    };

    const playSurah = async (ayahs, startIndex = 0) => {
        if (!ayahs || ayahs.length === 0) return;
        setPlaylist(ayahs);
        setCurrentIndex(startIndex);

        const ayah = ayahs[startIndex];
        setCurrentAyah(ayah);

        const url = getAudioUrl(ayah.number, settings.reciter);
        let activePlayer = player;

        if (player && status.isLoaded) {
            player.replace(url);
        } else {
            if (player) player.remove();
            activePlayer = createAudioPlayer(url);
            setPlayer(activePlayer);
        }
        activePlayer.play();

        setTimeout(() => {
            preloadNext(ayahs, startIndex);
        }, 1000);
    };

    const stopAudio = async () => {
        try {
            if (player) {
                player.pause();
                await player.seekTo(0);
            }
            if (nextPlayer) {
                nextPlayer.remove();
                setNextPlayer(null);
            }
        } catch (e) {
            console.log('Stop error:', e);
        } finally {
            setPlaylist([]);
            setCurrentIndex(-1);
            setCurrentAyah(null);
        }
    };

    const value = {
        playAyah,
        playSurah,
        stopAudio,
        isPlaying: status.playing,
        currentAyah,
        isLoading: status.isBuffering || !status.isLoaded,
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
