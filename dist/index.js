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
        routes: [
            {
                entrypoint: new URL('../routes/media.astro', import.meta.url),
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
draft: true
tags: []
---`,
            body: () => 'Write a short note about why this work stayed with you.',
        },
    };
}
function escapeYamlString(value) {
    return value.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}
