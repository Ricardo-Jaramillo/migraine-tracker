import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                primary: {
                    DEFAULT: "#6A5ACD", // Slate Blue
                    foreground: "#FFFFFF",
                },
                secondary: {
                    DEFAULT: "#E6E6FA", // Soft Lavender
                    foreground: "#1A1B41",
                },
                muted: {
                    DEFAULT: "#F5FFFA", // Mint Cream
                    foreground: "#2F4F4F", // Muted Teal
                },
                dark: {
                    bg: "#1A1B41", // Deep Indigo
                    surface: "#2F4F4F", // Muted Teal
                }
            },
        },
    },
    plugins: [],
};
export default config;
