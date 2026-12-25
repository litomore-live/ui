import {useEffect, useRef, useState, type ReactNode} from 'react';
import {Check, Copy, X} from 'lucide-react';
import {useText} from './language.tsx';

export function CopyButton({
	text,
	primary = false,
	label,
	children,
}: {
	text: string;
	primary?: boolean;
	label?: string;
	children?: ReactNode;
}) {
	const t = useText();
	const [state, setState] = useState('ready');
	const manualRef = useRef<HTMLDialogElement>(null);
	useEffect(() => {
		if (state === 'manual') {
			manualRef.current?.showModal();
			manualRef.current?.querySelector('textarea')?.select();
			return;
		}

		if (state === 'ready') {
			return;
		}

		const timer = setTimeout(() => {
			setState('ready');
		}, 2000);
		return () => {
			clearTimeout(timer);
		};
	}, [state]);
	async function copy() {
		try {
			await navigator.clipboard.writeText(text);
			setState('copied');
		} catch {
			setState('manual');
		}
	}

	return (
		<>
			<button
				type="button"
				className={
					children === undefined
						? primary
							? 'button primary'
							: 'row copy'
						: 'swatch'
				}
				aria-label={state === 'copied' ? t('Copied!', '已复制') : label}
				aria-live="polite"
				onClick={() => {
					void copy();
				}}
			>
				{children === undefined ? (
					<span className="copy-label">
						<span className="row" aria-hidden={state === 'copied'}>
							<Copy size={primary ? 17 : 15} />
							{label ?? t('Copy prompt', '复制提示词')}
						</span>
						{state === 'copied' && (
							<span className="row">
								<Check size={primary ? 17 : 15} />
								{t('Copied!', '已复制')}
							</span>
						)}
					</span>
				) : (
					<>
						{children}
						{state === 'copied' ? <Check size={17} /> : <Copy size={15} />}
					</>
				)}
			</button>
			{state === 'manual' && (
				<dialog
					ref={manualRef}
					aria-label={t('Copy manually', '手动复制')}
					onClose={() => {
						setState('ready');
					}}
				>
					<div className="row dialog-bar">
						<strong>{t('Select and copy the text', '请手动复制文本')}</strong>
						<button
							className="icon-button"
							type="button"
							aria-label={t('Close', '关闭')}
							onClick={() => {
								manualRef.current?.close();
							}}
						>
							<X size={20} />
						</button>
					</div>
					<textarea
						readOnly
						aria-label={t('Text to copy', '要复制的文本')}
						rows={10}
						value={text}
					/>
				</dialog>
			)}
		</>
	);
}
