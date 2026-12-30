import {useRef, useState, type ReactNode} from 'react';
import {
	Bell,
	Check,
	ChevronRight,
	CircleCheck,
	Heart,
	Pause,
	Play,
	Plus,
	Send,
	Star,
	UserRound,
	Volume2,
	VolumeX,
	X,
} from 'lucide-react';
import heart from '../artwork/heart.svg';
import {Sprite} from './art.tsx';
import {Dialog} from './dialog.tsx';
import {useText} from './language.tsx';
import portrait from './assets/streamer.webp';
import listener from './assets/listener.svg';
import radio from './assets/radio.svg';
import speech from './assets/speech.svg';

export function Buttons() {
	const t = useText();
	const [running, setRunning] = useState(false);
	const [favorite, setFavorite] = useState(false);
	const Icon = running ? Pause : Play;

	return (
		<div className="row buttons">
			<button
				type="button"
				className="button primary"
				onClick={() => {
					setRunning(!running);
				}}
			>
				<Icon size={16} fill="currentColor" />
				{running ? t('Pause', '暂停') : t('Start', '开始')}
			</button>
			<button
				type="button"
				className="button"
				onClick={() => {
					setRunning(false);
					setFavorite(false);
				}}
			>
				{t('Reset', '重置')}
			</button>
			<button
				type="button"
				className="button favorite"
				aria-label={t('Favorite', '收藏')}
				aria-pressed={favorite}
				onClick={() => {
					setFavorite(!favorite);
				}}
			>
				{favorite ? (
					<Heart fill="#e83486" size={21} />
				) : (
					<img src={heart} width="20" alt="" />
				)}
			</button>
		</div>
	);
}

function Switch({
	children,
	checked,
	onChange,
}: {
	children: ReactNode;
	checked: boolean;
	onChange: (isChecked: boolean) => void;
}) {
	return (
		<label className="row option">
			{children}
			<input
				className="switch"
				type="checkbox"
				role="switch"
				checked={checked}
				onChange={(event) => {
					onChange(event.target.checked);
				}}
			/>
		</label>
	);
}

export function Switches() {
	const t = useText();
	const [sound, setSound] = useState(true);
	const [notifications, setNotifications] = useState(false);
	return (
		<div className="stack switches">
			<Switch checked={sound} onChange={setSound}>
				{sound ? <Volume2 /> : <VolumeX />}
				{t('Sound effects', '音效')}
			</Switch>
			<Switch checked={notifications} onChange={setNotifications}>
				<Bell />
				{t('Notifications', '通知')}
			</Switch>
		</div>
	);
}

function Live() {
	return (
		<span className="row badge live">
			<i />
			LIVE
		</span>
	);
}

export function Badges() {
	const t = useText();
	return (
		<div className="row badges">
			<Live />
			<span className="row badge online">
				<Check />
				{t('Online', '在线')}
			</span>
			<span className="row badge pro">
				<Star fill="#ffb53d" />
				{t('Pro', '专业版')}
			</span>
			<span className="row badge new">{t('New', '新品')}</span>
		</div>
	);
}

export function TextField() {
	const t = useText();
	const [name, setName] = useState('');
	return (
		<label className="field">
			<span className="row">
				{t('Display name', '显示名称')}
				<small>{name.length}/24</small>
			</span>
			<span className="row text-box">
				<UserRound />
				<input
					value={name}
					maxLength={24}
					placeholder={t('Enter your name', '输入你的名字')}
					onChange={(event) => {
						setName(event.target.value);
					}}
				/>
			</span>
		</label>
	);
}

function Volume({
	value,
	onChange,
	disabled = false,
}: {
	value: number;
	onChange: (volume: number) => void;
	disabled?: boolean;
}) {
	const t = useText();
	return (
		<label className="field volume">
			<span className="row">
				{value === 0 || disabled ? <VolumeX /> : <Volume2 />}
				{t('Volume', '音量')}
				<b>{value}%</b>
			</span>
			<input
				type="range"
				min="0"
				max="100"
				value={value}
				aria-valuetext={value + '%'}
				disabled={disabled}
				style={{
					backgroundImage:
						'linear-gradient(to right, var(--purple) ' +
						value +
						'%, #f3ecfc ' +
						value +
						'%)',
				}}
				onChange={(event) => {
					onChange(event.target.valueAsNumber);
				}}
			/>
		</label>
	);
}

