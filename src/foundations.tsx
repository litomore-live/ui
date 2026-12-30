import {useState, type ReactNode, type ComponentProps} from 'react';
import {ArrowDown, Pointer} from 'lucide-react';
import design from '../DESIGN.md?raw';
import heart from '../artwork/heart.svg';
import speech from './assets/speech.svg';
import star from './assets/star.svg';
import {Sprite} from './art.tsx';
import {CopyButton} from './copy-button.tsx';
import {useText} from './language.tsx';

const colorNames: Record<string, string> = {
	Ink: '墨紫',
	Paper: '浅紫',
	White: '白色',
	Lavender: '薰衣草紫',
	Pink: '粉色',
	Mint: '薄荷绿',
	Yellow: '明黄',
	Violet: '紫罗兰',
};

// Read the swatches from the same color table that ships with the prompt.
const palette = design
	.split('\n')
	.filter((line) => line.startsWith('| ') && line.includes('| #'))
	.map((line) => {
		const [, name, hex] = line.split('|').map((column) => column.trim());
		return {name, hex};
	});

function Colors() {
	const t = useText();
	return (
		<article className="card colors">
			<h3 className="row">
				<Sprite name="blocks" />
				{t('Colors', '色彩')}
				<small>
					{t('Click a swatch to copy its hex code', '点击色块复制色值')}
				</small>
			</h3>
			<div className="swatch-grid">
				{palette.map(({name, hex}) => (
					<CopyButton
						key={hex}
						text={hex}
						label={t(
							'Copy ' + name + ' ' + hex,
							'复制' + (colorNames[name] ?? name) + ' ' + hex,
						)}
					>
						<span className="chip" style={{background: hex}} />
						<strong>{t(name, colorNames[name] ?? name)}</strong>
						<code>{hex}</code>
					</CopyButton>
				))}
			</div>
		</article>
	);
}

function Principle({
	title,
	icon,
	description,
	children,
}: {
	title: string;
	icon: ComponentProps<typeof Sprite>['name'];
	description: string;
	children: ReactNode;
}) {
	return (
		<article className="card principle">
			<h3 className="row">
				<Sprite name={icon} />
				{title}
			</h3>
			<div className="specimen">{children}</div>
			<p>{description}</p>
		</article>
	);
}

function Motion() {
	const t = useText();
	const [pressed, setPressed] = useState(false);
	return (
		<div className="row motion-sample">
			<button
				type="button"
				className="button primary"
				aria-pressed={pressed}
				onClick={() => {
					setPressed(!pressed);
				}}
			>
				<Pointer size={17} />
				{pressed ? t('Pressed', '按下') : t('Press me', '按一下')}
			</button>
			<span className="row">
				<ArrowDown size={15} />
				{pressed ? '0' : '2'} px {t('shadow', '阴影')}
			</span>
		</div>
	);
}

export function Foundations() {
	const t = useText();
	return (
		<section className="wrap gallery foundations">
			<div className="row toolbar">
				<h2 className="row">
					<Sprite name="pencil" />
					{t('Foundations', '设计基础')}
				</h2>
			</div>
			<div className="grid">
				<Colors />
				<Principle
					title={t('Typography', '字体')}
					icon="pencil"
					description={t(
						'Slant Jersey 10 brand lettering 8° to the right and add a hard pink shadow. Use system sans for labels and tabular digits for live values.',
						'品牌字用 Jersey 10，右倾 8°，配粉色硬阴影。标签用系统无衬线字体，动态数值用等宽数字。',
					)}
				>
					<div className="type-sample">
						<div>LitoMore</div>
						<strong>
							{t('Panel heading', '面板标题')} <small>18</small>
						</strong>
						<span>
							{t('Interface label', '界面标签')} <small>14</small>
						</span>
					</div>
				</Principle>
				<Principle
					title={t('Borders & shadows', '边框与阴影')}
					icon="window"
					description={t(
						'Outline in 2 px ink. Round controls by 6 px and panels by 10 px. Offset shadows equally on both axes with no blur.',
						'使用 2 px 深紫描边。控件圆角 6 px，面板圆角 10 px。阴影沿两个方向等距偏移，不加模糊。',
					)}
				>
					<div className="row depth-sample">
						<span>
							{t('Control', '控件')}
							<small>2 px</small>
						</span>
						<span>
							{t('Panel', '面板')}
							<small>4 px</small>
						</span>
					</div>
				</Principle>
				<Principle
					title={t('Spacing', '间距')}
					icon="slider"
					description={t(
						'Start with a 4 px step. Allow 8 px between an icon and a label, 12 px between actions and 24 px between groups.',
						'以 4 px 为步长。图标与文字间隔 8 px，操作之间留 12 px，分组之间留 24 px。',
					)}
				>
					<div className="space-sample">
						{[4, 8, 12, 16, 24].map((value) => (
							<span key={value}>
								<i style={{height: value * 3}} />
								{value}
							</span>
						))}
					</div>
				</Principle>
				<Principle
					title={t('Motion & states', '动效与状态')}
					icon="toggle"
					description={t(
						'Lift by 1 px on hover. Press into the shadow and release to return. Try tabbing to the button to see keyboard focus.',
						'悬停时上浮 1 px，按下时移入阴影。试试用 Tab 键聚焦按钮，查看焦点轮廓。',
					)}
				>
					<Motion />
				</Principle>
				<Principle
					title={t('Pixel art', '像素画')}
					icon="cat"
					description={t(
						'Build stepped edges on a square grid. Use flat fills and a small white glint. Scale with nearest-neighbor sampling.',
						'在方格上绘制阶梯状轮廓，使用纯色填充和小块白色高光。缩放时使用最近邻采样。',
					)}
				>
					<div className="row pixel-sample">
						<img src={star} alt="" width="36" />
						<img src={speech} alt="" width="84" />
						<img src={heart} alt="" width="48" />
					</div>
				</Principle>
				<Principle
					title={t('Layout', '布局')}
					icon="blocks"
					description={t(
						'Group related tasks under pastel title bars. Stack panels in reading order when space gets tight.',
						'用浅色标题栏组织相关任务。屏幕变窄时，按阅读顺序上下排列面板。',
					)}
				>
					<div className="row layout-sample" aria-hidden="true">
						<div>
							<i />
							<i />
						</div>
						<span>→</span>
						<div>
							<i />
							<i />
						</div>
					</div>
				</Principle>
			</div>
		</section>
	);
}
