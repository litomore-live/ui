import {useEffect, useRef, useState} from 'react';
import {
	ArrowUpRight,
	BookOpen,
	SlidersHorizontal,
	CodeXml,
	Download,
	Languages,
	Maximize2,
	Search,
} from 'lucide-react';
import '@fontsource/cherry-bomb-one/latin-400.css';
import cursor from '../artwork/cursor.svg';
import heart from '../artwork/heart.svg';
import design from '../DESIGN.md?raw';
import {Dialog} from './dialog.tsx';
import {DesignPreview} from './design-preview.tsx';
import {CopyButton} from './copy-button.tsx';
import {ButtonPlayground, defaultButton} from './button-playground.tsx';
import {Foundations} from './foundations.tsx';
import {BrandIcon, GitHubMark, Sprite} from './art.tsx';
import {
	catalog,
	promptFor,
	sections,
	type Entry,
	type Section,
	type GallerySection,
} from './catalog.ts';
import {LanguageContext, useText} from './language.tsx';
import {navigation, pagePath, type Page} from './pages.ts';
import streamer from './assets/streamer.webp';
import speech from './assets/speech.svg';
import star from './assets/star.svg';
import listener from './assets/listener.svg';
import consoleEn from './assets/blivechat-say-en.webp';
import consoleZh from './assets/blivechat-say-zh.webp';
import websiteEn from './assets/website-en.webp';
import websiteZh from './assets/website-zh.webp';
import './styles.css';
import './examples.css';
import './design.css';

const repository = 'https://github.com/litomore-live/ui';

function HeroArt() {
	return (
		<div className="art" aria-hidden="true">
			<div className="window">
				<div className="window-bar row">
					<i />
					<i />
					<i />
					<span>− □ ×</span>
				</div>
				<div className="checker" />
			</div>
			<img className="streamer" src={streamer} fetchPriority="high" alt="" />
			<img className="speech" src={speech} alt="" />
			<img className="spark one" src={star} alt="" />
			<img className="spark two" src={star} alt="" />
			<img className="spark three" src={star} alt="" />
			<img className="spark four" src={star} alt="" />
			<div className="swatches row">
				<i />
				<i />
				<i />
				<i />
			</div>
			<img className="pointer" src={cursor} alt="" />
		</div>
	);
}

function SectionIcon({section}: {section: Section}) {
	if (section === 'foundations') {
		return <Sprite name="pencil" />;
	}

	return section === 'stickers' ? (
		<img src={heart} alt="" width="21" />
	) : (
		<Sprite name={section === 'components' ? 'blocks' : 'window'} />
	);
}

function Header({section, isChinese}: Page) {
	const t = useText();
	return (
		<header>
			<div className="wrap row top">
				<a href={pagePath('components', isChinese)} className="row brand">
					<BrandIcon />
					<span>
						LitoMore<span>.live</span>
					</span>
				</a>
				<nav className="row">
					{navigation.map((key) => (
						<a
							key={key}
							className="row"
							href={pagePath(key, isChinese)}
							aria-current={key === section ? 'page' : undefined}
						>
							<SectionIcon section={key} />
							{t(sections[key][0], sections[key][1])}
						</a>
					))}
				</nav>
				<div className="row utilities">
					<a
						className="row language"
						aria-label={t('切换到简体中文', 'Switch to English')}
						href={pagePath(section, !isChinese)}
						hrefLang={t('zh-CN', 'en')}
					>
						<Languages size={19} />
						{t('中文', 'EN')}
					</a>
					<a className="row" href={repository}>
						<GitHubMark />
						GitHub
						<ArrowUpRight size={15} />
					</a>
				</div>
			</div>
		</header>
	);
}

