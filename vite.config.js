// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react";
// import path from "path";

// // https://vitejs.dev/config/
// export default defineConfig({
//     plugins: [react()],
//     server: {
//         port: 3000,
//         host:true,
//     },
//     resolve: {
//         alias: {
//             "@": path.resolve(__dirname, "./src"),
//         },
//     },


//     base: "./", // For relative paths if hosted in the root

// });


import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import history from 'connect-history-api-fallback';

export default defineConfig({
    plugins: [react()],
    server: {
        port: 3000,
        host: true,

        // Add this to enable fallback routing
        middlewareMode: false,
        setup: (server) => {
            server.middlewares.use(history());
        }
    },
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
    base: "./", // Optional: good if deploying to a subfolder
});
