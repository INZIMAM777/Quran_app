import React from 'react';
import Svg, { Path, Circle, Defs, LinearGradient, Stop } from 'react-native-svg';

export default function Logo({ size = 100, color = '#4A7C59' }) {
    return (
        <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
            <Defs>
                <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                    <Stop offset="0" stopColor={color} stopOpacity="1" />
                    <Stop offset="1" stopColor="#3E634A" stopOpacity="1" />
                </LinearGradient>
            </Defs>

            {/* Background Circle */}
            <Circle cx="50" cy="50" r="48" fill="url(#grad)" />

            {/* Minimalist Quran / Book Shape */}
            <Path
                d="M30 35C30 35 35 32 50 32C65 32 70 35 70 35V65C70 65 65 62 50 62C35 62 30 65 30 65V35Z"
                fill="white"
            />
            <Path
                d="M50 32V62"
                stroke={color}
                strokeWidth="1.5"
                strokeLinecap="round"
            />

            {/* Flowing line (QuranFlow concept) */}
            <Path
                d="M25 75C35 70 45 78 55 72C65 66 75 74 75 74"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.6"
            />
        </Svg>
    );
}
