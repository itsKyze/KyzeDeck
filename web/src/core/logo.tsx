import { useMemo } from "preact/hooks";
import "../styles/logo.css";

let count = 0;

export function Logo({ size = 28, intro, busy, class: extra }: { size?: number; intro?: boolean; busy?: boolean; class?: string }) {
	const id = useMemo(() => `lg${++count}`, []);
	const classes = ["logo", intro && "intro", busy && "busy", extra].filter(Boolean).join(" ");
	return (
		<svg class={classes} width={size} height={size} viewBox="0 0 320 320" aria-hidden="true">
			<defs>
				<linearGradient id={`${id}b`} x1="0" y1="0" x2="0.16" y2="1">
					<stop offset="0" stop-color="#3b3f46" />
					<stop offset="1" stop-color="#292c33" />
				</linearGradient>
				<linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stop-color="#1d2026" />
					<stop offset="1" stop-color="#252830" />
				</linearGradient>
				<linearGradient id={`${id}r`} x1="0" y1="0" x2="0.1" y2="1">
					<stop offset="0" stop-color="#de3347" />
					<stop offset="1" stop-color="#c42233" />
				</linearGradient>
				<linearGradient id={`${id}s`} x1="0" y1="0" x2="0.15" y2="1">
					<stop offset="0" stop-color="#9699a5" />
					<stop offset="1" stop-color="#7c808d" />
				</linearGradient>
				<linearGradient id={`${id}c`} x1="0" y1="0" x2="0.1" y2="1">
					<stop offset="0" stop-color="#f95755" />
					<stop offset="1" stop-color="#e54240" />
				</linearGradient>
				<linearGradient id={`${id}e`} x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stop-color="#fff" stop-opacity=".35" />
					<stop offset="1" stop-color="#fff" stop-opacity=".04" />
				</linearGradient>
				<linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="0">
					<stop offset="0" stop-color="#fff" stop-opacity="0" />
					<stop offset="0.5" stop-color="#fff" stop-opacity=".16" />
					<stop offset="1" stop-color="#fff" stop-opacity="0" />
				</linearGradient>
				<clipPath id={`${id}p`}>
					<rect x="8" y="8" width="304" height="304" rx="65" />
				</clipPath>
			</defs>
			<rect class="lg-plate" x="8" y="8" width="304" height="304" rx="65" fill={`url(#${id}b)`} stroke={`url(#${id}e)`} stroke-width="1.2" />
			<rect class="lg-plate" x="34" y="34" width="252" height="252" rx="46" fill={`url(#${id}w)`} stroke="#ffffff" stroke-opacity="0.06" stroke-width="1.2" />
			<g class="lg-keys" stroke={`url(#${id}e)`} stroke-width="1.2">
				<g class="lg-key" style={{ "--i": 0, "--dx": "74px", "--dy": "0px" }}>
					<rect x="52" y="54" width="68" height="212" rx="22" fill="#5e626d" stroke="none" />
					<rect x="52" y="51" width="68" height="207" rx="22" fill={`url(#${id}s)`} />
					<rect x="82" y="88" width="8" height="132" rx="4" fill="#1e2127" opacity="0.4" stroke="none" />
					<rect x="82" y="144" width="8" height="76" rx="4" fill="#ffffff" opacity="0.5" stroke="none" />
					<circle cx="86" cy="144" r="10.5" fill="#ffffff" opacity="0.92" stroke="none" />
				</g>
				<g class="lg-key" style={{ "--i": 1, "--dx": "-38px", "--dy": "60px" }}>
					<path d="M 206 54 L 245 54 Q 265 54 254 71 L 212 135 Q 202 151 183 151 L 152 151 Q 133 151 144 134 L 187 70 Q 196 54 206 54 Z" fill="#991a28" stroke="none" />
					<path d="M 206 51 L 245 51 Q 265 51 254 68 L 212 132 Q 202 148 183 148 L 152 148 Q 133 148 144 131 L 187 67 Q 196 51 206 51 Z" fill={`url(#${id}r)`} />
				</g>
				<g class="lg-key" style={{ "--i": 2, "--dx": "-38px", "--dy": "-60px" }}>
					<path d="M 152 171 L 183 171 Q 202 171 212 187 L 254 251 Q 265 268 245 268 L 206 268 Q 196 268 187 252 L 144 188 Q 133 171 152 171 Z" fill="#b42c2a" stroke="none" />
					<path d="M 152 167 L 183 167 Q 202 167 212 183 L 254 247 Q 265 264 245 264 L 206 264 Q 196 264 187 248 L 144 184 Q 133 167 152 167 Z" fill={`url(#${id}c)`} />
				</g>
				<g class="lg-key" style={{ "--i": 3, "--dx": "-87px", "--dy": "0px" }}>
					<circle cx="247" cy="160" r="19" fill="#5e626d" stroke="none" />
					<circle cx="247" cy="158" r="19" fill={`url(#${id}s)`} />
					<circle cx="247" cy="158" r="6" fill="#ffffff" opacity="0.78" stroke="none" />
				</g>
			</g>
			{intro && (
				<g clip-path={`url(#${id}p)`}>
					<rect class="lg-sheen" x="-200" y="-40" width="160" height="400" fill={`url(#${id}g)`} />
				</g>
			)}
		</svg>
	);
}

export function Boot({ text }: { text: string }) {
	return (
		<div class="boot" role="status">
			<Logo size={112} intro busy />
			<p class="boot-text">{text}</p>
		</div>
	);
}
