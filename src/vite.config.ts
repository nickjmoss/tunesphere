import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [vue()],
    build: {
        outDir: '../dist/frontend-build',
    },
    publicDir: './public',
    appType: 'spa',
    root: '.',
    server: {
        port: 6060,
        host: '0.0.0.0',
    },
    resolve: {
        extensions: ['.js', '.vue', '.ts'],
    },
    css: {
        preprocessorOptions: {
            scss: {
                // Vite 4 uses Sass's legacy JS API, which is deprecated. The
                // option to switch to the modern API ('modern-compiler') only
                // exists in Vite 5.4+, so until that upgrade we silence the
                // unavoidable warning. The '@import' deprecation is genuinely
                // fixed by migrating the stylesheets to '@use'.
                silenceDeprecations: ['legacy-js-api'],
            },
        },
    },
});
