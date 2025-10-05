// Recommended shims for Vue SFCs and common static assets.
// Keeps typing simple and safe for future changes.

declare module '*.vue' {
	import type { DefineComponent } from 'vue'

	// A safe generic DefineComponent type compatible with Vue 3 SFCs.
	const component: DefineComponent<Record<string, unknown>, Record<string, unknown>, any>
	export default component
}

// Static asset modules resolve to strings (their URL paths at runtime).
declare module '*.png' { const src: string; export default src }
declare module '*.jpg' { const src: string; export default src }
declare module '*.jpeg' { const src: string; export default src }
declare module '*.svg' { const src: string; export default src }
declare module '*.gif' { const src: string; export default src }

// Allow importing CSS modules if used (keeps TS happy)
declare module '*.module.css' { const classes: { readonly [key: string]: string }; export default classes }
declare module '*.module.scss' { const classes: { readonly [key: string]: string }; export default classes }


