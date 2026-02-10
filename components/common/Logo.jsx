import React from 'react';
import Svg, { Path, Circle, Defs, LinearGradient, Stop, Rect } from 'react-native-svg';

export default function Logo({ size = 100 }) {
    return (
        <Svg width={size} height={size} viewBox="0 0 1024 1024" fill="none">
            <Defs>
                <LinearGradient id="bgGrad" x1="0" y1="0" x2="1024" y2="1024">
                    <Stop offset="0" stopColor="#064E3B" stopOpacity="1" />
                    <Stop offset="1" stopColor="#065F46" stopOpacity="1" />
                </LinearGradient>
                <LinearGradient id="bookGrad" x1="512" y1="360" x2="512" y2="660">
                    <Stop offset="0" stopColor="#FFFFFF" stopOpacity="1" />
                    <Stop offset="1" stopColor="#F3F4F6" stopOpacity="1" />
                </LinearGradient>
            </Defs>

            {/* Background Rounded Rect */}
            <Rect width="1024" height="1024" rx="220" fill="url(#bgGrad)" />

            {/* Subtle Glow Ring */}
            <Circle cx="512" cy="512" r="400" stroke="white" strokeOpacity="0.05" strokeWidth="2" />

            {/* Quran / Book Shape */}
            <Path
                d="M300 400C300 400 350 360 512 360C674 360 724 400 724 400V700C724 700 674 660 512 660C350 660 300 700 300 700V400Z"
                fill="url(#bookGrad)"
            />

            {/* Middle Spine */}
            <Path
                d="M512 360V660"
                stroke="#064E3B"
                strokeWidth="4"
                strokeOpacity="0.2"
            />

            {/* Accent Flow Line (Gold) */}
            <Path
                d="M420 780C460 750 564 750 604 780"
                stroke="#FDE68A"
                strokeWidth="20"
                strokeLinecap="round"
                opacity="0.9"
            />
        </Svg>
    );
}
