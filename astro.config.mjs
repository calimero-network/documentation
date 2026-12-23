// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLlmsTxt from 'starlight-llms-txt';

const DESCRIPTION =
	'Calimero is the confidential compute platform. Build, publish and run apps on it: sandboxed WASM replicated across attested Intel TDX nodes, reached through a sealed channel, signed in with passkeys.';

export default defineConfig({
	site: 'https://docs.calimero.network',
	// Pages that moved. Old links (the landing, search engines, bookmarks) land on the page that covers it now.
	redirects: {
		'/intro/': '/concepts/',
		'/vision/why-calimero/': '/concepts/',
		'/vision/architecture/': '/concepts/',
		'/vision/ecosystem/': '/concepts/',
		'/vision/comparison/': '/concepts/',
		'/core-concepts/': '/concepts/',
		'/core-concepts/architecture/': '/concepts/',
		'/core-concepts/contexts/': '/concepts/app-model/',
		'/core-concepts/applications/': '/concepts/app-model/',
		'/core-concepts/identity/': '/concepts/organizations/',
		'/core-concepts/nodes/': '/security/',
		'/privacy-verifiability-security/': '/security/',
		'/privacy-verifiability-security/mero-tee/': '/security/attestation/',
		'/builder-directory/': '/guide/example/',
		'/builder-directory/sdk-guide/': '/guide/example/',
		'/app-directory/': '/guide/publish/',
		'/app-directory/registry-overview/': '/guide/publish/',
		'/app-directory/registry-api-and-cli/': '/guide/publish/',
		'/app-directory/organizations-and-ownership/': '/guide/publish/',
		'/operator-track/': '/reference/',
		'/operator-track/run-a-local-network/': '/getting-started/',
		'/operator-track/monitor-and-debug/': '/reference/',
		'/calimero-cloud/': '/guide/deploy/',
		'/calimero-cloud/cloud-dashboard/': '/guide/deploy/',
		'/calimero-cloud/operator-architecture/': '/security/',
		'/tools-apis/': '/guide/clients/',
		'/tools-apis/client-sdks/': '/guide/clients/',
		'/tools-apis/meroctl-cli/': '/guide/clients/',
		'/tools-apis/mero-sign/': '/guide/publish/',
		'/tools-apis/developer-tools/': '/guide/clients/',
		'/tools-apis/desktop/': '/guide/clients/',
		'/tools-apis/desktop-internals/': '/guide/clients/',
		'/tools-apis/merobox/': '/getting-started/',
		'/examples/': '/guide/example/',
		// The one linear path (2026-11): the guide's pages and the merged concepts page.
		'/what-is-calimero/': '/concepts/',
		'/how-it-works/': '/concepts/',
		'/build/': '/guide/example/',
		'/build/first-app/': '/guide/example/',
		'/build/publish/': '/guide/publish/',
		'/build/app-model/': '/concepts/app-model/',
		'/clients/': '/guide/clients/',
		'/clients/verify/': '/security/verify/',
		'/cloud/': '/guide/deploy/',
		'/cloud/deploy/': '/guide/deploy/',
		'/cloud/organizations/': '/concepts/organizations/',
	},
	integrations: [
		starlight({
			// /llms.txt, /llms-full.txt and /llms-small.txt: the docs as plain text for LLMs and coding agents.
			plugins: [
				starlightLlmsTxt({
					projectName: 'Calimero',
					description: DESCRIPTION,
					details:
						'These docs cover the current platform: `calimero:app` components built for wasm32-wasip2 against the 1.0 release line and published with `meroctl app publish`. Older Calimero code on the internet (SDK 0.x, merobox, `cargo mero`) does not work with it. Coding agents should also install the Calimero skills: `npx @calimero-network/agent-skills app` (see https://docs.calimero.network/build-with-an-agent/).',
					// The full reference is its own site, built from calimero-network/core.
					optionalLinks: [
						{
							label: 'Protocol & core reference',
							url: 'https://calimero-network.github.io/core/',
							description: 'the full reference: the protocol, the Rust SDK, running nodes, meroctl and the client SDKs',
						},
					],
					// The sidebar's order: start here, then the guide in its steps.
					promote: [
						'index*',
						'getting-started*',
						'build-with-an-agent*',
						'guide/example*',
						'guide/clients*',
						'guide/publish*',
						'guide/deploy*',
						'guide/**',
					],
					demote: ['why/**', 'reference*'],
				}),
			],
			components: {
				SocialIcons: './src/components/SocialIcons.astro',
				Header: './src/components/Header.astro',
				// Light by default, never the system theme; the select offers Light and Dark (brand book v1.5).
				ThemeProvider: './src/components/ThemeProvider.astro',
				ThemeSelect: './src/components/ThemeSelect.astro',
				// The home page's hero, in the landing's type.
				Hero: './src/components/Hero.astro',
			},
			title: 'Calimero Docs',
			description: DESCRIPTION,
			// The landing's wordmark, in ink on paper and paper on ink.
			logo: {
				light: './src/assets/calimero-logo-light.svg',
				dark: './src/assets/calimero-logo-dark.svg',
				alt: 'Calimero',
				replacesTitle: true,
			},
			titleDelimiter: '|',
			// src/pages/404.astro is the site's 404, in the landing's design.
			disable404Route: true,
			defaultLocale: 'root',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/calimero-network' },
				{ icon: 'x.com', label: 'X', href: 'https://x.com/CalimeroNetwork' },
				{ icon: 'external', label: 'calimero.network', href: 'https://calimero.network' },
			],
			customCss: ['./src/styles/calimero.css'],
			head: [
				// The brand's faces, self-hosted (src/styles/calimero.css); the two used above the fold load first.
				{ tag: 'link', attrs: { rel: 'preload', href: '/fonts/InterTight-latin.woff2', as: 'font', type: 'font/woff2', crossorigin: '' } },
				{ tag: 'link', attrs: { rel: 'preload', href: '/fonts/powerGrotesk/PowerGrotesk-Heavy.woff2', as: 'font', type: 'font/woff2', crossorigin: '' } },
				{ tag: 'meta', attrs: { name: 'theme-color', content: '#F6F6F2' } },
				{ tag: 'meta', attrs: { property: 'og:type', content: 'website' } },
				{ tag: 'meta', attrs: { property: 'og:site_name', content: 'Calimero Docs' } },
				{ tag: 'meta', attrs: { property: 'og:title', content: 'Calimero Docs' } },
				{ tag: 'meta', attrs: { property: 'og:description', content: DESCRIPTION } },
				{ tag: 'meta', attrs: { property: 'og:url', content: 'https://docs.calimero.network' } },
				{ tag: 'meta', attrs: { property: 'og:image', content: 'https://docs.calimero.network/og-image.png' } },
				{ tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
				{ tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
				{ tag: 'meta', attrs: { property: 'og:image:alt', content: 'Calimero Docs' } },
				{ tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
				{ tag: 'meta', attrs: { name: 'twitter:site', content: '@CalimeroNetwork' } },
				{ tag: 'meta', attrs: { name: 'twitter:title', content: 'Calimero Docs' } },
				{ tag: 'meta', attrs: { name: 'twitter:description', content: DESCRIPTION } },
				{ tag: 'meta', attrs: { name: 'twitter:image', content: 'https://docs.calimero.network/og-image.png' } },
			],
			expressiveCode: {
				themes: ['github-dark', 'github-light'],
				styleOverrides: {
					borderRadius: '8px',
					codeFontFamily: "'JetBrains Mono', ui-monospace, monospace",
					uiFontFamily: "'Inter Tight', system-ui, sans-serif",
				},
			},
			sidebar: [
				{
					label: 'Start here',
					items: [
						{ label: 'Home', slug: '' },
						{ label: 'Quickstart', slug: 'getting-started' },
						{ label: 'Build with an AI agent', slug: 'build-with-an-agent' },
					],
				},
				{
					label: 'Why Calimero',
					items: [
						{ label: 'Overview', slug: 'why' },
						{ label: 'Your data, your decision', slug: 'why/your-data' },
						{ label: 'Open platform, private apps', slug: 'why/open-source' },
						{ label: 'A framework, not a stack', slug: 'why/developers' },
						{ label: 'Ship code, not images', slug: 'why/upgrades' },
						{ label: 'The monolith hybrid', slug: 'why/monolith-hybrid' },
						{ label: 'Safe for AI-written code', slug: 'why/ai-sandbox' },
						{ label: 'Serverless, pay per use', slug: 'why/serverless' },
						{ label: 'Scaling and rebalancing', slug: 'why/scaling' },
					],
				},
				{
					label: 'Products',
					items: [
						{ label: 'Overview', slug: 'products' },
						// Compute, then Inference, then the stores (brand book v1.5). Slugs stay as they were so links keep working.
						{ label: 'Confidential Microservices', slug: 'products/confidential-microservices' },
						{ label: 'Confidential Functions', slug: 'products/confidential-functions' },
						{ label: 'Confidential Pipelines', slug: 'products/pipelines' },
						{ label: 'Confidential Inference', slug: 'products/private-inference' },
						{ label: 'Confidential SQL', slug: 'products/confidential-sql' },
						{ label: 'Confidential KV Store', slug: 'products/confidential-kv' },
						{ label: 'Confidential Docs', slug: 'products/confidential-docs' },
						{ label: 'Confidential Blob Store', slug: 'products/private-blob-storage' },
					],
				},
				{
					label: 'Guide',
					items: [
						{ label: '1. The example, line by line', slug: 'guide/example' },
						{ label: '2. Call it from code', slug: 'guide/clients' },
						{ label: '3. Package & publish', slug: 'guide/publish' },
						{ label: '4. Deploy & install', slug: 'guide/deploy' },
						{ label: 'Live views & events', slug: 'guide/live-views' },
						{ label: "Serving your app's frontend", slug: 'guide/frontend' },
						{ label: 'Troubleshooting', slug: 'guide/troubleshooting' },
					],
				},
				{
					label: 'Concepts',
					items: [
						{ label: 'How Calimero works', slug: 'concepts' },
						{ label: 'What an app sees', slug: 'concepts/app-model' },
						{ label: 'Organizations & access', slug: 'concepts/organizations' },
					],
				},
				{
					label: 'Security',
					items: [
						{ label: 'Verify a cluster', slug: 'security/verify' },
						{ label: 'Security model', slug: 'security' },
						{ label: 'Attestation', slug: 'security/attestation' },
					],
				},
				{
					label: 'Reference',
					items: [
						{ label: 'Glossary & further reading', slug: 'reference' },
						{ label: 'Protocol & core reference ↗', link: 'https://calimero-network.github.io/core/', attrs: { rel: 'noopener' } },
					],
				},
			],
		}),
	],
});
