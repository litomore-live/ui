import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import {test} from 'node:test';
import {parse} from 'parse5';
import {loadEnv} from 'vite';

const {VITE_SITE_URL: site} = loadEnv('production', process.cwd());
const base = new URL(site.endsWith('/') ? site : site + '/');
const sections = ['', 'foundations/', 'showcase/', 'stickers/'];
const routes = sections.flatMap((section) => [section, 'zh-cn/' + section]);
const projects = new Set([
	'https://litomore-live.github.io/blivechat-say/',
	'https://litomore.live/',
]);

function* elements(node) {
	if (node.tagName) {
		yield {
			tag: node.tagName,
			...Object.fromEntries(node.attrs.map(({name, value}) => [name, value])),
		};
	}

	for (const child of node.childNodes ?? []) {
		yield* elements(child);
	}
}

// Check local paths directly so a dev server can't hide missing pages.
function missingLinks(tags, url) {
	return tags
		.map((tag) => tag.src ?? tag.href)
		.filter(Boolean)
		.filter((link) => {
			const target = new URL(link, url);
			// Other GitHub Pages projects can share the gallery's origin.
			if (target.origin !== base.origin || projects.has(target.href)) {
				return false;
			}

			const file = target.pathname.slice(base.pathname.length);
			const index = target.pathname.endsWith('/') ? 'index.html' : '';
			return (
				!target.pathname.startsWith(base.pathname) ||
				!existsSync(path.join('dist', file, index))
			);
		});
}

test('sitemap lists each localized page exactly once', () => {
	const xml = readFileSync('dist/sitemap.xml', 'utf8');
	const locations = Array.from(
		xml.matchAll(/<loc>(?<url>[^<]+)<\/loc>/gv),
		(match) => match.groups.url,
	);
	assert.equal(locations.length, routes.length);
	assert.deepEqual(
		new Set(locations),
		new Set(routes.map((route) => new URL(route, base).href)),
	);
});

for (const route of routes) {
	const url = new URL(route, base);
	test('static gallery at ' + url.pathname, () => {
		const html = readFileSync(path.join('dist', route, 'index.html'), 'utf8');
		const tags = [...elements(parse(html))];
		const isChinese = route.startsWith('zh-cn/');
		const section = route.replace('zh-cn/', '');
		assert.equal(
			tags.find((tag) => tag.tag === 'html').lang,
			isChinese ? 'zh-CN' : 'en',
		);
		assert.equal(tags.filter((tag) => tag.tag === 'title').length, 1);
		assert.ok(tags.some((tag) => tag.tag === 'article'));
		assert.equal(tags.find((tag) => tag.rel === 'canonical').href, url.href);
		assert.equal(
			tags.find((tag) => tag.property === 'og:url').content,
			url.href,
		);
		assert.equal(
			tags.find((tag) => tag.property === 'og:image').content,
			new URL('social/opengraph.png', base).href,
		);
		assert.equal(
			tags.find((tag) => tag['aria-current'] === 'page').href,
			url.pathname,
		);

		const alternates = tags
			.filter((tag) => tag.rel === 'alternate')
			.map((tag) => [tag.hreflang, tag.href]);
		assert.deepEqual(Object.fromEntries(alternates), {
			en: new URL(section, base).href,
			'zh-CN': new URL('zh-cn/' + section, base).href,
			'x-default': new URL(section, base).href,
		});
		assert.deepEqual(missingLinks(tags, url), []);
		const links = tags.filter((tag) => tag.tag === 'a').map((tag) => tag.href);
		assert.deepEqual(
			links.filter((href) => projects.has(href)),
			section === 'showcase/' ? [...projects] : [],
		);
	});
}

for (const prefix of ['', 'zh-cn/']) {
	test('redirect ' + prefix + 'use-cases/ to the localized showcase', () => {
		const html = readFileSync(
			path.join('dist', prefix, 'use-cases/index.html'),
			'utf8',
		);
		const tags = [...elements(parse(html))];
		const target = new URL(prefix + 'showcase/', base);
		assert.equal(tags.find((tag) => tag.rel === 'canonical').href, target.href);
		assert.equal(
			tags.find((tag) => tag['http-equiv'] === 'refresh').content,
			'0; url=' + target.pathname,
		);
		assert.equal(tags.find((tag) => tag.tag === 'a').href, target.pathname);
	});
}

for (const [file, width, height] of [
	['dist/social/opengraph.png', 1200, 630],
	['.github/social-preview.png', 1280, 640],
]) {
	test('social preview dimensions and size for ' + file, () => {
		const png = readFileSync(file);
		assert.equal(png.toString('ascii', 1, 4), 'PNG');
		assert.equal(png.readUInt32BE(16), width);
		assert.equal(png.readUInt32BE(20), height);
		assert.ok(png.length < 1_000_000);
	});
}
