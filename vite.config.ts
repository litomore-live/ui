import process from 'node:process';
import {defineConfig, loadEnv} from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({command, mode, isPreview}) => {
	const {VITE_SITE_URL: site} = loadEnv(mode, process.cwd());
	return {
		base:
			command === 'build' || isPreview
				? new URL(site.endsWith('/') ? site : site + '/').pathname
				: '/',
		// Keep downloaded SVGs byte-for-byte identical to their licensed sources.
		build: {assetsInlineLimit: 0},
		plugins: [react()],
	};
});
