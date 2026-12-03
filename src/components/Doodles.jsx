import { motion } from 'framer-motion';

// Common stroke animation variant for hand-drawn SVGs
export const drawVariant = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (custom = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { delay: custom * 0.15, duration: 0.85, ease: [0.65, 0, 0.35, 1] },
      opacity: { delay: custom * 0.15, duration: 0.2 },
    },
  }),
};

// Hand-drawn sketchy arrow pointing to right/bottom
export function DoodleArrow({ className = '', stroke = '#20201F', width = 48, height = 32 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 60 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 22 C 18 16, 34 26, 52 14"
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M42 9 C 48 11, 52 13, 54 15 C 50 20, 46 25, 43 30"
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Hand-drawn sketchy star
export function DoodleStar({ className = '', stroke = '#5967A8', size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 2 L 18.5 12 L 28 12.5 L 20 18.5 L 23 28 L 16 22 L 9 28 L 12 18.5 L 4 12.5 L 13.5 12 Z"
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Hand-drawn sparkle / cross
export function DoodleSparkle({ className = '', stroke = '#5967A8', size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2 C 12 8, 12 16, 12 22"
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M2 12 C 8 12, 16 12, 22 12"
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="1.5" fill={stroke} />
    </svg>
  );
}

// Hand-drawn curly underline with stroke-drawing animation
export function DoodleUnderline({
  className = '',
  stroke = '#5967A8',
  width = 160,
  delay = 0.45,
  duration = 0.85,
}) {
  return (
    <svg
      width={width}
      height="14"
      viewBox="0 0 160 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M3 9 C 24 2, 45 12, 68 5 C 92 -1, 115 11, 138 6 C 146 4, 154 5, 157 7"
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{
          pathLength: { delay, duration, ease: [0.65, 0, 0.35, 1] },
          opacity: { delay, duration: 0.15 },
        }}
      />
    </svg>
  );
}

// Hand-drawn curly brace { or }
export function DoodleCurlyBrace({ className = '', stroke = '#20201F', side = 'left', height = 48 }) {
  const d =
    side === 'left'
      ? 'M 18 3 C 8 4, 6 14, 7 20 C 8 23, 2 24, 2 25 C 2 26, 8 27, 7 30 C 6 36, 8 46, 18 47'
      : 'M 2 3 C 12 4, 14 14, 13 20 C 12 23, 18 24, 18 25 C 18 26, 12 27, 13 30 C 14 36, 12 46, 2 47';
  return (
    <svg
      width="20"
      height={height}
      viewBox="0 0 20 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d={d} stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

// Hand-drawn code bracket < />
export function DoodleCodeBracket({ className = '', stroke = '#20201F', width = 36, height = 24 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 40 26" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M11 5 L 3 13 L 11 21" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 22 L 23 4" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M29 5 L 37 13 L 29 21" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Hand-drawn squiggle loop
export function DoodleLoop({ className = '', stroke = '#5967A8', width = 50, height = 26 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 60 30" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M4 18 C 14 6, 26 5, 30 14 C 34 23, 24 28, 20 20 C 16 10, 32 6, 44 12 C 50 15, 55 18, 57 15" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

// Hand-drawn alignment crosshair +
export function DoodleCrosshair({ className = '', stroke = '#545450', size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M8 2 L 8 14 M 2 8 L 14 8" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

// Hand-drawn terminal prompt >_
export function DoodleTerminalPrompt({ className = '', stroke = '#5967A8', width = 28 }) {
  return (
    <svg width={width} height="16" viewBox="0 0 32 18" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M3 3 L 11 9 L 3 15" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 15 L 26 15" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

// Hand-drawn lightbulb idea doodle
export function DoodleBulb({ className = '', stroke = '#20201F', size = 32 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M10 13 C 10 7, 22 7, 22 13 C 22 17, 18 18, 18 21 L 14 21 C 14 18, 10 17, 10 13 Z"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#FAF9F6"
      />
      <path d="M13 24 L 19 24 M 14 27 L 18 27" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <path d="M16 2 L 16 5 M 6 7 L 8 9 M 26 7 L 24 9" stroke="#5967A8" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

// Hand-drawn coffee cup doodle
export function DoodleCoffee({ className = '', stroke = '#20201F', size = 30 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Cup */}
      <path
        d="M6 11 L 8 24 C 8.5 27, 19.5 27, 20 24 L 22 11 Z"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#FFFFFF"
      />
      {/* Handle */}
      <path
        d="M21 14 C 26 14, 26 21, 20 21"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Steam lines */}
      <path
        d="M10 6 C 9 4, 11 3, 10 2"
        stroke="#5967A8"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M14 7 C 13 5, 15 4, 14 3"
        stroke="#5967A8"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Hand-drawn washi tape / paper pin
export function DoodleTape({ className = '', rotation = '-2deg', width = 80 }) {
  return (
    <div
      style={{
        width: `${width}px`,
        height: '20px',
        transform: `rotate(${rotation})`,
        backgroundColor: 'rgba(218, 217, 212, 0.65)',
        borderLeft: '2px dashed #B8B6AE',
        borderRight: '2px dashed #B8B6AE',
      }}
      className={`pointer-events-none opacity-80 backdrop-blur-[1px] ${className}`}
      aria-hidden="true"
    />
  );
}

// Hand-drawn full developer character at work with laptop and desk!
export function DoodleDeveloperCharacter({ className = '' }) {
  return (
    <div className={`relative inline-block select-none ${className}`}>
      <svg
        width="340"
        height="280"
        viewBox="0 0 340 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto max-w-[340px]"
        aria-label="Illustration of developer Chay SengHap sketching code at a desk"
      >
        {/* Desk top */}
        <path
          d="M20 230 C 90 228, 250 228, 320 230"
          stroke="#20201F"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Desk legs */}
        <path d="M45 230 L 40 270 M 295 230 L 300 270" stroke="#20201F" strokeWidth="2.5" strokeLinecap="round" />

        {/* Chair backrest */}
        <path
          d="M85 140 C 80 180, 85 210, 95 230"
          stroke="#20201F"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Developer Head */}
        <circle cx="155" cy="78" r="30" stroke="#20201F" strokeWidth="2.8" fill="#FAF9F6" />
        {/* Hair */}
        <path
          d="M130 70 C 134 50, 160 46, 178 54 C 185 60, 186 68, 184 74 C 172 70, 155 72, 142 80"
          stroke="#20201F"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="#20201F"
        />
        {/* Glasses */}
        <rect x="146" y="73" width="16" height="12" rx="3" stroke="#5967A8" strokeWidth="2.2" fill="#FFFFFF" />
        <rect x="168" y="73" width="16" height="12" rx="3" stroke="#5967A8" strokeWidth="2.2" fill="#FFFFFF" />
        <path d="M162 78 L 168 78" stroke="#5967A8" strokeWidth="2" strokeLinecap="round" />
        {/* Smile */}
        <path d="M158 96 C 163 100, 170 100, 174 96" stroke="#20201F" strokeWidth="2" strokeLinecap="round" />

        {/* Body / Sweater */}
        <path
          d="M135 110 C 122 135, 118 165, 116 215 L 195 215 C 195 168, 190 135, 175 110 Z"
          stroke="#20201F"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="#FAF9F6"
        />
        {/* Indigo Collar badge */}
        <path d="M148 112 L 155 125 L 162 112" stroke="#5967A8" strokeWidth="2.5" strokeLinecap="round" />

        {/* Left Arm typing on keyboard */}
        <path
          d="M125 145 C 130 180, 145 198, 175 200"
          stroke="#20201F"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Right Arm */}
        <path
          d="M178 145 C 185 175, 198 192, 220 198"
          stroke="#20201F"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Laptop Base */}
        <path
          d="M180 206 L 265 206 L 272 216 L 175 216 Z"
          stroke="#20201F"
          strokeWidth="2.5"
          strokeLinejoin="round"
          fill="#DAD9D4"
        />
        {/* Laptop Screen */}
        <path
          d="M205 140 L 268 148 L 263 205 L 200 197 Z"
          stroke="#20201F"
          strokeWidth="2.5"
          strokeLinejoin="round"
          fill="#FFFFFF"
        />
        {/* Screen code lines */}
        <path d="M210 156 L 235 159" stroke="#5967A8" strokeWidth="2" strokeLinecap="round" />
        <path d="M214 165 L 250 170" stroke="#20201F" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M214 174 L 240 177" stroke="#20201F" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M210 183 L 230 185" stroke="#5967A8" strokeWidth="2" strokeLinecap="round" />

        {/* Coffee Mug on desk */}
        <path
          d="M65 208 L 67 228 C 67 230, 78 230, 79 228 L 81 208 Z"
          stroke="#20201F"
          strokeWidth="2"
          strokeLinejoin="round"
          fill="#FFFFFF"
        />
        <path d="M80 213 C 86 213, 86 222, 80 222" stroke="#20201F" strokeWidth="1.8" />
        {/* Steam */}
        <path d="M71 202 C 69 198, 73 196, 71 192" stroke="#5967A8" strokeWidth="1.5" strokeLinecap="round" />

        {/* Floating ideas / doodles above character */}
        <motion.g
          animate={{ y: [-3, 3, -3] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Curly brace doodle */}
          <path d="M280 90 C 275 92, 274 97, 270 98 C 274 100, 275 105, 280 107" stroke="#5967A8" strokeWidth="2" strokeLinecap="round" />
          <path d="M295 90 C 300 92, 301 97, 305 98 C 301 100, 300 105, 295 107" stroke="#5967A8" strokeWidth="2" strokeLinecap="round" />
          {/* Small star */}
          <path d="M100 50 L 102 56 L 108 57 L 103 61 L 105 67 L 100 63 L 95 67 L 97 61 L 92 57 L 98 56 Z" stroke="#5967A8" strokeWidth="1.5" fill="#FAF9F6" />
        </motion.g>

        {/* Notebook / Sketchpad on desk */}
        <rect x="90" y="220" width="35" height="10" rx="1" stroke="#20201F" strokeWidth="1.8" fill="#FAF9F6" />
        <path d="M95 220 L 95 230 M 100 220 L 100 230 M 105 220 L 105 230" stroke="#DAD9D4" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
