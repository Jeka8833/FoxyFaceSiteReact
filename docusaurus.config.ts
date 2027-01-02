import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
    title: 'FoxyFace',
    tagline: 'An application that allows you to control your avatar\'s face in VRChat using your real face.',
    favicon: 'images/general/logo.png',

    // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
    future: {
        v4: true, // Improve compatibility with the upcoming Docusaurus v4
    },

    // Set the production url of your site here
    url: 'https://foxyface.jeka8833.pp.ua',
    // Set the /<baseUrl>/ pathname under which your site is served
    // For GitHub pages deployment, it is often '/<projectName>/'
    baseUrl: '/',
    // Cloudflare Pages redirects /page to /page/. Without it the sitemap and the canonical links point to redirects,
    // and Google does not index such pages.
    trailingSlash: true,

    // GitHub pages deployment config.
    // If you aren't using GitHub pages, you don't need these.
    // organizationName: 'Jeka8833', // Usually your GitHub org/user name.
    // projectName: 'FoxyFace', // Usually your repo name.

    onBrokenLinks: 'throw',
    onBrokenAnchors: 'throw',
    onDuplicateRoutes: 'throw',

    markdown: {
        hooks: {
            onBrokenMarkdownLinks: 'throw',
            onBrokenMarkdownImages: 'throw',
        }
    },

    // Even if you don't use internationalization, you can use this field to set
    // useful metadata like html lang. For example, if your site is Chinese, you
    // may want to replace "en" with "zh-Hans".
    i18n: {
        defaultLocale: 'en',
        locales: ['en'],
    },

    presets: [
        [
            'classic',
            {
                docs: {
                    sidebarPath: './sidebars.ts',
                    // Please change this to your repo.
                    // Remove this to remove the "edit this page" links.
                    editUrl:
                        'https://github.com/Jeka8833/FoxyFaceSiteReact/tree/master',
                    // The folder "docs" is v2 and stays at /docs/, the FoxyFace app opens these addresses.
                    lastVersion: 'current',
                    versions: {
                        current: {
                            label: 'v2',
                        },
                        v1: {
                            label: 'v1',
                            path: 'v1',
                            banner: 'unmaintained',
                        },
                    },
                },
                blog: false,
                theme: {
                    customCss: './src/css/custom.css',
                },
            } satisfies Preset.Options,
        ],
    ],

    themeConfig: {
        // Replace with your project's social card
        image: 'images/general/logo.png',
        colorMode: {
            defaultMode: 'dark', // This sets the default mode to dark
            disableSwitch: false, // Set to true if you want to disable the light/dark mode switch in the navbar
            respectPrefersColorScheme: true, // Set to true if you want to respect the user's system preference for color scheme
        },
        navbar: {
            title: 'FoxyFace',
            logo: {
                alt: 'FoxyFace Logo',
                src: 'images/general/logo.png',
            },
            items: [
                {
                    type: 'docSidebar',
                    sidebarId: 'tutorialSidebar',
                    position: 'left',
                    label: 'Documentation',
                },
                //{to: '/blog', label: 'Blog', position: 'left'},
                {
                    type: 'docsVersionDropdown',
                    position: 'right',
                },
                {
                    href: 'https://github.com/Jeka8833/FoxyFace',
                    label: 'GitHub',
                    position: 'right',
                },
            ],
        },
        footer: {
            style: 'dark',
            links: [
                {
                    title: 'Additional Docs',
                    items: [
                        {
                            label: 'Outdated documentation for v1 on GitHub',
                            href: 'https://github.com/Jeka8833/FoxyFace/wiki',
                        },
                    ],
                },
                {
                    title: 'Contact',
                    items: [
                        {
                            label: 'Here all information',
                            to: 'https://foxyface.jeka8833.pp.ua/#contact',
                        },
                    ],
                },
                {
                    title: 'Code',
                    items: [
                        {
                            label: 'FoxyFace GitHub',
                            href: 'https://github.com/Jeka8833/FoxyFace',
                        },
                        {
                            label: 'Website GitHub',
                            href: 'https://github.com/Jeka8833/FoxyFaceSiteReact',
                        },
                        {
                            label: 'BlendshapeRouter GitHub',
                            href: 'https://github.com/Jeka8833/BlendshapeRouter',
                        },
                        {
                            label: 'BlendshapeRouter Docs GitHub',
                            href: 'https://github.com/Jeka8833/BlendshapeRouterDoc',
                        },
                        {
                            label: 'Unified Expressions Example GitHub',
                            href: 'https://github.com/Jeka8833/UnifiedExpressionsExample',
                        },
                    ],
                },
            ],
            copyright: `Created by: <a aria-label="Jeka8833's GitHub profile page" class="link-secondary fs-4" 
href="https://github.com/Jeka8833" rel="noopener noreferrer nofollow" target="_blank">Jeka8833</a>, 2025-${Math.max(2027, new Date().getFullYear())} year`,
        },
        prism: {
            theme: prismThemes.github,
            darkTheme: prismThemes.dracula,
        },

    } satisfies Preset.ThemeConfig,
};

export default config;
