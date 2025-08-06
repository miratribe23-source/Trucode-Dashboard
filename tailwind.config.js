/** @type {import('tailwindcss').Config} */
const flowbite = require("flowbite-react/tailwind");

export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}", "./node_modules/flowbite-react/**/*.{js,ts,jsx,tsx}",
        "./node_modules/@material-tailwind/react/components/**/*.{js,ts,jsx,tsx}",
        "./node_modules/@material-tailwind/react/theme/components/**/*.{js,ts,jsx,tsx}",
        ,
    ],
    darkMode: "class",
    theme: {
        extend: {
            screens: {
                '3xl': '1500px',
                '4xl': '2000px', // Custom 3xl breakpoint at 1920px
            },
            colors: {
                primary: "#0298CD",
                primary_light: "#A3D6F5",
                primary_green: "#54C104",
                primary_red: "#FF2727",
                primary_blue: "#006AFF",
                primary_yellow: "#F9B806",
                text_color: "#384551",
                'green-transparent': '#39ff4f4d',
                'red-transparent': '#fb000052',
            },

        },
    },
    plugins: [require("flowbite/plugin")],


};
