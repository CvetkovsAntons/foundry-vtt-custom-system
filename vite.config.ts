import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
    plugins: [vue()],
    define: { "process.env.NODE_ENV": JSON.stringify("production") },

    build: {
        target: "es2022",
        outDir: "dist",
        emptyOutDir: true,
        sourcemap: true,

        lib: {
            entry: "src/system.ts",
            formats: ["es"],
            fileName: () => "system.mjs",
            cssFileName: "system",
        },
    },
});