function Hero() {
	const t = useText();
	const [showGuide, setShowGuide] = useState(false);
	return (
		<section className="hero">
			<div className="wrap banner">
				<div className="intro">
					<h1>
						LitoMore <span>Live</span> <span>UI</span>
						<img src={star} alt="" />
					</h1>
					<p>
						{t(
							'A pixel-inspired design system for AI-assisted development.',
							'为 AI 辅助开发打造的像素风设计系统，适用各种框架与平台。',
						)}
					</p>
					<div className="row actions">
						<button
							type="button"
							className="button"
							aria-haspopup="dialog"
							onClick={() => {
								setShowGuide(true);
							}}
						>
							<BookOpen size={18} />
							{t('View DESIGN.md', '查看设计规范')}
						</button>
						<CopyButton
							primary
							text={design}
							label={t('Copy design prompt', '复制设计提示词')}
						/>
					</div>
				</div>
				<HeroArt />
			</div>
			{showGuide && (
				<Dialog
					title="DESIGN.md"
					onClose={() => {
						setShowGuide(false);
					}}
				>
					<DesignPreview />
				</Dialog>
			)}
		</section>
	);
}

function FeaturedProjects() {
	const t = useText();
	const projects = [
		{
			name: 'blivechat-say',
			url: 'https://litomore-live.github.io/blivechat-say/',
			image: t(consoleEn, consoleZh),
			description: t(
				'Assign voices to viewers and preview how the console reads live chat.',
				'为不同观众设置音色，预览弹幕朗读内容。',
			),
			action: t('Try the demo', '体验演示'),
		},
		{
			name: 'LitoMore Live',
			url: 'https://litomore.live/',
			image: t(websiteEn, websiteZh),
			description: t(
				'Browse stream notes and pick a voice for your chat messages.',
				'浏览开源直播笔记，为自己的弹幕挑选音色。',
			),
			action: t('Visit website', '访问网站'),
		},
	];

	return (
		<section className="wrap gallery showcase projects">
			<div className="row toolbar">
				<h2 className="row">
					<img src={star} alt="" />
					{t('Who’s using it', '谁在用')}
				</h2>
			</div>
			<div className="grid">
				{projects.map((project) => (
					<article key={project.url} className="card">
						<h3 className="row">{project.name}</h3>
						<img src={project.image} alt="" width="1160" height="790" />
						<p>{project.description}</p>
						<a className="row link" href={project.url}>
							{project.action}
							<ArrowUpRight size={17} />
						</a>
					</article>
				))}
			</div>
		</section>
	);
}

function Preview({entry}: {entry: Entry}) {
	return (
		<div className="preview">
			{'art' in entry ? (
				<img alt="" className="sticker" src={entry.art} />
			) : (
				<entry.demo />
			)}
		</div>
	);
}

function Card({
	entry,
	section,
	open,
}: {
	entry: Entry;
	section: GallerySection;
	open: () => void;
}) {
	const t = useText();
	const title = t(...entry.title);
	return (
		<article className="card">
			<h3 className="row">
				{entry.icon === undefined ? (
					<img width="19" src={'art' in entry ? entry.art : cursor} alt="" />
				) : (
					<Sprite name={entry.icon} />
				)}
				{title}
				<button
					type="button"
					className="icon-button"
					aria-label={t('Expand ', '展开') + title}
					onClick={open}
				>
					<Maximize2 size={16} />
				</button>
			</h3>
			<Preview entry={entry} />
			<div className="row card-tools">
				<button type="button" className="row link" onClick={open}>
					{entry.id === 'buttons' ? (
						<>
							<SlidersHorizontal size={16} />
							{t('Playground', '自定义按钮')}
						</>
					) : (
						<>
							<CodeXml size={17} />
							{t('View prompt', '查看提示词')}
						</>
					)}
				</button>
				<CopyButton text={promptFor(section, entry.id)} />
			</div>
		</article>
	);
}

