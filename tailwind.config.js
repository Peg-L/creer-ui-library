/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./*.html",
        "./assets/js/**/*.js",
        "./assets/css/**/*.css",
        "!./assets/css/main.css",
        "./layout/**/*.html",
        "./pages/**/*.html",
    ],
    theme: {
        extend: {
            spacing: {},
            fontFamily: {},
            colors: {
                primary: {},
                secondary: {},
                accent: {},
                neutral: {},
            },
        },
    },
    plugins: [],
};
