export function mediaModule(options = {}) {
    const route = options.route ?? '/media';
    return {
        id: 'media',
        enabled: options.enabled,
        route,
        nav: {
            label: options.label ?? 'Media',
            href: route,
        },
        collections: ['media'],
        i18n: mediaI18n,
        routes: [
            {
                entrypoint: new URL('../routes/media.astro', import.meta.url),
                prerender: true,
            },
            {
                pattern: (moduleRoute) => `${moduleRoute}/[...slug]`,
                entrypoint: new URL('../routes/media-review.astro', import.meta.url),
                prerender: true,
            },
        ],
        scaffold: {
            command: 'media',
            collection: 'media',
            directory: 'src/content/media',
            defaultExtension: 'md',
            frontmatter: ({ title, isoDate }) => `---
title: "${escapeYamlString(title)}"
creator: ""
type: book
status: completed
completedAt: "${isoDate}"
coverAspect: portrait
draft: true
review: false
tags: []
---`,
            body: () => 'Write a short note here, or set review: true to publish this as a full media review.',
        },
    };
}
function escapeYamlString(value) {
    return value.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}
import { mediaI18n } from './i18n.js';