function Details({
	detail,
	section,
	close,
}: {
	detail: Entry;
	section: GallerySection;
	close: () => void;
}) {
	const t = useText();
	const [options, setOptions] = useState(defaultButton);
	const isButton = detail.id === 'buttons';
	const title = isButton
		? t('Button playground', '自定义按钮')
		: t(...detail.title);
	const prompt = promptFor(section, detail.id, options);
	return (
		<Dialog title={title} onClose={close}>
			<div className="detail-content">
				{isButton ? (
					<ButtonPlayground options={options} change={setOptions} />
				) : (
					<Preview entry={detail} />
				)}
				<div className="row prompt-title">
					<strong>{t('Design prompt', '设计提示词')}</strong>
				</div>
				<pre lang="en">{prompt}</pre>
			</div>
			<div className="row dialog-footer">
				{'art' in detail && (
					<a className="button" download={detail.id + '.svg'} href={detail.art}>
						<Download size={17} />
						SVG · {detail.license}
					</a>
				)}
				<CopyButton key={prompt} primary text={prompt} />
			</div>
		</Dialog>
	);
}

function Gallery({section}: {section: GallerySection}) {
	const t = useText();
	const [query, setQuery] = useState('');
	const [detail, setDetail] = useState<Entry>();
	const searchRef = useRef<HTMLInputElement>(null);
	const title =
		section === 'showcase'
			? t('Simple examples', '简单示例')
			: t(sections[section][0], sections[section][1]);
	const results = catalog[section].filter((entry) =>
		[...entry.title, entry.id].some((word) =>
			word.toLowerCase().includes(query.trim().toLowerCase()),
		),
	);
	useEffect(() => {
		function focusSearch(event: KeyboardEvent) {
			if (
				event.key !== '/' ||
				event.metaKey ||
				event.ctrlKey ||
				event.target instanceof HTMLInputElement ||
				document.querySelector('dialog[open]')
			) {
				return;
			}

			event.preventDefault();
			searchRef.current?.focus();
		}

		document.addEventListener('keydown', focusSearch);
		return () => {
			document.removeEventListener('keydown', focusSearch);
		};
	}, []);
	return (
		<>
			<section className={'wrap gallery ' + section}>
				<div className="row toolbar">
					<h2 className="row">
						<SectionIcon section={section} />
						{title}
						<small>{results.length}</small>
					</h2>
					<label className="row search">
						<Search size={18} />
						<input
							ref={searchRef}
							type="search"
							aria-label={t('Search ' + title, '搜索' + title)}
							placeholder={t(
								'Search ' + title.toLowerCase() + '…',
								'搜索' + title + '…',
							)}
							value={query}
							onChange={(event) => {
								setQuery(event.target.value);
							}}
						/>
						{query.length === 0 && <kbd>/</kbd>}
					</label>
				</div>
				<div className="grid">
					{results.map((entry) => (
						<Card
							key={entry.id}
							section={section}
							entry={entry}
							open={() => {
								setDetail(entry);
							}}
						/>
					))}
				</div>
				{results.length === 0 && (
					<div className="empty">
						<img width="106" src={listener} alt="" />
						<p>{t('No matches found', '没有找到匹配项')}</p>
						<button
							type="button"
							className="button"
							onClick={() => {
								setQuery('');
							}}
						>
							{t('Clear search', '清空搜索')}
						</button>
					</div>
				)}
			</section>
			{detail !== undefined && (
				<Details
					detail={detail}
					section={section}
					close={() => {
						setDetail(undefined);
					}}
				/>
			)}
		</>
	);
}

function LicenseFooter() {
	const licenses = import.meta.env.BASE_URL + 'licenses/';
	const t = useText();
	return (
		<footer>
			<div className="wrap row">
				<span>
					{t('Code', '代码')} <a href={licenses + 'mit.txt'}>MIT</a>
				</span>
				<span>
					{t('Prompts and original stickers', '提示词与原创贴纸')}{' '}
					<a href={licenses + 'cc0.txt'}>CC0 1.0</a>
				</span>
			</div>
		</footer>
	);
}

export function App({section, isChinese}: Page) {
	return (
		<LanguageContext value={isChinese}>
			<Header section={section} isChinese={isChinese} />
			<main>
				<Hero />
				{section === 'showcase' && <FeaturedProjects />}
				{section === 'foundations' ? (
					<Foundations />
				) : (
					<Gallery key={section} section={section} />
				)}
			</main>
			<LicenseFooter />
		</LanguageContext>
	);
}
