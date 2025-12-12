/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                blueprint: {
                    bg: '#0b0f14',
                    card: '#121822',
                    text: '#e6eefc',
                    accent: '#6ae3ff',
                    primary: '#0ea5e9'
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
