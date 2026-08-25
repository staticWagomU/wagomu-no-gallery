import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { d1, r2, sandbox } from "@emdash-cms/cloudflare";
import { formsPlugin } from "@emdash-cms/plugin-forms";
import webhookNotifier from "@emdash-cms/plugin-webhook-notifier";
import { defineConfig, fontProviders } from "astro/config";
import emdash from "emdash/astro";

const unstableSsrOptimizeDeps = [
	"@astrojs/cloudflare/entrypoints/server",
	"@cloudflare/unenv-preset/polyfill/performance",
	"astro/app/entrypoint/dev",
];
const cloudflareOptimizeDepsExclude = {
	exclude: unstableSsrOptimizeDeps,
};
const cloudflareSsrOptimizeDepsWorkaround = {
	...cloudflareOptimizeDepsExclude,
	ignoreOutdatedRequests: true,
};

export default defineConfig({
	output: "server",
	adapter: cloudflare(),
	vite: {
		optimizeDeps: cloudflareOptimizeDepsExclude,
		build: {
			chunkSizeWarningLimit: 8192,
		},
		ssr: {
			optimizeDeps: cloudflareSsrOptimizeDepsWorkaround,
		},
		environments: {
			astro: {
				optimizeDeps: cloudflareSsrOptimizeDepsWorkaround,
			},
			ssr: {
				optimizeDeps: cloudflareSsrOptimizeDepsWorkaround,
			},
			prerender: {
				optimizeDeps: cloudflareSsrOptimizeDepsWorkaround,
			},
		},
	},
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	integrations: [
		react(),
		emdash({
			database: d1({ binding: "DB", session: "auto" }),
			storage: r2({ binding: "MEDIA" }),
			plugins: [formsPlugin()],
			sandboxed: [webhookNotifier],
			sandboxRunner: sandbox(),
			marketplace: "https://marketplace.emdashcms.com",
		}),
	],
	fonts: [
		{
			provider: fontProviders.google(),
			name: "Zen Maru Gothic",
			cssVariable: "--font-heading",
			weights: [500, 700],
			fallbacks: ["Hiragino Maru Gothic ProN", "BIZ UDGothic", "sans-serif"],
		},
		{
			provider: fontProviders.google(),
			name: "Noto Sans JP",
			cssVariable: "--font-body",
			weights: [400, 500, 600],
			fallbacks: ["Hiragino Kaku Gothic ProN", "Hiragino Sans", "Meiryo", "sans-serif"],
		},
		{
			provider: fontProviders.google(),
			name: "JetBrains Mono",
			cssVariable: "--font-mono",
			weights: [400, 500],
			fallbacks: ["monospace"],
		},
	],
	devToolbar: { enabled: false },
});
