export default {
    content: ["./index.html", "./src/**/*.{js,jsx}"],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: "#00ff9f",
                    dim: "rgba(0, 255, 159, 0.1)",
                    glow: "rgba(0, 255, 159, 0.5)",
                },
                secondary: "#00d1ff",
                accent: "#ff0055",
                bgDark: "#0b0f17",
                bgDarker: "#05070a",
                glass: "rgba(255, 255, 255, 0.03)",
                glassBorder: "rgba(255, 255, 255, 0.1)",
            },
            animation: {
                "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                "glow": "glow 2s ease-in-out infinite alternate",
            },
            keyframes: {
                glow: {
                    "0%": { "box-shadow": "0 0 5px rgba(0, 255, 159, 0.2)" },
                    "100%": { "box-shadow": "0 0 20px rgba(0, 255, 159, 0.6)" },
                },
            },
        },
    },
    plugins: [],
};