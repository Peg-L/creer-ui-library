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
            spacing: {
                xs: "4px",
                sm: "8px",
                md: "16px",
                lg: "24px",
                xl: "40px",
                "2xl": "80px",
            },
            fontFamily: {
                sans: ['"Noto Sans TC"', "sans-serif"],
                outfit: ["Outfit", "sans-serif"],
                "sf-pro": ['"SF Pro Text"', "system-ui", "sans-serif"],
            },
            colors: {
                primary: {
                    2: "#f5a07a",
                    4: "#ff590b",
                },
                secondary: {},
                accent: {},
                neutral: {
                    1: "#ffffff",
                    2: "#f3f3f3",
                    3: "#b9b9b9",
                    5: "#6e6e6e",
                    7: "#454545",
                    8: "#202124",
                    9: "#151515",
                    white: "#ffffff",
                },
            },
            letterSpacing: {
                wide: "2px",
                wider: "4px",
            },
            boxShadow: {
                sm: "0px 1px 4px 0px rgba(0, 0, 0, 0.1)",
                md: "0px 4px 8px 0px rgba(0, 0, 0, 0.2)",
            },
        },
    },
    plugins: [],
};
