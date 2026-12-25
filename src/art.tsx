export function BrandIcon() {
	return (
		<svg viewBox="0 0 30 28" shapeRendering="crispEdges" aria-hidden="true">
			<path
				fill="currentColor"
				d="M3 2h24v3h3v15h-3v3H13l-6 5v-5H3v-3H0V5h3z"
			/>
			<path fill="#bfa4ff" d="M3 5h24v14H11l-2 2v-2H3z" />
			<path fill="#fff" d="M4 6h21v2H4z" />
			<path fill="currentColor" d="M7 10h3v4H7zm12 0h3v4h-3zm-8 4h7v2h-7z" />
		</svg>
	);
}

export function GitHubMark() {
	return (
		<svg
			width="21"
			height="21"
			viewBox="0 0 24 24"
			fill="currentColor"
			aria-hidden="true"
		>
			<path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.17 1.73 1.17 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.29-5.13-1.25-5.13-5.55 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.61 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.7.12 2.98.72.79 1.15 1.79 1.15 3.02 0 4.31-2.64 5.26-5.15 5.54.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
		</svg>
	);
}

const sprites = {
	blocks: (
		<>
			<path d="M1 1h8v8H1zM11 1h8v8h-8zM1 11h8v8H1zM11 11h8v8h-8z" />
			<path fill="#bc94ff" d="M3 3h4v4H3z" />
			<path fill="#ff92c4" d="M13 3h4v4h-4z" />
			<path fill="#95ebd5" d="M3 13h4v4H3z" />
			<path fill="#ffdf72" d="M13 13h4v4h-4z" />
		</>
	),
	window: (
		<>
			<path d="M1 2h18v16H1z" />
			<path fill="#aeefdc" d="M3 4h14v2H3z" />
			<path fill="white" d="M3 8h14v8H3z" />
			<path fill="#b593fa" d="M5 10h10v2H5zm0 3h6v2H5z" />
		</>
	),
	toggle: (
		<>
			<path d="M4 4h12v2h2v2h2v5h-2v2h-2v2H4v-2H2v-2H0V8h2V6h2z" />
			<path fill="#ff95c8" d="M4 6h12v2h2v5h-2v2H4v-2H2V8h2z" />
			<path d="M10 7h6v7h-6z" />
			<path fill="white" d="M11 8h4v5h-4z" />
		</>
	),
	tag: (
		<>
			<path d="M1 1h10v2h2v2h2v2h2v2h2v3h-2v2h-2v2h-2v2h-2v2H8v-2H6v-2H4v-2H2v-2H1z" />
			<path
				fill="#84e9cc"
				d="M3 3h7v2h2v2h2v2h2v3h-2v2h-2v2H9v-1H7v-2H5v-2H3z"
			/>
			<path d="M5 5h3v3H5z" />
		</>
	),
	pencil: (
		<>
			<path d="M1 13h2v-2h2V9h2V7h2V5h2V3h2V1h3v2h2v2h2v3h-2v2h-2v2h-2v2h-2v2h-2v2H8v1H1z" />
			<path
				fill="#ffdc6e"
				d="M5 13h2v-2h2V9h2V7h2v2h2v1h-2v2h-2v2H9v2H7v-2H5z"
			/>
			<path fill="#ff8bc1" d="M13 5h3v2h1v1h-2V7h-2z" />
			<path fill="white" d="M3 15h2v2H3z" />
		</>
	),
	slider: (
		<>
			<path d="M1 5h3V2h7v3h8v2h-8v3H4V7H1zm0 8h8v-3h7v3h3v2h-3v3H9v-3H1z" />
			<path fill="#b897ff" d="M6 4h3v4H6z" />
			<path fill="#ff98c5" d="M11 12h3v4h-3z" />
		</>
	),
	cat: (
		<>
			<path d="M1 2h3v2h3v1h6V4h3V2h3v8h1v6h-2v2H2v-2H0v-6h1z" />
			<path fill="#ffadc9" d="M3 5h1v1h3v1h6V6h3V5h1v6h1v5H2v-5h1z" />
			<path fill="white" d="M6 13h8v3H6z" />
			<path d="M5 10h2v3H5zm8 0h2v3h-2zm-4 3h2v2H9z" />
		</>
	),
	check: (
		<>
			<path d="M1 1h18v18H1z" />
			<path fill="#a0f6e5" d="M3 3h14v14H3z" />
			<path d="M5 9h2v2h2V9h2V7h2V5h2v4h-2v2h-2v2H9v2H7v-2H5z" />
		</>
	),
	bell: (
		<>
			<path d="M8 1h4v2h3v2h2v7h2v4h-7v2H8v-2H1v-4h2V5h2V3h3z" />
			<path fill="#ffe070" d="M7 5h6v2h2v6h2v1H3v-1h2V7h2z" />
			<path fill="white" d="M7 7h2v4H7z" />
		</>
	),
};

export function Sprite({name}: {name: keyof typeof sprites}) {
	return (
		<svg
			viewBox="0 0 20 20"
			width="22"
			height="22"
			fill="currentColor"
			shapeRendering="crispEdges"
			aria-hidden="true"
		>
			{sprites[name]}
		</svg>
	);
}
