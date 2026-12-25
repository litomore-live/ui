import {useEffect, useId, useRef, type ReactNode} from 'react';
import {X} from 'lucide-react';
import {useText} from './language.tsx';

export function Dialog({
	title,
	onClose,
	children,
}: {
	title: string;
	onClose: (result: string) => void;
	children: ReactNode;
}) {
	const t = useText();
	const titleId = useId();
	const dialogRef = useRef<HTMLDialogElement>(null);
	useEffect(() => {
		dialogRef.current?.showModal();
	}, []);
	return (
		<dialog
			ref={dialogRef}
			aria-labelledby={titleId}
			onClose={(event) => {
				if (event.target === event.currentTarget) {
					onClose(event.currentTarget.returnValue);
				}
			}}
		>
			<div className="row dialog-bar">
				<h2 id={titleId}>{title}</h2>
				<button
					type="button"
					className="icon-button"
					aria-label={t('Close', '关闭')}
					onClick={() => {
						dialogRef.current?.close();
					}}
				>
					<X size={20} />
				</button>
			</div>
			{children}
		</dialog>
	);
}
