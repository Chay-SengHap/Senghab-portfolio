import React from 'react';

/** Clean SVG tech and tool icons */

export function FigmaIcon({ size = 24, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 38 57" fill="none" className={className}>
      <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE" />
      <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83" />
      <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262" />
      <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E" />
      <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF" />
    </svg>
  );
}

export function SquiggleIcon({ size = 24, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className}>
      <path
        d="M8 20C8 14.4772 12.4772 10 18 10C23.5228 10 28 14.4772 28 20C28 25.5228 23.5228 30 18 30C13 30 10 26 12 21C13.5 17.25 18.5 16 23 18C28 20.2 32 25 32 28"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoubleWaveIcon({ size = 24, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className}>
      <path
        d="M26 8C23 11 20 13 18 17C16 21 17 24 16 26"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M32 18C29 21 26 23 24 27C22 31 23 34 22 36"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CapcutIcon({ size = 24, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" className={className}>
      <path d="M24.189 6.442V2.671l-4.535 2.383V4.91c.002-1.505-1.078-2.411-2.638-2.411H2.64C.993 2.5 0 3.407 0 4.91V8.72L6.354 12 0 15.316v3.8C0 20.595 1 21.5 2.64 21.5h14.373c1.56 0 2.639-.907 2.639-2.382v-.197l4.536 2.409v-3.828L13.64 12 24.19 6.443zM9.982 13.873l7.797 4.083H2.157l7.825-4.083zm7.741-7.828l-7.742 4.057-7.825-4.057h15.567z" />
    </svg>
  );
}

export function ReactIcon({ size = 24, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className}>
      <ellipse cx="20" cy="20" rx="4" ry="4" fill="#00D8FE" />
      <g stroke="#00D8FE" strokeWidth="2.2" fill="none">
        <ellipse cx="20" cy="20" rx="16" ry="6.2" />
        <ellipse cx="20" cy="20" rx="16" ry="6.2" transform="rotate(60 20 20)" />
        <ellipse cx="20" cy="20" rx="16" ry="6.2" transform="rotate(120 20 20)" />
      </g>
    </svg>
  );
}

export function TailwindIcon({ size = 24, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className}>
      <path
        d="M10.8 19.2C12.4 16 14.8 14.4 18 14.4C22.8 14.4 22.8 19.2 26 19.2C28.4 19.2 30 17.6 30.8 14.4C29.2 17.6 26.8 19.2 23.6 19.2C18.8 19.2 18.8 14.4 15.6 14.4C13.2 14.4 11.6 16 10.8 19.2ZM6 27.2C7.6 24 10 22.4 13.2 22.4C18 22.4 18 27.2 21.2 27.2C23.6 27.2 25.2 25.6 26 22.4C24.4 25.6 22 27.2 18.8 27.2C14 27.2 14 22.4 10.8 22.4C8.4 22.4 6.8 24 6 27.2Z"
        fill="#38BDF8"
      />
    </svg>
  );
}

export function TypeScriptIcon({ size = 24, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className}>
      <rect width="40" height="40" rx="8" fill="#3178C6" />
      <path
        d="M19 14H9V18H11.5V30H16.5V18H19V14ZM31 18.2C30 16.5 28 15.5 25.8 15.5C23.2 15.5 21.5 16.8 21.5 19C21.5 21.2 23.2 22.2 26 23C28.5 23.8 29.5 24.8 29.5 26.5C29.5 28.5 27.8 30.2 25 30.2C22.2 30.2 20.2 28.5 19.5 26.2L23.2 24.8C23.8 26.2 24.5 27 25.5 27C26.5 27 27.2 26.2 27.2 25.2C27.2 24 26.2 23.2 24.2 22.5C21.2 21.5 19.5 20.2 19.5 18C19.5 15.8 21.5 14 24.5 14C27.2 14 29 15.2 30.2 17.2L31 18.2Z"
        fill="white"
      />
    </svg>
  );
}

export function MotionIcon({ size = 24, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className}>
      <path d="M8 8H32V20H20L8 8Z" fill="#F43F5E" />
      <path d="M8 20H20V32L8 20Z" fill="#A855F7" />
      <path d="M20 20H32L20 32V20Z" fill="#EC4899" />
    </svg>
  );
}

export function NodeIcon({ size = 24, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className}>
      <path
        d="M20 6L32 13V27L20 34L8 27V13L20 6Z"
        stroke="#68A063"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M20 14L26 17.5V24.5L20 28L14 24.5V17.5L20 14Z"
        fill="#68A063"
      />
    </svg>
  );
}

export function DatabaseIcon({ size = 24, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className}>
      <ellipse cx="20" cy="11" rx="12" ry="5" fill="#336791" />
      <path
        d="M8 11V21C8 23.8 13.4 26 20 26C26.6 26 32 23.8 32 21V11"
        stroke="#336791"
        strokeWidth="2.5"
      />
      <path
        d="M8 20V29C8 31.8 13.4 34 20 34C26.6 34 32 31.8 32 29V20"
        stroke="#336791"
        strokeWidth="2.5"
      />
    </svg>
  );
}

export function RedisIcon({ size = 24, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className}>
      <path d="M20 8L33 14L20 20L7 14L20 8Z" fill="#DC382D" />
      <path d="M7 17L20 23L33 17V21L20 27L7 21V17Z" fill="#B3241C" />
      <path d="M7 24L20 30L33 24V28L20 34L7 28V24Z" fill="#8F1C15" />
    </svg>
  );
}

export function TerminalIcon({ size = 24, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className}>
      <rect x="6" y="8" width="28" height="24" rx="4" stroke="currentColor" strokeWidth="2.5" />
      <path d="M12 16L17 20L12 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="20" y1="24" x2="27" y2="24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function GitIcon({ size = 24, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className}>
      <path
        d="M33.6 18.5L21.5 6.4C20.7 5.6 19.3 5.6 18.5 6.4L16.2 8.7L19.4 11.9C20.3 11.6 21.4 11.8 22.1 12.6C22.9 13.4 23.1 14.5 22.8 15.4L25.9 18.5C26.8 18.2 27.9 18.4 28.7 19.2C29.8 20.3 29.8 22 28.7 23.1C27.6 24.2 25.9 24.2 24.8 23.1C24 22.3 23.8 21.2 24.1 20.3L21.3 17.5V25.2C21.6 25.5 21.8 26 21.8 26.5C21.8 27.9 20.7 29 19.3 29C17.9 29 16.8 27.9 16.8 26.5C16.8 25.5 17.4 24.6 18.3 24.2V16.8C17.4 16.4 16.8 15.5 16.8 14.5C16.8 14 17 13.5 17.3 13.2L14.2 10.1L6.4 17.9C5.6 18.7 5.6 20.1 6.4 20.9L18.5 33C19.3 33.8 20.7 33.8 21.5 33L33.6 20.9C34.4 20.2 34.4 19.2 33.6 18.5Z"
        fill="#F05032"
      />
    </svg>
  );
}
