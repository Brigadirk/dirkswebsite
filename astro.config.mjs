// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';
import { defineConfig } from 'astro/config';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import remarkHasMath from './src/lib/remark-has-math.mjs';

// https://astro.build/config
export default defineConfig({
	site: 'https://dirkswebsite.nl',
	markdown: {
		remarkPlugins: [remarkMath, remarkHasMath],
		rehypePlugins: [rehypeKatex],
	},
	integrations: [
		mdx(),
		sitemap(),
		tailwind({
			applyBaseStyles: false,
		}),
		react(),
	],
});
