/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: {
                    light: '#f8f9fa',
                    dark: '#1a1d1f',
                },
                accent: {
                    light: '#00a63f',
                    dark: '#00d052',
                }
            }
        },
    },
    plugins: [],
}
