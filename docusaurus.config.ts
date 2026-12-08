import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import bookRefs from "./plugins/book-refs";
import bearGallery, { bearGalleryEnabled } from "./plugins/bear-gallery";
import remarkMultipleChoice from "./plugins/remark-multiple-choice";
import remarkQuestionIds from "./plugins/remark-question-ids";
import remarkPracticeAnswers from "./plugins/remark-practice-answers";
import { getBookVersion, hasFullGitHistory } from "./plugins/book-version";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

// The book's version is the date of the commit being built, which on main is
// the latest merge (see plugins/book-version.ts). It appears in the footer and
// in refs.json.
const bookVersion = getBookVersion();
const repository = "https://github.com/cpabear/cpabear";
// The footer's version line links the date to What's new and the short SHA
// to the commit.
const versionNote = bookVersion.commit
  ? `Updated <a href="/whats-new">${bookVersion.label}</a> (<a href="${repository}/commit/${bookVersion.commit}">${bookVersion.commit.slice(0, 7)}</a>)`
  : `Updated <a href="/whats-new">${bookVersion.label}</a>`;

const config: Config = {
  title: "CPA Bear",
  tagline: "Make the CPA exam bear-able",

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
    // The v4 flag turns on every Docusaurus Faster option except the one
    // turned off here. The SWC HTML minifier's native addon must unpack itself
    // into a cache folder that no other user can write to, a check that fails
    // on Cloudflare's build machines. Docusaurus falls back to
    // html-minifier-terser.
    faster: {
      swcHtmlMinimizer: false,
    },
  },

  // Production URL. The site is deployed to Cloudflare Workers (see wrangler.jsonc).
  url: "https://cpabear.com",
  baseUrl: "/",
  customFields: {
    bookVersion,
  },
  trailingSlash: false, // Don't add a trailing slash to the end of URLs

  onBrokenLinks: "throw",
  // Links to a heading that does not exist fail the build too. Headings have
  // fixed IDs (see "Stable References" in AGENTS.md).
  onBrokenAnchors: "throw",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          routeBasePath: "/", // Serve the docs at the site's root,
          sidebarPath: "./sidebars.ts",
          // Show the whole table of contents: every part stays open, and its
          // label is a heading rather than a toggle (styled in custom.css).
          sidebarCollapsible: false,
          // "Last updated on ..." under each chapter, from git history. Left
          // off when the clone is shallow, where the dates would be wrong (see
          // scripts/fetch-git-history.mjs).
          showLastUpdateTime: hasFullGitHistory(),
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          // editUrl: "https://github.com/cpabear/cpabear/",
          // remarkMultipleChoice turns <MultipleChoice> questions into the parts
          // their component reads, and checks them; remarkQuestionIds turns
          // the ID comments on open-ended questions and exercises into anchors;
          // remarkPracticeAnswers moves each open-ended question's answer
          // under it, as a <PracticeQuestion>
          remarkPlugins: [
            remarkMath,
            remarkMultipleChoice,
            remarkQuestionIds,
            remarkPracticeAnswers,
          ],
          rehypePlugins: [rehypeKatex],
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  stylesheets: [
    "https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,100..900&display=swap",
    // Body text (see --cpab-font-body in src/css/custom.css)
    "https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400..700;1,8..60,400..700&display=swap",
    {
      href: "https://cdn.jsdelivr.net/npm/katex@0.16.47/dist/katex.min.css",
      type: "text/css",
      integrity:
        "sha384-nH0MfJ44wi1dd7w6jinlyBgljjS8EJAh2JBoRad8a3VDw2K69vfaaqm4WnR+gXtA",
      crossorigin: "anonymous",
    },
  ],

  headTags: [
    // Favicons: the bear from the navbar logo, in the body text color.
    // Browsers that take SVG favicons use favicon.svg, which turns light gray
    // when the system is in dark mode; others use favicon.ico. The ICO link
    // carries sizes="32x32" so Chrome prefers the SVG. (Docusaurus's own
    // `favicon` option is unset, because it adds an ICO link without sizes.)
    {
      tagName: "link",
      attributes: { rel: "icon", href: "/img/favicon.ico", sizes: "32x32" },
    },
    {
      tagName: "link",
      attributes: {
        rel: "icon",
        href: "/img/favicon.svg",
        type: "image/svg+xml",
      },
    },
    {
      tagName: "link",
      attributes: {
        rel: "apple-touch-icon",
        href: "/img/apple-touch-icon.png",
      },
    },
    // Apply the reader's saved text size, question setting, and Ask AI
    // setting before the page paints, so chapter text does not jump and
    // hidden buttons do not flash after hydration. Keep the keys and values
    // in sync with src/components/ReaderSettings.
    {
      tagName: "script",
      attributes: {},
      // Accepts the slider's stops (0.9 to 1.5) and the earlier presets.
      innerHTML:
        "(function(){try{var s=localStorage.getItem('cpabear-text-size');" +
        "var v={small:0.9,large:1.1,xlarge:1.3}[s]||parseFloat(s);" +
        "if(v>=0.9&&v<=1.5&&v!==1){" +
        "document.documentElement.style.setProperty('--cpab-text-scale',String(v));}" +
        "if(localStorage.getItem('cpabear-questions')==='hidden'){" +
        "document.documentElement.setAttribute('data-questions','hidden');}" +
        "if(localStorage.getItem('cpabear-ask-ai')==='off'){" +
        "document.documentElement.setAttribute('data-ask-ai','off');}" +
        "}catch(e){}})();",
    },
  ],

  // Centers wide chapter tables and indents narrow ones, and scrolls the
  // sidebar to the current page (see each module)
  clientModules: [
    "./src/clientModules/tableLayout.ts",
    "./src/clientModules/sidebarScroll.ts",
  ],

  // Checks page uids and heading IDs, and writes refs.json and the /ref/
  // redirects for the test bank
  plugins: [
    bookRefs,
    // /dev/bears: the illustrations in brand/bears, for browsing while working
    // on the book. Left out of production builds.
    bearGallery,
    // During `npm run start`, send /api (Ask AI and sign-in) to the Worker
    // running under `npx wrangler dev` on port 8787. See "Ask AI" in
    // AGENTS.md. Builds are unaffected.
    () => ({
      name: "ask-ai-dev-proxy",
      configureWebpack(_config, isServer) {
        if (isServer || process.env.NODE_ENV === "production") return;
        // webpack's types leave out devServer, which Docusaurus merges into
        // the dev server's options.
        return {
          devServer: {
            proxy: [{ context: ["/api"], target: "http://localhost:8787" }],
          },
        } as object;
      },
    }),
  ],

  themes: ["@docusaurus/theme-mermaid"],
  markdown: {
    mermaid: true,
  },

  themeConfig: {
    // The image link previews show: the wordmark on white, 1200 by 630
    // (brand/ has the source, see DESIGN.md)
    image: "img/social-card.png",
    colorMode: {
      respectPrefersColorScheme: true,
    },
    announcementBar: {
      id: "blueprint-2027",
      content:
        'Updated for the 2027 CPA Exam Blueprints. Testing before January 1, 2027? <a href="/blueprint/2027#testing-in-2026">This book still applies.</a>',
      backgroundColor: "#fef925",
      textColor: "#1c1e21",
      isCloseable: true,
    },
    mermaid: {
      theme: { light: "neutral", dark: "dark" },
      options: {
        themeVariables: {
          // The body serif. Mermaid sizes nodes by measuring labels in this
          // font, so it must match the CSS (src/css/custom.css).
          fontFamily:
            '"Source Serif 4", Georgia, Cambria, "Times New Roman", serif',
        },
      },
    },
    navbar: {
      logo: {
        alt: "CPA Bear Logo",
        src: "img/cpabear-logo-194.svg",
        srcDark: "img/cpabear-logo-194-dark.svg",
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "farSidebar",
          position: "left",
          label: "FAR",
        },
        {
          type: "docSidebar",
          sidebarId: "audSidebar",
          position: "left",
          label: "AUD",
        },
        {
          type: "docSidebar",
          sidebarId: "regSidebar",
          position: "left",
          label: "REG",
        },
        {
          type: "docSidebar",
          sidebarId: "barSidebar",
          position: "left",
          label: "BAR",
        },
        {
          type: "docSidebar",
          sidebarId: "iscSidebar",
          position: "left",
          label: "ISC",
        },
        {
          type: "docSidebar",
          sidebarId: "tcpSidebar",
          position: "left",
          label: "TCP",
        },
        // Ask AI, on phones only: opens the chat panel (src/components/AskAI).
        // Desktop has the launcher at the bottom right instead.
        {
          type: "custom-askAi",
          position: "right",
        },
        // Reader settings: text size, light or dark mode, and whether practice
        // questions show (src/components/ReaderSettings). Search follows it.
        {
          type: "custom-readerSettings",
          position: "right",
        },
      ],
      hideOnScroll: true,
    },
    // Three columns (src/theme/Footer/Layout): the logo and the book's name
    // with its version, then these two link columns.
    footer: {
      style: "light",
      logo: {
        alt: "CPA Bear",
        src: "img/cpabear-logo-194.svg",
        srcDark: "img/cpabear-logo-194-dark.svg",
        href: "/",
        height: 24,
      },
      links: [
        {
          title: "Book",
          items: [
            { label: "CPA Exam Blueprints 2027", to: "/blueprint/2027" },
            { label: "What's new", to: "/whats-new" },
            { label: "Find a question", to: "/question" },
          ],
        },
        {
          title: "Project",
          items: [
            { label: "About", to: "/about" },
            { label: "License", to: "/license" },
            { label: "GitHub", href: repository },
            // A development page, so only in builds that have it
            ...(bearGalleryEnabled
              ? [{ label: "Bear illustrations", to: "/dev/bears" }]
              : []),
          ],
        },
      ],
      // Shown under the logo and the book's name
      copyright: versionNote,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
