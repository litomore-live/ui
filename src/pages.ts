import {sections, type Section} from './catalog.ts';

export type Page = {section: Section; isChinese: boolean};
export const navigation = Object.keys(sections) as Section[];

export function pagePath(section: Section, isChinese: boolean) {
	return (
		import.meta.env.BASE_URL +
		(isChinese ? 'zh-cn/' : '') +
		(section === 'components' ? '' : section + '/')
	);
}

export const pages = navigation.flatMap((section) =>
	[false, true].map((isChinese) => ({
		section,
		isChinese,
		path: pagePath(section, isChinese),
	})),
);

export function pageTitle({section, isChinese}: Page) {
	const name =
		section === 'components'
			? ['Pixel UI Components & Design Prompts', '像素风 UI 组件与设计提示词']
			: sections[section];
	return name[isChinese ? 1 : 0] + ' | LitoMore Live UI';
}
