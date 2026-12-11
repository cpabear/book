import React, { useEffect, useMemo, useRef, useState } from "react";
import Head from "@docusaurus/Head";
import Layout from "@theme/Layout";
import { useBaseUrlUtils } from "@docusaurus/useBaseUrl";
import { Check, ChevronLeft, ChevronRight, Copy, X } from "lucide-react";
import { Segmented } from "@site/src/components/BearGallery";
import shared from "@site/src/components/BearGallery/styles.module.css";
import type {
  IllustrationStyle,
  IllustrationStyles as Data,
  StyleImage,
} from "@site/plugins/illustration-styles";
import styles from "./styles.module.css";

// Sample illustration styles, for choosing one for the book
// (/dev/illustration-styles). plugins/illustration-styles.ts reads their
// manifest and adds this page to the dev server and preview builds only. It
// looks like the bear gallery (src/components/BearGallery), whose
// stylesheet it shares: each style is a row of its four pictures (two
// subjects, each in one color and in three), and a click opens a picture on
// the light and the dark page, with its prompt.

/** Where the pictures are served from (static/img/illustration-styles). */
const IMAGE_DIR = "img/illustration-styles";

type Backdrop = "page" | "light" | "dark";

const BACKDROPS: { value: Backdrop; label: string }[] = [
  { value: "page", label: "Page" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

const SUBJECT_LABELS: Record<string, string> = { bear: "Bear", scale: "Scale" };

type Shown = { style: IllustrationStyle; image: StyleImage; number: number };

function Swatches({ colors }: { colors: string[] }) {
  return (
    <span className={styles.swatches} aria-hidden>
      {colors.map((color) => (
        <span key={color} className={styles.swatch} style={{ background: color }} />
      ))}
    </span>
  );
}

function Detail({
  data,
  shown,
  onClose,
  onStep,
}: {
  data: Data;
  shown: Shown;
  onClose: () => void;
  onStep: (by: number) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);
  const { withBaseUrl } = useBaseUrlUtils();
  const { style, image, number } = shown;
  const palette = data.palettes[image.palette];
  const filePath = `static/${IMAGE_DIR}/${image.file}`;
  const prompt = `${style.prompt} Subject: ${data.subjects[image.subject]} ${palette.prompt} ${data.common}`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  useEffect(() => setCopied(false), [shown]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") onStep(-1);
      if (event.key === "ArrowRight") onStep(1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onStep]);

  return (
    <dialog
      ref={dialogRef}
      className={`${shared.dialog} ${styles.dialog}`}
      aria-label={`${style.label}: ${SUBJECT_LABELS[image.subject]}, ${palette.label}`}
      onClose={onClose}
      onClick={(event) => {
        // A click on the dimmed backdrop lands on the dialog itself
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
    >
      <div className={shared.dialogBody}>
        <div className={shared.dialogHeader}>
          <h2 className={shared.dialogTitle}>
            <span className={shared.number}>{number}</span> {style.label}
            <span className={styles.dialogMeta}>
              {SUBJECT_LABELS[image.subject]}, {palette.label.toLowerCase()}
              <Swatches colors={palette.colors} />
            </span>
          </h2>
          <div className={shared.dialogActions}>
            <button
              type="button"
              className={shared.iconButton}
              aria-label="Previous"
              title="Previous (Left arrow)"
              onClick={() => onStep(-1)}
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              className={shared.iconButton}
              aria-label="Next"
              title="Next (Right arrow)"
              onClick={() => onStep(1)}
            >
              <ChevronRight />
            </button>
            <button
              type="button"
              className={shared.iconButton}
              aria-label="Close"
              title="Close (Esc)"
              onClick={() => dialogRef.current?.close()}
            >
              <X />
            </button>
          </div>
        </div>

        <div className={shared.previews}>
          {(["light", "dark"] as const).map((backdrop) => (
            <div key={backdrop} className={shared.preview} data-backdrop={backdrop}>
              <img
                className={styles.large}
                src={withBaseUrl(`/${IMAGE_DIR}/${image.file}`)}
                width={image.width}
                height={image.height}
                alt=""
              />
            </div>
          ))}
        </div>

        <p className={styles.prompt}>{prompt}</p>

        <div className={shared.path}>
          <code>{filePath}</code>
          <button
            type="button"
            className={shared.textButton}
            onClick={async () => {
              await navigator.clipboard.writeText(filePath);
              setCopied(true);
            }}
          >
            {copied ? <Check /> : <Copy />}
            {copied ? "Copied" : "Copy path"}
          </button>
        </div>
      </div>
    </dialog>
  );
}

export default function IllustrationStyles({ data }: { data: Data }): React.JSX.Element {
  const { withBaseUrl } = useBaseUrlUtils();
  const [query, setQuery] = useState("");
  const [backdrop, setBackdrop] = useState<Backdrop>("page");
  const [palette, setPalette] = useState("all");
  const [subject, setSubject] = useState("all");
  const [open, setOpen] = useState<string | null>(null);

  const numbered = useMemo(
    () => data.styles.map((style, index) => ({ style, number: index + 1 })),
    [data],
  );
  const rows = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return numbered
      .filter(({ style, number }) => {
        const text = `${number} ${style.label} ${style.prompt}`.toLowerCase();
        return words.every((word) => text.includes(word));
      })
      .map((row) => ({
        ...row,
        images: row.style.images.filter(
          (image) =>
            (palette === "all" || image.palette === palette) &&
            (subject === "all" || image.subject === subject),
        ),
      }));
  }, [numbered, query, palette, subject]);

  // Every picture on the page, in order, for stepping through the dialog
  const all: Shown[] = rows.flatMap(({ style, number, images }) =>
    images.map((image) => ({ style, image, number })),
  );
  const openIndex = all.findIndex((item) => item.image.file === open);
  const step = (by: number) => {
    if (openIndex < 0) return;
    setOpen(all[(openIndex + by + all.length) % all.length].image.file);
  };

  const paletteOptions = [
    { value: "all", label: "Both" },
    ...Object.entries(data.palettes).map(([value, p]) => ({ value, label: p.label })),
  ];
  const subjectOptions = [
    { value: "all", label: "Both" },
    ...Object.keys(data.subjects).map((value) => ({ value, label: SUBJECT_LABELS[value] ?? value })),
  ];

  return (
    <Layout title="Illustration styles">
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <main className={shared.page} data-pagefind-ignore="all">
        <header className={shared.header}>
          <h1 className={shared.title}>Illustration styles</h1>
          <p className={shared.lede}>
            {data.styles.length} styles for the book's pictures, each drawing the
            same two subjects, a bear studying and a balance scale, in one green
            or in three of the book's colors. They come from{" "}
            <code>{data.model}</code> through OpenAI's Batch API, at low quality
            on a transparent background. None uses black, white, or gray, so
            each should read on the light page and the dark one: switch the
            background to check. A development page: production builds leave it
            out. Click a picture to see it larger on both, with its prompt.
          </p>
          <p className={styles.palettes}>
            {Object.values(data.palettes).map((p) => (
              <span key={p.label} className={styles.paletteNote}>
                <Swatches colors={p.colors} />
                {p.label}: {p.colors.join(", ")}
              </span>
            ))}
          </p>
        </header>

        <div className={shared.controls}>
          <input
            type="search"
            className={shared.filter}
            placeholder="Filter by name"
            aria-label="Filter by name"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <Segmented label="Background" options={BACKDROPS} value={backdrop} onChange={setBackdrop} />
          <Segmented label="Palette" options={paletteOptions} value={palette} onChange={setPalette} />
          <Segmented label="Subject" options={subjectOptions} value={subject} onChange={setSubject} />
          <span className={shared.count}>
            {rows.length === data.styles.length
              ? `${data.styles.length} styles`
              : `${rows.length} of ${data.styles.length}`}
          </span>
        </div>

        <ol className={styles.list}>
          {rows.map(({ style, number, images }) => (
            <li key={style.slug} className={styles.style}>
              <div className={styles.styleHead}>
                <h2 className={styles.styleName}>
                  <span className={shared.number}>{number}</span> {style.label}
                </h2>
                <p className={styles.stylePrompt}>{style.prompt}</p>
              </div>
              <ul className={styles.images}>
                {images.map((image) => {
                  const p = data.palettes[image.palette];
                  return (
                    <li key={image.file}>
                      <button
                        type="button"
                        className={`${shared.tile} ${styles.tile}`}
                        data-backdrop={backdrop}
                        onClick={() => setOpen(image.file)}
                      >
                        <img
                          className={styles.thumb}
                          src={withBaseUrl(`/${IMAGE_DIR}/${image.file}`)}
                          width={image.width}
                          height={image.height}
                          loading="lazy"
                          alt={`${style.label}: ${SUBJECT_LABELS[image.subject]}, ${p.label.toLowerCase()}`}
                        />
                        <span className={`${shared.caption} ${styles.caption}`}>
                          <Swatches colors={p.colors} />
                          {SUBJECT_LABELS[image.subject]}, {p.label.toLowerCase()}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ol>
        {!rows.length && <p className={shared.empty}>No styles match.</p>}

        {openIndex >= 0 && (
          <Detail data={data} shown={all[openIndex]} onClose={() => setOpen(null)} onStep={step} />
        )}
      </main>
    </Layout>
  );
}
