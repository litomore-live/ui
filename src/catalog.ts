import {type ComponentType, type ComponentProps} from 'react';
import design from '../DESIGN.md?raw';
import stickerBase from '../prompts/stickers/base.md?raw';
import heart from '../artwork/heart.svg';
import cursor from '../artwork/cursor.svg';
import {buttonPrompt, defaultButton} from './button-playground.tsx';
import {type Sprite} from './art.tsx';
import {
	Avatars,
	Badges,
	Buttons,
	Chat,
	Checkboxes,
	DialogExample,
	Icons,
	Mixer,
	Notice,
	Progress,
	Slider,
	Switches,
	TextField,
} from './examples.tsx';
import star from './assets/star.svg';
import speech from './assets/speech.svg';
import radio from './assets/radio.svg';
import listener from './assets/listener.svg';

export const sections = {
	foundations: ['Foundations', '设计基础'],
	components: ['Components', '组件'],
	showcase: ['Showcase', '案例展示'],
	stickers: ['Stickers', '贴纸'],
} as const;
export type Section = keyof typeof sections;
export type GallerySection = Exclude<Section, 'foundations'>;
export type Entry = {
	id: string;
	title: [string, string];
	icon?: ComponentProps<typeof Sprite>['name'];
} & ({demo: ComponentType} | {art: string; license: 'MIT' | 'CC0'});

export const catalog: Record<GallerySection, Entry[]> = {
	components: [
		{id: 'buttons', title: ['Buttons', '按钮'], demo: Buttons},
		{
			id: 'switches',
			title: ['Switches', '开关'],
			icon: 'toggle',
			demo: Switches,
		},
		{id: 'badges', title: ['Badges', '徽标'], icon: 'tag', demo: Badges},
		{
			id: 'input',
			title: ['Text input', '文本输入框'],
			icon: 'pencil',
			demo: TextField,
		},
		{id: 'slider', title: ['Slider', '滑块'], icon: 'slider', demo: Slider},
		{id: 'avatars', title: ['Avatars', '头像'], icon: 'cat', demo: Avatars},
		{
			id: 'checkboxes',
			title: ['Checkboxes', '复选框'],
			icon: 'check',
			demo: Checkboxes,
		},
		{
			id: 'progress',
			title: ['Progress bar', '进度条'],
			icon: 'blocks',
			demo: Progress,
		},
		{id: 'notice', title: ['Notice', '提示消息'], icon: 'bell', demo: Notice},
		{
			id: 'dialog',
			title: ['Dialog', '弹窗'],
			icon: 'window',
			demo: DialogExample,
		},
		{
			id: 'icons',
			title: ['Pixel icons', '像素图标'],
			icon: 'blocks',
			demo: Icons,
		},
	],
	showcase: [
		{id: 'chat', title: ['Live chat', '直播间'], icon: 'cat', demo: Chat},
		{
			id: 'mixer',
			title: ['Audio settings', '音频设置'],
			icon: 'slider',
			demo: Mixer,
		},
	],
	stickers: [
		{
			id: 'heart',
			title: ['Pixel heart', '像素爱心'],
			art: heart,
			license: 'CC0',
		},
		{id: 'star', title: ['Sparkle', '闪光星星'], art: star, license: 'MIT'},
		{
			id: 'speech',
			title: ['Heart bubble', '爱心气泡'],
			art: speech,
			license: 'MIT',
		},
		{
			id: 'listener',
			title: ['Headphone cat', '耳机猫'],
			art: listener,
			license: 'MIT',
		},
		{
			id: 'radio',
			title: ['Mint radio', '薄荷收音机'],
			art: radio,
			license: 'MIT',
		},
		{id: 'cursor', title: ['Cursor', '像素指针'], art: cursor, license: 'CC0'},
	],
};

const prompts = import.meta.glob<string>('../prompts/*/*.md', {
	query: '?raw',
	import: 'default',
	eager: true,
});
export function promptFor(
	section: GallerySection,
	id: string,
	button = defaultButton,
) {
	const folder = section === 'showcase' ? 'use-cases' : section;
	const recipe = prompts['../prompts/' + folder + '/' + id + '.md'];
	if (recipe === undefined || recipe.trim() === '') {
		throw new Error('Missing prompt for ' + id);
	}

	if (section === 'components') {
		return id === 'buttons'
			? buttonPrompt(button, recipe.trim())
			: recipe.trim();
	}

	const foundation = section === 'stickers' ? stickerBase : design;
	return recipe.trim() + '\n\n' + foundation.trim();
}
