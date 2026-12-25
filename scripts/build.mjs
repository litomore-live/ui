import {build} from 'vite';

await build();
// Bundle the renderer with the same asset URLs as the browser build.
await build({
	build: {
		ssr: 'src/prerender.tsx',
		outDir: 'node_modules/.prerender',
		copyPublicDir: false,
		rolldownOptions: {output: {entryFileNames: 'prerender.mjs'}},
	},
});
await import('../node_modules/.prerender/prerender.mjs');
