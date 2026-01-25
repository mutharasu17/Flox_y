/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./App.{js,jsx,ts,tsx}",
        "./src/**/*.{js,jsx,ts,tsx}"
    ],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: {
                midnight: "#0f172a",
                royal: "#1e3a8a",
                cyan: {
                    electric: "#22d3ee",
                    accent: "#3b82f6",
                },
            },
        },
    },
    plugins: [],
};
