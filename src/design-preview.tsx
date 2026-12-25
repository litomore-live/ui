import {type ReactNode} from 'react';
import Markdown from 'markdown-to-jsx';
import {Download} from 'lucide-react';
import design from '../DESIGN.md?raw';
import designUrl from '../DESIGN.md?url';
import {CopyButton} from './copy-button.tsx';
import {useText} from './language.tsx';

function GuideCell({children}: {children: ReactNode}) {
	const value: unknown = Array.isArray(children) ? children[0] : children;
	const isColor =
		typeof value === 'string' && value.startsWith('#') && value.length === 7;
	return (
		<td>
			{isColor ? (
				<code>
					<i aria-hidden="true" style={{backgroundColor: value}} />
					{value}
				</code>
			) : (
				children
			)}
		</td>
	);
}

export function DesignPreview() {
	const t = useText();
	return (
		<>
			<article className="detail-content design-preview" lang="en">
				<Markdown
					options={{
						overrides: {
							h1: {component: 'h3'},
							h2: {component: 'h4'},
							td: GuideCell,
						},
					}}
				>
					{design}
				</Markdown>
			</article>
			<div className="row dialog-footer">
				<a className="button" href={designUrl} download="DESIGN.md">
					<Download size={17} />
					{t('Download', '下载')}
				</a>
				<CopyButton
					primary
					text={design}
					label={t('Copy Markdown', '复制 Markdown')}
				/>
			</div>
		</>
	);
}