export function Slider() {
	const [volume, setVolume] = useState(65);
	return <Volume value={volume} onChange={setVolume} />;
}

export function Avatars() {
	const t = useText();
	return (
		<div className="row avatars">
			<span className="avatar present">
				<img src={portrait} alt={t('LitoMore, online', 'LitoMore，在线')} />
			</span>
			<span className="avatar">
				<img src={listener} alt={t('Headphone cat', '耳机猫')} />
			</span>
			<span className="avatar">
				<img src={speech} alt={t('Heart bubble', '爱心气泡')} />
			</span>
			<span className="avatar">
				<img src={radio} alt={t('Radio', '收音机')} />
			</span>
		</div>
	);
}

export function Checkboxes() {
	const t = useText();
	return (
		<div
			className="row checks"
			role="group"
			aria-label={t('Event types', '事件类型')}
		>
			{[t('Chat', '聊天'), t('Follows', '关注'), t('Gifts', '礼物')].map(
				(label, index) => (
					<label key={label} className="row">
						<input type="checkbox" defaultChecked={index !== 1} />
						{label}
					</label>
				),
			)}
		</div>
	);
}

export function Progress() {
	const t = useText();
	const [xp, setXp] = useState(360);
	const level = Math.floor(xp / 100);
	const points = xp % 100;
	return (
		<div className="field level">
			<span className="row">
				<span aria-live="polite">
					{t('Level', '等级')} {level}
				</span>
				<small>{points} / 100 XP</small>
			</span>
			<div
				role="progressbar"
				aria-label={t('Experience', '经验值')}
				aria-valuenow={points}
				className="meter"
			>
				<div style={{width: points + '%'}} />
			</div>
			<button
				type="button"
				className="row link"
				onClick={() => {
					setXp(xp + 10);
				}}
			>
				<Plus size={15} />
				{t('Add 10 XP', '增加 10 XP')}
			</button>
		</div>
	);
}

export function Notice() {
	const t = useText();
	const [open, setOpen] = useState(true);
	return (
		<div className={open ? 'row notice' : 'row'}>
			<span role="status">
				{open && (
					<span className="row">
						<CircleCheck />
						{t('Settings saved', '设置已保存')}
					</span>
				)}
			</span>
			<button
				type="button"
				className={open ? 'icon-button' : 'button'}
				aria-label={open ? t('Dismiss', '关闭') : undefined}
				onClick={() => {
					setOpen(!open);
				}}
			>
				{open ? <X /> : t('Show notice', '显示通知')}
			</button>
		</div>
	);
}

export function Icons() {
	const t = useText();
	return (
		<div
			className="icons"
			role="img"
			aria-label={t(
				'Pixel icons of a window, switch, pencil, tag, cat, sliders, checkbox and bell',
				'窗口、开关、铅笔、标签、猫、滑块、复选框和铃铛的像素图标',
			)}
		>
			<Sprite name="window" />
			<Sprite name="toggle" />
			<Sprite name="pencil" />
			<Sprite name="tag" />
			<Sprite name="cat" />
			<Sprite name="slider" />
			<Sprite name="check" />
			<Sprite name="bell" />
		</div>
	);
}

