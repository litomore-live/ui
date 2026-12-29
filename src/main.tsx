import {createRoot, hydrateRoot} from 'react-dom/client';
import {App} from './app.tsx';
import {navigation, pages, pagePath, pageTitle} from './pages.ts';

const path = location.pathname.endsWith('/index.html')
	? location.pathname.slice(0, -'index.html'.length)
	: location.pathname;
const page =
	pages.find(({path: url}) => url === path || url === path + '/') ??
	({section: 'components', isChinese: false} as const);

// Preserve links shared before each section had a directory of its own.
function followLegacyLink() {
	const hash = location.hash === '#use-cases' ? '#showcase' : location.hash;
	const section = navigation.find((key) => '#' + key === hash);
	if (section !== undefined) {
		location.replace(pagePath(section, page.isChinese) + location.search);
	}
}

followLegacyLink();
globalThis.addEventListener('hashchange', followLegacyLink);

const root = document.querySelector('#root')!;
const app = <App section={page.section} isChinese={page.isChinese} />;
if (import.meta.env.DEV) {
	document.documentElement.lang = page.isChinese ? 'zh-CN' : 'en';
	document.title = pageTitle(page);
	createRoot(root).render(app);
} else {
	hydrateRoot(root, app);
}
