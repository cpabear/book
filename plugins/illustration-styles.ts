import { readFile, rm } from "node:fs/promises";
import path from "node:path";
import type { LoadContext, Plugin } from "@docusaurus/types";
import { bearGalleryEnabled } from "./bear-gallery";

// A page for comparing sample illustration styles while choosing one for
// the book, at /dev/illustration-styles (src/components/IllustrationStyles).
// content/illustration-styles/generate.py makes the pictures with GPT Image
// 2.5 and writes their manifest beside it; the pictures are in
// static/img/illustration-styles. Like the bear gallery, the dev server and
// preview builds have the page, and production leaves it out, with its
// pictures.

export type StyleImage = {
  subject: string;
  palette: string;
  /** The file name in static/img/illustration-styles */
  file: string;
  width: number;
  height: number;
};

export type IllustrationStyle = {
  slug: string;
  label: string;
  /** The style as the prompt describes it */
  prompt: string;
  images: StyleImage[];
};

export type IllustrationStyles = {
  model: string;
  made: string;
  settings: Record<string, string>;
  /** What every prompt ends with */
  common: string;
  subjects: Record<string, string>;
  palettes: Record<string, { label: string; colors: string[]; prompt: string }>;
  styles: IllustrationStyle[];
};

/** Where the pictures are served from (the page repeats it). */
const IMAGE_DIR = "img/illustration-styles";

export default function illustrationStyles(context: LoadContext): Plugin {
  const manifest = path.join(context.siteDir, "content", "illustration-styles", "manifest.json");
  return {
    name: "illustration-styles",
    getPathsToWatch: () => [manifest],
    async loadContent(): Promise<IllustrationStyles | null> {
      if (!bearGalleryEnabled) return null;
      // No manifest yet (the first batch not collected): no page
      const text = await readFile(manifest, "utf8").catch(() => null);
      return text ? (JSON.parse(text) as IllustrationStyles) : null;
    },
    async contentLoaded({ content, actions }) {
      if (!bearGalleryEnabled || !content) return;
      const data = await actions.createData("illustration-styles.json", JSON.stringify(content));
      actions.addRoute({
        path: "/dev/illustration-styles",
        component: "@site/src/components/IllustrationStyles",
        exact: true,
        modules: { data },
      });
    },
    // Production has no page to show them, so it leaves the pictures out.
    async postBuild({ outDir }) {
      if (bearGalleryEnabled) return;
      await rm(path.join(outDir, IMAGE_DIR), { recursive: true, force: true });
    },
  };
}
