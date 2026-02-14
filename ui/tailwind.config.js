/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./ui/**/*.html",
        "./ui/**/*.js",
        "./ui/components/**/*.html",
        "./ui/templates/**/*.html",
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
                // Creer Design 配色系統
                primary: {
                    50: "#faf7f4",
                    100: "#f5ede5",
                    200: "#e9cab1", // secondary - 輔助色
                    300: "#ddb08d",
                    400: "#d19b79",
                    500: "#c39b79", // 主色 - 按鈕、連結、Active
                    600: "#a67b5b",
                    700: "#8a6249",
                    800: "#6d4e3a",
                    900: "#513a2c",
                    DEFAULT: "#c39b79",
                },
                secondary: {
                    DEFAULT: "#e9cab1", // 輔助色 - Hover、淺色背景
                },
                background: {
                    DEFAULT: "#fdfbf9", // 溫暖米白背景
                    muted: "#f5f1ed", // 柔和背景
                    card: "#ffffff", // 卡片背景
                },
                border: {
                    DEFAULT: "#d4d4d8", // 細微邊框
                    light: "#e9e9eb", // 更淺邊框
                    dark: "#a8a8ad", // 深色邊框
                },
                text: {
                    primary: "#2c2c2c", // 主文字
                    secondary: "#6e6e6e", // 次要文字
                    muted: "#a0a0a0", // 灰色文字
                },
                // 保留中性色供向下相容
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
