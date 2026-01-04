/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                navy: {
                    DEFAULT: '#0f172a', /* Slate 900 */
                    light: '#1e293b'
                },
                gold: {
                    DEFAULT: '#D4AF37',
                    hover: '#b5922f'
                }
            },
            fontFamily: {
                heading: ['var(--font-playfair)', 'serif'],
                body: ['var(--font-inter)', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
