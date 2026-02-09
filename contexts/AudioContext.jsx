import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Audio } from 'expo-av';
import { getAudioUrl } from '../services/api';

const AudioContext = createContext();

export const useAudio = () => {
    const context = useContext(AudioContext);
    if (!context) {
        throw new Error('useAudio must be used within AudioProvider');
    }
    return context;
};

export const AudioProvider = ({ children }) => {
    const [sound, setSound] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentAyah, setCurrentAyah] = useState(null); // { number: 1, surah: 1, ... }
    const [isLoading, setIsLoading] = useState(false);

    // Cleanup sound on unmount
    useEffect(() => {
        return () => {
            if (sound) {
                sound.unloadAsync();
            }
        };
    }, [sound]);

    const playAyah = async (ayah) => {
        try {
            // If playing the same ayah, toggle play/pause
            if (currentAyah?.number === ayah.number && sound) {
                if (isPlaying) {
                    await sound.pauseAsync();
                    setIsPlaying(false);
                } else {
                    await sound.playAsync();
                    setIsPlaying(true);
                }
                return;
            }

            // Stop previous sound
            if (sound) {
                await sound.unloadAsync();
                setSound(null);
            }

            setIsLoading(true);
            setCurrentAyah(ayah);

            // Configure audio session
            await Audio.setAudioModeAsync({
                playsInSilentModeIOS: true,
                staysActiveInBackground: true,
                shouldDuckAndroid: true,
            });

            // Load and play new sound
            const url = getAudioUrl(ayah.number); // Uses default reciter for now
            const { sound: newSound } = await Audio.Sound.createAsync(
                { uri: url },
                { shouldPlay: true },
                onPlaybackStatusUpdate
            );

            setSound(newSound);
            setIsPlaying(true);
        } catch (error) {
            console.error('Error playing audio:', error);
            // Reset state on error
            setIsPlaying(false);
            setCurrentAyah(null);
        } finally {
            setIsLoading(false);
        }
    };

    const stopAudio = async () => {
        if (sound) {
            await sound.stopAsync();
            setIsPlaying(false);
        }
    };

    const onPlaybackStatusUpdate = (status) => {
        if (status.didJustFinish) {
            setIsPlaying(false);
            // Here we could handle auto-play next logic in the future
        }
    };

    const value = {
        playAyah,
        stopAudio,
        isPlaying,
        currentAyah,
        isLoading,
    };

    return (
        <AudioContext.Provider value={value}>
            {children}
        </AudioContext.Provider>
    );
};

export default AudioContext;
