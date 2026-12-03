/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F5F3EE',
          light: '#FAF9F6',
          dark: '#EBE7DE',
        },
        ink: {
          DEFAULT: '#20201F',
          muted: '#545450',
          faint: '#8C8B85',
        },
        indigo: {
          sketch: '#5967A8',
          tint: '#EAEFFB',
          deep: '#434E84',
        },
        pencil: {
          DEFAULT: '#DAD9D4',
          dark: '#B8B6AE',
        },
      },
      fontFamily: {
        serif: ['Newsreader', 'Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        hand: ['Caveat', 'Patrick Hand', 'cursive'],
      },
      boxShadow: {
        sketch: '2px 2px 0px #20201F',
        'sketch-md': '3px 3px 0px #20201F',
        'sketch-lg': '5px 5px 0px #20201F',
        'sketch-hover': '5px 5px 0px #5967A8',
        'sketch-subtle': '2px 2px 0px rgba(32, 32, 31, 0.15)',
      },
      borderRadius: {
        doodle: '255px 15px 225px 15px/15px 225px 15px 255px',
        'doodle-sm': '120px 10px 100px 10px/10px 100px 10px 120px',
      },
    },
  },
  plugins: [],
};
