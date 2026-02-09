import React from 'react';
import Svg, { Path, Circle, Defs, LinearGradient, Stop } from 'react-native-svg';

export default function Logo({ size = 100, color = '#4A7C59' }) {
    return (
        <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
            <Defs>
                <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                    <Stop offset="0" stopColor={color} stopOpacity="1" />
                    <Stop offset="1" stopColor="#064E3B" stopOpacity="1" />
                </LinearGradient>
                <LinearGradient id="bookGrad" x1="0" y1="0" x2="0" y2="1">
                    <Stop offset="0" stopColor="#FFFFFF" stopOpacity="1" />
                    <Stop offset="1" stopColor="#F0FDF4" stopOpacity="1" />
                </LinearGradient>
            </Defs>

            {/* Background Circle with Soft Shadow */}
            <Circle cx="50" cy="50" r="48" fill="url(#grad)" />

            {/* Glossy Overlay */}
            <Circle cx="50" cy="50" r="48" fill="white" fillOpacity="0.05" />

            {/* Refined Quran / Book Shape */}
            <Path
                d="M30 38C30 38 35 34 50 34C65 34 70 38 70 38V68C70 68 65 64 50 64C35 64 30 68 30 68V38Z"
                fill="url(#bookGrad)"
            />

            {/* Spine / Center Line */}
            <Path
                d="M50 34V64"
                stroke={color}
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.3"
            />

            {/* Elegant Accent (Crescent concept simplified) */}
            <Path
                d="M40 75C45 72 55 72 60 75"
                stroke="#FDE68A"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.8"
            />
        </Svg>
    );
}
