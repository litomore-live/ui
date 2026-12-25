import {useId, useState} from 'react';
import {Heart, RotateCcw} from 'lucide-react';
import heart from '../artwork/heart.svg';
import {useText} from './language.tsx';

const fills = {primary: '#C5A6FF', secondary: '#FFFFFF', accent: '#FFB9D4'};
const sizes = {
	small: {height: 34, padding: 12, font: 13, icon: 16},
	medium: {height: 42, padding: 16, font: 14, icon: 18},
	large: {height: 50, padding: 20, font: 16, icon: 22},
};

export type ButtonOptions = {
	variant: keyof typeof fills;
	size: keyof typeof sizes;
	icon: 'none' | 'leading' | 'only';
	disabled: boolean;
};

export const defaultButton: ButtonOptions = {
	variant: 'primary',
	size: 'medium',
	icon: 'leading',
	disabled: false,
};

export function buttonPrompt(
	{variant, size, icon, disabled}: ButtonOptions,
	rules: string,
) {
	const metrics = sizes[size];
	const content = {
		only: `Make it square and center a ${metrics.icon}-unit icon. Preserve the label as its accessible name.`,
		none: 'Use text alone without an icon.',
		leading: `Place an action-specific ${metrics.icon}-unit icon before the label with an 8-unit gap.`,
	};
	return [
		`Apply the LitoMore Live ${variant} style to one button. Use a ${fills[variant]} fill and the ${size} size (${metrics.height} logical units high).`,
		content[icon],
		...(icon === 'only'
			? []
			: [
					`Use ${metrics.padding} units of horizontal padding and a ${metrics.font}-unit label.`,
				]),
		disabled
			? 'Show the disabled state. Preserve the conditions that enable the action.'
			: 'Show the enabled appearance when the action is available.',
		'',
		rules,
	].join('\n');
}

function Choices<Value extends string>({
	label,
	options,
	value,
	choose,
}: {
	label: string;
	options: Array<[Value, string]>;
	value: Value;
	choose: (option: Value) => void;
}) {
	const groupId = useId();
	return (
		<div className="choice-row" role="radiogroup" aria-label={label}>
			<span>{label}</span>
			<div className="choices">
				{options.map(([option, title]) => (
					<label key={option}>
						<input
							type="radio"
							name={groupId}
							value={option}
							checked={value === option}
							onChange={() => {
								choose(option);
							}}
						/>
						<span>{title}</span>
					</label>
				))}
			</div>
		</div>
	);
}

export function ButtonPlayground({
	options,
	change,
}: {
	options: ButtonOptions;
	change: (options: ButtonOptions) => void;
}) {
	const t = useText();
	const [liked, setLiked] = useState(false);
	const {variant, size, icon, disabled} = options;
	const metrics = sizes[size];
	const label = t('Like', '喜欢');
	return (
		<div className="playground">
			<div className="play-stage">
				<button
					type="button"
					className="button sample-button"
					aria-pressed={liked}
					aria-label={label}
					disabled={disabled}
					style={{
						backgroundColor: fills[variant],
						minHeight: metrics.height,
						width: icon === 'only' ? metrics.height : undefined,
						paddingInline: icon === 'only' ? 0 : metrics.padding,
						fontSize: metrics.font,
					}}
					onClick={() => {
						setLiked(!liked);
					}}
				>
					{icon !== 'none' &&
						(liked ? (
							<Heart size={metrics.icon} fill="#ec488c" />
						) : (
							<img src={heart} width={metrics.icon} alt="" />
						))}
					{icon !== 'only' && (liked ? t('Liked', '已喜欢') : label)}
				</button>
			</div>
			<Choices<ButtonOptions['variant']>
				label={t('Variant', '样式')}
				options={[
					['primary', t('Primary', '主要')],
					['secondary', t('Secondary', '次要')],
					['accent', t('Accent', '强调')],
				]}
				value={variant}
				choose={(value) => {
					change({...options, variant: value});
				}}
			/>
			<Choices<ButtonOptions['size']>
				label={t('Size', '尺寸')}
				options={[
					['small', t('Small', '小')],
					['medium', t('Medium', '中')],
					['large', t('Large', '大')],
				]}
				value={size}
				choose={(value) => {
					change({...options, size: value});
				}}
			/>
			<Choices<ButtonOptions['icon']>
				label={t('Icon', '图标')}
				options={[
					['none', t('None', '无图标')],
					['leading', t('Leading', '左侧图标')],
					['only', t('Icon only', '仅图标')],
				]}
				value={icon}
				choose={(value) => {
					change({...options, icon: value});
				}}
			/>
			<div className="row play-actions">
				<label className="row">
					{t('Disabled', '禁用')}
					<input
						type="checkbox"
						role="switch"
						className="switch"
						checked={disabled}
						onChange={(event) => {
							change({...options, disabled: event.target.checked});
						}}
					/>
				</label>
				<button
					type="button"
					className="row link"
					onClick={() => {
						change(defaultButton);
						setLiked(false);
					}}
				>
					<RotateCcw size={15} />
					{t('Reset', '重置')}
				</button>
			</div>
		</div>
	);
}