export function Chat() {
	const t = useText();
	const [messages, setMessages] = useState<Array<{id: string; text: string}>>(
		[],
	);
	const [draft, setDraft] = useState('');
	const composerRef = useRef<HTMLInputElement>(null);
	const history = [
		{
			id: 'host',
			avatar: portrait,
			author: 'LitoMore',
			text: t('Welcome to the stream!', '欢迎来到直播间！'),
		},
		{
			id: 'viewer',
			avatar: listener,
			author: 'Mochi',
			text: t('Love the new stickers!', '好喜欢新贴纸！'),
		},
		...messages.map(({text, id}) => ({
			id,
			avatar: speech,
			author: t('You', '你'),
			text,
		})),
	].slice(-3);
	return (
		<div className="scene">
			<div className="row">
				<Live />
				{t('Stream chat', '直播聊天')}
			</div>
			<div role="log" aria-label={t('Messages', '消息')}>
				{history.map(({avatar, author, text, id}) => (
					<div key={id} className="row message">
						<span className="avatar">
							<img src={avatar} alt="" />
						</span>
						<span>
							<b>{author}</b> {text}
						</span>
					</div>
				))}
			</div>
			<form
				className="row"
				onSubmit={(event) => {
					event.preventDefault();
					if (draft.trim().length === 0) {
						return;
					}

					setMessages([
						...messages.slice(-2),
						{id: crypto.randomUUID(), text: draft.trim()},
					]);
					setDraft('');
					composerRef.current?.focus();
				}}
			>
				<span className="text-box">
					<input
						ref={composerRef}
						value={draft}
						aria-label={t('Message', '消息')}
						maxLength={80}
						placeholder={t('Say hello…', '打个招呼…')}
						onChange={(event) => {
							setDraft(event.target.value);
						}}
					/>
				</span>
				<button
					type="submit"
					className="button primary"
					disabled={draft.trim().length === 0}
				>
					<Send />
					{t('Send', '发送')}
				</button>
			</form>
		</div>
	);
}

export function Mixer() {
	const t = useText();
	const [saved, setSaved] = useState({mic: false, audio: true, volume: 65});
	const [settings, setSettings] = useState(saved);

	const isChanged =
		settings.mic !== saved.mic ||
		settings.audio !== saved.audio ||
		settings.volume !== saved.volume;
	return (
		<div className="scene">
			<div className="row">
				<img src={radio} width="48" alt="" />
				{t('Voice chat', '语音聊天')}
			</div>
			<Switch
				checked={settings.mic}
				onChange={(mic) => {
					setSettings({...settings, mic});
				}}
			>
				{t('Microphone', '麦克风')}
			</Switch>
			<Switch
				checked={settings.audio}
				onChange={(audio) => {
					setSettings({...settings, audio});
				}}
			>
				{t('Chat audio', '聊天声音')}
			</Switch>
			<Volume
				value={settings.volume}
				disabled={!settings.audio}
				onChange={(volume) => {
					setSettings({...settings, volume});
				}}
			/>
			<div className="row save">
				<small role="status">
					{isChanged ? t('Unsaved changes', '未保存') : t('Saved', '已保存')}
				</small>
				<button
					type="button"
					className="button"
					disabled={!isChanged}
					onClick={() => {
						setSettings(saved);
					}}
				>
					{t('Reset', '重置')}
				</button>
				<button
					type="button"
					className="button primary"
					disabled={!isChanged}
					onClick={() => {
						setSaved(settings);
					}}
				>
					{t('Save', '保存')}
					<ChevronRight size={16} />
				</button>
			</div>
		</div>
	);
}

export function DialogExample() {
	const t = useText();
	const [avatar, setAvatar] = useState(listener);
	const [draft, setDraft] = useState<string>();
	const choices = [
		{src: listener, name: t('Headphone cat', '耳机猫')},
		{src: speech, name: t('Heart bubble', '爱心气泡')},
		{src: radio, name: t('Mint radio', '薄荷收音机')},
	];
	return (
		<>
			<button
				type="button"
				className="button primary dialog-trigger"
				aria-haspopup="dialog"
				onClick={() => {
					setDraft(avatar);
				}}
			>
				<img src={avatar} width="32" height="24" alt="" />
				{t('Open dialog', '打开弹窗')}
			</button>
			{draft !== undefined && (
				<Dialog
					title={t('Choose an avatar', '选择头像')}
					onClose={(result) => {
						if (result === 'apply') {
							setAvatar(draft);
						}

						setDraft(undefined);
					}}
				>
					<div
						className="detail-content avatar-options"
						role="radiogroup"
						aria-label={t('Avatar', '头像')}
					>
						{choices.map(({src, name}) => (
							<label key={src}>
								<input
									type="radio"
									name="avatar"
									checked={draft === src}
									onChange={() => {
										setDraft(src);
									}}
								/>
								<img src={src} alt="" width="80" height="56" />
								{name}
							</label>
						))}
					</div>
					<form method="dialog" className="row dialog-footer">
						<button type="submit" value="cancel" className="button">
							{t('Cancel', '取消')}
						</button>
						<button type="submit" value="apply" className="button primary">
							{t('Apply', '应用')}
						</button>
					</form>
				</Dialog>
			)}
		</>
	);
}
