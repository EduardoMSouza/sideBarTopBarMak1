// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            keyframes: {
                'fade-in': {
                    '0%': { opacity: 0, transform: 'translateY(10px)' },
                    '100%': { opacity: 1, transform: 'translateY(0)' },
                },
                'bar-fill': {
                    '0%': { height: '0%' },
                    '100%': { height: '100%' }, // A altura real será controlada pelo recharts, mas isso dá uma ideia de animação
                },
                'pulse-once': {
                    '0%, 100%': { transform: 'scale(1)' },
                    '50%': { transform: 'scale(1.02)' },
                }
            },
            animation: {
                'fade-in': 'fade-in 0.5s ease-out forwards',
                'bar-fill': 'bar-fill 1s ease-out forwards',
                'pulse-once': 'pulse-once 1s ease-in-out', // Animação única ao carregar ou interagir
            },
        },
    },
    plugins: [],
}