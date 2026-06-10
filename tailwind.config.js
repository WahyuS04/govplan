/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.{js,jsx,ts,tsx}',
    ],

    theme: {
        extend: {
            colors: {
                navy: {
                    DEFAULT: '#0A2342',
                    dark:    '#071a33',
                    light:   '#0e2d55',
                },
                gold: {
                    DEFAULT: '#C8A951',
                    light:   '#dfc278',
                    dark:    '#a88934',
                },
            },

            fontFamily: {
                sans:    ['DM Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
                display: ['"Playfair Display"', 'Georgia', 'serif'],
            },

            borderRadius: {
                xl: '1rem',
            },
        },
    },

    plugins: [
        require('@tailwindcss/forms'),
    ],
};
