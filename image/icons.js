/* ─────────────────────────────────────────────────────────────────────────
   Unified line-style icon set, drawn as inline SVG strings.
   One visual language for every platform: 1.6px stroke, rounded joins,
   22x22 viewbox, no fills except small dot accents — so the whole grid
   reads as one designed system instead of seven mismatched logos.
   ───────────────────────────────────────────────────────────────────────── */

export const ICONS = {
	telegram: `
		<svg viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path d="M3 11.4 18.2 4.6c.7-.32 1.46.25 1.27 1L16.8 17.4c-.16.66-.97.93-1.5.48l-3.9-3.3-2.27 2.2c-.4.4-1.08.16-1.14-.4l-.4-3.7L3 11.4Z"
				stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
			<path d="M7.6 12.7 16.9 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
		</svg>`,

	instagram: `
		<svg viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
			<rect x="3.2" y="3.2" width="15.6" height="15.6" rx="5" stroke="currentColor" stroke-width="1.6"/>
			<circle cx="11" cy="11" r="3.6" stroke="currentColor" stroke-width="1.6"/>
			<circle cx="15.4" cy="6.6" r="1" fill="currentColor"/>
		</svg>`,

	viber: `
		<svg viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path d="M11.1 3.4c4.4 0 7.4 2.5 7.4 6.6 0 3.7-2.4 6.1-6 6.5l-.2 2.3c-.04.5-.66.7-1 .3l-2-2.3c-3.6-.7-5.7-3-5.7-6.8 0-4.1 3-6.6 7.5-6.6Z"
				stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
			<path d="M8.4 9.1c0 2.6 1.6 4.2 3.9 4.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
			<path d="M11.1 6.9c1.9.13 3 1.27 3.15 3.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
		</svg>`,

	youtube: `
		<svg viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
			<rect x="2.6" y="5.6" width="16.8" height="10.8" rx="4" stroke="currentColor" stroke-width="1.6"/>
			<path d="M9.7 8.7 13.6 11l-3.9 2.3V8.7Z" fill="currentColor"/>
		</svg>`,

	steam: `
		<svg viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
			<circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="1.6"/>
			<circle cx="8.4" cy="13.2" r="1.7" stroke="currentColor" stroke-width="1.4"/>
			<circle cx="13.6" cy="7.6" r="2.4" stroke="currentColor" stroke-width="1.4"/>
			<path d="M9.7 12.3 12.2 9.3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
		</svg>`,

	github: `
		<svg viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path d="M11 2.8c-4.6 0-8.2 3.6-8.2 8.2 0 3.7 2.3 6.8 5.6 7.9.4.08.56-.18.56-.4v-1.5c-2.3.5-2.8-1-2.8-1-.37-1-.92-1.2-.92-1.2-.76-.5.06-.5.06-.5.84.06 1.28.86 1.28.86.74 1.28 1.95.9 2.43.7.07-.55.3-.92.53-1.13-1.85-.2-3.78-.92-3.78-4.1 0-.9.32-1.65.85-2.23-.08-.2-.37-1.04.08-2.18 0 0 .7-.22 2.28.85a7.9 7.9 0 0 1 4.16 0c1.58-1.07 2.27-.85 2.27-.85.46 1.14.17 1.98.08 2.18.54.58.85 1.32.85 2.23 0 3.2-1.94 3.9-3.8 4.1.3.27.57.8.57 1.6v2.4c0 .22.16.49.56.4 3.3-1.1 5.6-4.2 5.6-7.9 0-4.6-3.7-8.2-8.27-8.2Z"
				stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
		</svg>`,

	discord: `
		<svg viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path d="M7.4 5.6c2.4-.6 4.8-.6 7.2 0l.7 1.3c1.5.5 2.5 1.4 2.9 3 .5 2.2.5 4.2-.3 6-1 .55-2 .9-3 1.1l-.6-1.2c.5-.16.96-.36 1.4-.6-1.7.85-3.5 1.27-5.7 1.27-2.2 0-4-.42-5.7-1.27.44.24.9.44 1.4.6l-.6 1.2c-1-.2-2-.55-3-1.1-.8-1.8-.8-3.8-.3-6 .4-1.6 1.4-2.5 2.9-3l.7-1.3Z"
				stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
			<ellipse cx="8.5" cy="12.3" rx="1.1" ry="1.3" fill="currentColor"/>
			<ellipse cx="13.5" cy="12.3" rx="1.1" ry="1.3" fill="currentColor"/>
		</svg>`,
};
