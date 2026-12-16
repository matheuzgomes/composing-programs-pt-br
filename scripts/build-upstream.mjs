import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync, rmSync } from 'node:fs';
import { basename, dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { collectInlineDiagrams, mdastToMarkdown } from './mdast-to-md.mjs';

/**
 * @typedef {{slug: string, title: string}} PageEntry
 */

/**
 * @typedef {{title: string, sha256: string}} ManifestEntry
 */

const RUNTIME_FILE = 'pytutor-runtime.js';
const RUNTIME_MARKER = "<iframe class='env-diagram-runtime'";
const REPO_ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const JSON_DIR = join(REPO_ROOT, 'upstream', 'json');
const ASSET_DIR = join(REPO_ROOT, 'upstream', 'assets');
const EN_DIR = join(REPO_ROOT, 'upstream', 'en');
const MANIFEST_PATH = join(REPO_ROOT, 'upstream', 'manifest.json');
const IMG_DIR = join(REPO_ROOT, 'docs', 'public', 'img');
const DIAGRAM_DIR = join(REPO_ROOT, 'docs', 'public', 'diagrams');
const DIAGRAM_COMMENTS = Object.entries(readJson(join(REPO_ROOT, 'scripts', 'diagram-comments.json')));

/** @type {Set<string>} */
const IMAGE_EXTENSIONS = new Set(['.png', '.svg', '.jpg', '.gif']);

/**
 * Reads and parses a JSON file.
 * @param {string} path Absolute path of the file.
 * @returns {any} The parsed value.
 */
function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

/**
 * Wraps a Python Tutor HTML fragment into a standalone document, with its code comments translated.
 * @param {string} fragment HTML fragment from upstream assets.
 * @returns {string} A complete HTML document.
 */
function wrapDiagram(fragment) {
  const diagram = DIAGRAM_COMMENTS.reduce(
    (html, [english, portuguese]) => html.replaceAll(english, portuguese),
    splitRuntime(fragment).diagram,
  );
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{margin:0;font-family:sans-serif}</style><script src="./${RUNTIME_FILE}"></script></head><body>${diagram}</body></html>`;
}

/**
 * Separates the shared Python Tutor runtime frame from the diagram frame of a fragment.
 * @param {string} fragment HTML fragment from upstream.
 * @returns {{runtime: string | null, diagram: string}} The runtime script, installed on its own window, and the diagram markup.
 */
function splitRuntime(fragment) {
  const start = fragment.indexOf(RUNTIME_MARKER);
  if (start < 0) return { runtime: null, diagram: fragment };
  const end = fragment.indexOf('</iframe>', start) + '</iframe>'.length;
  const srcdoc = /srcdoc="([^"]*)"/.exec(fragment.slice(start, end))?.[1] ?? '';
  const doc = srcdoc.replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&#39;', "'").replaceAll('&amp;', '&');
  const script = /<script>([\s\S]*)<\/script>/.exec(doc)?.[1] ?? '';
  return { runtime: script.replace('var p=window.parent;', 'var p=window;'), diagram: fragment.slice(0, start) + fragment.slice(end) };
}

/**
 * Converts every page to English Markdown and records it in the manifest.
 * @param {PageEntry[]} pages Pages to convert, including the index.
 * @returns {Record<string, ManifestEntry>} Manifest entries keyed by slug.
 */
function convertPages(pages) {
  /** @type {Record<string, ManifestEntry>} */
  const manifest = {};
  for (const { slug, title } of pages) {
    const json = readJson(join(JSON_DIR, `${slug}.json`));
    writeFileSync(join(EN_DIR, `${slug}.md`), mdastToMarkdown(json.mdast, { title }));
    for (const [name, fragment] of collectInlineDiagrams(json.mdast)) {
      writeFileSync(join(DIAGRAM_DIR, name), wrapDiagram(fragment));
    }
    manifest[slug] = { title, sha256: json.sha256 };
  }
  return manifest;
}

/**
 * Copies image assets and wraps HTML diagram fragments as standalone documents.
 * @returns {{images: number, diagrams: number}} Counts of files written.
 */
function copyAssets() {
  let images = 0;
  let diagrams = 0;
  for (const file of readdirSync(ASSET_DIR)) {
    const ext = extname(file);
    if (IMAGE_EXTENSIONS.has(ext)) {
      copyFileSync(join(ASSET_DIR, file), join(IMG_DIR, file));
      images += 1;
    } else if (ext === '.html') {
      const fragment = readFileSync(join(ASSET_DIR, file), 'utf8');
      const { runtime } = splitRuntime(fragment);
      if (runtime) writeFileSync(join(DIAGRAM_DIR, RUNTIME_FILE), runtime);
      writeFileSync(join(DIAGRAM_DIR, `${basename(file, ext)}.html`), wrapDiagram(fragment));
      diagrams += 1;
    }
  }
  return { images, diagrams };
}

/**
 * Builds the English Markdown pages, the manifest and the public assets.
 * @returns {void}
 */
function main() {
  const project = readJson(join(JSON_DIR, '_config.json')).projects[0];
  const pages = [
    { slug: project.index, title: project.title },
    ...project.pages
      .filter((page) => page.slug !== undefined)
      .map((page) => ({ slug: page.slug, title: page.title })),
  ];
  for (const dir of [EN_DIR, IMG_DIR, DIAGRAM_DIR]) {
    rmSync(dir, { recursive: true, force: true });
    mkdirSync(dir, { recursive: true });
  }

  const manifest = convertPages(pages);
  const sorted = Object.fromEntries(Object.keys(manifest).sort().map((slug) => [slug, manifest[slug]]));
  writeFileSync(MANIFEST_PATH, `${JSON.stringify(sorted, null, 2)}\n`);

  const { images, diagrams } = copyAssets();
  console.log(`pages: ${pages.length}, images: ${images}, diagrams: ${diagrams}`);
}

main();
