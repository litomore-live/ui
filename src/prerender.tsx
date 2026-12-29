import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {renderToStaticMarkup, renderToString} from 'react-dom/server';
import {App} from './app.tsx';
import {pages, pagePath, pageTitle, type Page} from './pages.ts';

const descriptions = {
	components: [
		'Try pastel pixel UI components, customize buttons and copy design prompts for any framework or native app. Preview the full LitoMore Live UI guide in DESIGN.md.',
		'体验 LitoMore Live UI 的糖果色像素风组件，自定义按钮，复制适用于不同框架和原生应用的设计提示词，或查看完整的 DESIGN.md 设计规范。',
	],
	foundations: [
		'Explore the LitoMore Live UI palette, typography, spacing, ink outlines and hard shadows. Copy color values and try interactive button states.',
		'探索 LitoMore Live UI 的像素风设计规范，包括配色、字体、间距、深色描边和硬阴影。点击色块复制色值，试用按钮的交互状态。',
	],
	showcase: [
		'Explore blivechat-say and LitoMore Live, then try the live chat and audio settings examples and copy their design prompts.',
		'看看 blivechat-say 和 LitoMore Live 如何使用这套设计，再试试直播聊天和音频设置示例，复制场景提示词。',
	],
	stickers: [
		'Browse pixel art stickers for LitoMore Live UI. Download SVGs or copy prompts to draw hearts, sparkles, headphone cats and more.',
		'浏览 LitoMore Live UI 的像素风贴纸，下载 SVG 素材，或复制绘图提示词，制作像素爱心、闪光星星和耳机猫等装饰。',
	],
};

const site = new URL(String(import.meta.env.VITE_SITE_URL));
const image = new URL(import.meta.env.BASE_URL + 'social/opengraph.png', site)
	.href;

function Metadata({section, isChinese}: Page) {
	const title = pageTitle({section, isChinese});
	const description = descriptions[section][isChinese ? 1 : 0];
	const en = new URL(pagePath(section, false), site).href;
	const zh = new URL(pagePath(section, true), site).href;
	const canonical = isChinese ? zh : en;
	const alt = isChinese
		? 'LitoMore Live UI。薄荷绿像素字、爱心按钮、开关、紫发主播和 DESIGN.md 贴纸。'
		: 'LitoMore Live UI. Mint pixel lettering, a heart button and a switch beside a purple-haired streamer and a DESIGN.md sticker.';
	return (
		<>
			<title>{title}</title>
			<meta name="description" content={description} />
			<link rel="canonical" href={canonical} />
			<link rel="alternate" hrefLang="en" href={en} />
			<link rel="alternate" hrefLang="zh-CN" href={zh} />
			<link rel="alternate" hrefLang="x-default" href={en} />
			<meta property="og:type" content="website" />
			<meta property="og:site_name" content="LitoMore Live UI" />
			<meta property="og:locale" content={isChinese ? 'zh_CN' : 'en_US'} />
			<meta
				property="og:locale:alternate"
				content={isChinese ? 'en_US' : 'zh_CN'}
			/>
			<meta property="og:title" content={title} />
			<meta property="og:description" content={description} />
			<meta property="og:url" content={canonical} />
			<meta property="og:image" content={image} />
			<meta property="og:image:type" content="image/png" />
			<meta property="og:image:width" content="1200" />
			<meta property="og:image:height" content="630" />
			<meta property="og:image:alt" content={alt} />
			<meta name="twitter:card" content="summary_large_image" />
			<meta name="twitter:image" content={image} />
			<meta name="twitter:image:alt" content={alt} />
		</>
	);
}

const template = await readFile('dist/index.html', 'utf8');
const headStart = template.indexOf('<title>');
const headEnd = template.indexOf('<!--page-head-end-->');
if (
	headStart === -1 ||
	headEnd < headStart ||
	!template.includes('<!--app-->')
) {
	throw new Error('Missing pre-render placeholders in index.html');
}

await Promise.all(
	pages.map(async ({section, isChinese, path}) => {
		const directory = join('dist', path.slice(import.meta.env.BASE_URL.length));
		const html = (
			template.slice(0, headStart) +
			renderToStaticMarkup(
				<Metadata section={section} isChinese={isChinese} />,
			) +
			template.slice(headEnd + '<!--page-head-end-->'.length)
		)
			.replace('lang="en"', () => (isChinese ? 'lang="zh-CN"' : 'lang="en"'))
			.replace('<!--app-->', () =>
				renderToString(<App section={section} isChinese={isChinese} />),
			);
		await mkdir(directory, {recursive: true});
		await writeFile(join(directory, 'index.html'), html);

		if (section !== 'showcase') {
			return;
		}

		const previous = join(directory, '..', 'use-cases');
		const redirect = renderToStaticMarkup(
			<html lang={isChinese ? 'zh-CN' : 'en'}>
				<head>
					<meta charSet="utf-8" />
					<title>{pageTitle({section, isChinese})}</title>
					<link rel="canonical" href={new URL(path, site).href} />
					<meta httpEquiv="refresh" content={'0; url=' + path} />
				</head>
				<body>
					<a href={path}>{isChinese ? '案例展示' : 'Showcase'}</a>
				</body>
			</html>,
		);
		await mkdir(previous, {recursive: true});
		await writeFile(join(previous, 'index.html'), '<!doctype html>' + redirect);
	}),
);

const urls = pages.map(
	({path}) => '<url><loc>' + new URL(path, site).href + '</loc></url>',
);
await writeFile(
	'dist/sitemap.xml',
	[
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...urls,
		'</urlset>',
		'',
	].join('\n'),
);
