export interface MediaModuleOptions {
    enabled?: boolean;
    route?: string;
    label?: string;
}
export declare function mediaModule(options?: MediaModuleOptions): {
    id: string;
    enabled: boolean | undefined;
    route: string;
    nav: {
        label: string;
        href: string;
    };
    collections: string[];
    i18n: import("@navfolio/core").NavfolioI18nContribution;
    routes: ({
        entrypoint: URL;
        prerender: boolean;
        pattern?: undefined;
    } | {
        pattern: (moduleRoute: string) => string;
        entrypoint: URL;
        prerender: boolean;
    })[];
    scaffold: {
        command: string;
        collection: string;
        directory: string;
        defaultExtension: "md";
        frontmatter: ({ title, isoDate }: {
            title: string;
            isoDate: string;
        }) => string;
        body: () => string;
    };
};
//# sourceMappingURL=index.d.ts.map