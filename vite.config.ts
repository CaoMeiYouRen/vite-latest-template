import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        vue(),
    ],
    server: {
        port: 4400,
        open: true,
        proxy: {},
    },
    resolve: {
        tsconfigPaths: true,
    },
    build: {
        chunkSizeWarningLimit: 1024,
        minify: 'esbuild',
    },
    define: {
        'process.env': {},
    },
})
