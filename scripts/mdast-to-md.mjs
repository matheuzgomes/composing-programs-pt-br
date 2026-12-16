import { createHash } from 'node:crypto';
import { extname } from 'node:path';

/**
 * @typedef {{type: string, value?: string, children?: MdNode[], [key: string]: any}} MdNode
 */

/**
 * @typedef {{footnotes: string[]}} Ctx
 */

/** @type {Set<string>} */
const INLINE_TYPES = new Set([
  'text',
  'emphasis',
  'strong',
  'inlineCode',
  'inlineMath',
  'link',
  'crossReference',
  'footnoteReference',
  'break',
  'image',
]);

/**
 * File name of a diagram embedded as HTML in an output, derived from its content.
 * @param {string} html The embedded HTML fragment.
 * @returns {string} A stable `<hash>.html` name.
 */
export function inlineDiagramName(html) {
  return `${createHash('sha256').update(html).digest('hex').slice(0, 32)}.html`;
}

/**
 * Collects the diagrams whose HTML is embedded in output nodes instead of stored as a file.
 * @param {MdNode} root The page tree.
 * @returns {Map<string, string>} Diagram file name to its HTML fragment.
 */
export function collectInlineDiagrams(root) {
  /** @type {Map<string, string>} */
  const found = new Map();
  /** @param {MdNode} node */
  const walk = (node) => {
    const html = node.type === 'output' ? node.jupyter_data?.data?.['text/html']?.content : undefined;
    if (html) found.set(inlineDiagramName(html), html);
    (node.children ?? []).forEach(walk);
  };
  walk(root);
  return found;
}

/**
 * Returns the served file name of an asset URL.
 * @param {string} url Asset URL such as `/3ed/build/abc.svg`.
 * @returns {string} The last path segment, such as `abc.svg`.
 */
export function assetName(url) {
  return url.slice(url.lastIndexOf('/') + 1);
}

/**
 * Escapes characters that Markdown or math would otherwise interpret.
 * @param {string} text Raw text from a `text` node.
 * @returns {string} Text safe to place in a paragraph.
 */
function escapeText(text) {
  return text.replace(/[\\*_`[\]<$]/g, (ch) => `\\${ch}`);
}

/**
 * Returns the longest backtick run in a string, or zero when there is none.
 * @param {string} value Text to inspect.
 * @returns {number} Length of the longest backtick run.
 */
function longestBacktickRun(value) {
  const runs = value.match(/`+/g) ?? [];
  return Math.max(0, ...runs.map((run) => run.length));
}

/**
 * Renders a fenced code block whose fence is longer than any backtick run in the value.
 * @param {string} lang Info string placed after the opening fence.
 * @param {string} value Code content.
 * @returns {string} The fenced block without a trailing newline.
 */
function renderFence(lang, value) {
  const body = value.replace(/\n$/, '');
  const fence = '`'.repeat(Math.max(3, longestBacktickRun(body) + 1));
  return `${fence}${lang}\n${body}\n${fence}`;
}

/**
 * Renders inline code with a backtick fence longer than any run inside it.
 * @param {string} value Code content.
 * @returns {string} The inline code span.
 */
function renderInlineCode(value) {
  const fence = '`'.repeat(longestBacktickRun(value) + 1);
  const pad = value.startsWith('`') || value.endsWith('`') ? ' ' : '';
  return `${fence}${pad}${value}${pad}${fence}`;
}

/**
 * Prefixes every line of a text with a blockquote marker.
 * @param {string} text Rendered block content.
 * @returns {string} The quoted text.
 */
function quoteLines(text) {
  return text
    .split('\n')
    .map((line) => (line ? `> ${line}` : '>'))
    .join('\n');
}

/**
 * Maps an included file's extension to a code fence language.
 * @param {string} file Path of the included file.
 * @returns {string} The fence language, or an empty string.
 */
function langForFile(file) {
  const ext = extname(file);
  if (ext === '.py') return 'python';
  if (ext === '.gleam') return 'gleam';
  return '';
}

/**
 * Renders an image as a Markdown image pointing at the copied asset.
 * @param {MdNode} node An `image` node.
 * @returns {string} The Markdown image.
 */
function renderImage(node) {
  return `![${node.alt ?? ''}](/img/${assetName(node.url)})`;
}

/**
 * Renders one Jupyter output as a diagram tag or a text block.
 * @param {MdNode} node An `output` node.
 * @returns {string} The rendered output, or an empty string when it has no displayable data.
 */
function renderOutput(node) {
  const data = node.jupyter_data?.data ?? {};
  const htmlPath = data['text/html']?.path;
  if (htmlPath) return `<EnvDiagram src="/diagrams/${assetName(htmlPath)}" />`;
  const htmlContent = data['text/html']?.content;
  if (htmlContent) return `<EnvDiagram src="/diagrams/${inlineDiagramName(htmlContent)}" />`;
  const text = data['text/plain']?.content;
  return text === undefined ? '' : renderFence('text', text);
}

/**
 * Renders a GFM table; the first row is the header.
 * @param {MdNode} node A `table` node.
 * @returns {string} The table.
 */
function renderTable(node) {
  const rows = node.children.map((row) =>
    row.children.map((cell) => renderInline(cell.children ?? []).replace(/\|/g, '\\|')),
  );
  const [header, ...body] = rows;
  const separator = `| ${header.map(() => '---').join(' | ')} |`;
  const lines = [header, ...body].map((cells) => `| ${cells.join(' | ')} |`);
  return [lines[0], separator, ...lines.slice(1)].join('\n');
}

/**
 * Renders a list item, indenting continuation lines under its marker.
 * @param {MdNode} item A `listItem` node.
 * @param {string} marker Bullet or number marker, including the trailing space.
 * @param {Ctx} ctx Conversion context.
 * @returns {string} The rendered item.
 */
function renderItem(item, marker, ctx) {
  const separator = item.spread ? '\n\n' : '\n';
  const body = renderItemChildren(item.children, ctx).join(separator);
  const [first, ...rest] = body.split('\n');
  const pad = ' '.repeat(marker.length);
  return [`${marker}${first}`, ...rest.map((line) => (line ? `${pad}${line}` : ''))].join('\n');
}

/**
 * Renders the children of a list item, grouping consecutive inline nodes into one paragraph.
 * @param {MdNode[]} children Children of a `listItem`.
 * @param {Ctx} ctx Conversion context.
 * @returns {string[]} Non-empty rendered parts.
 */
function renderItemChildren(children, ctx) {
  /** @type {string[]} */
  const parts = [];
  /** @type {MdNode[]} */
  let inlineRun = [];
  for (const child of children) {
    if (INLINE_TYPES.has(child.type)) {
      inlineRun.push(child);
      continue;
    }
    if (inlineRun.length > 0) {
      parts.push(renderInline(inlineRun));
      inlineRun = [];
    }
    parts.push(renderBlock(child, ctx));
  }
  if (inlineRun.length > 0) parts.push(renderInline(inlineRun));
  return parts.filter((part) => part !== '');
}

/**
 * Renders an ordered or unordered list.
 * @param {MdNode} node A `list` node.
 * @param {Ctx} ctx Conversion context.
 * @returns {string} The list.
 */
function renderList(node, ctx) {
  const start = node.start ?? 1;
  const items = node.children.map((item, index) => {
    const marker = node.ordered ? `${start + index}. ` : '- ';
    return renderItem(item, marker, ctx);
  });
  return items.join(node.spread ? '\n\n' : '\n');
}

/**
 * Renders a quote container: its blockquote followed by the caption as a quoted line.
 * @param {MdNode} node A `container` node of kind `quote`.
 * @param {Ctx} ctx Conversion context.
 * @returns {string} The quote.
 */
function renderQuote(node, ctx) {
  const quote = node.children?.find((child) => child.type === 'blockquote');
  const caption = node.children?.find((child) => child.type === 'caption');
  const lines = quote ? [renderBlock(quote, ctx)] : [];
  if (caption) {
    const captionInline = renderInline((caption.children ?? []).flatMap((p) => p.children ?? []));
    lines.push(`>\n> — ${captionInline}`);
  }
  return lines.join('\n');
}

/**
 * Renders a footnote definition into the context, to be emitted at the end of the page.
 * @param {MdNode} node A `footnoteDefinition` node.
 * @param {Ctx} ctx Conversion context.
 * @returns {string} An empty string, because the definition is deferred.
 */
function collectFootnote(node, ctx) {
  const body = renderBlocks(node.children, ctx);
  const [first, ...rest] = body.split('\n');
  const lines = [`[^${node.identifier}]: ${first}`, ...rest.map((line) => (line ? `    ${line}` : ''))];
  ctx.footnotes.push(lines.join('\n'));
  return '';
}

/**
 * Renders a list of block nodes separated by one blank line, skipping empty results.
 * @param {MdNode[]} nodes Block nodes.
 * @param {Ctx} ctx Conversion context.
 * @returns {string} The rendered blocks.
 */
function renderBlocks(nodes, ctx) {
  return nodes
    .map((node) => renderBlock(node, ctx))
    .filter((part) => part !== '')
    .join('\n\n');
}

/**
 * Renders a block-level mdast node.
 * @param {MdNode} node Any block-level node.
 * @param {Ctx} ctx Conversion context.
 * @returns {string} The rendered block, or an empty string when nothing is emitted.
 * @throws {Error} When the node type is not supported.
 */
function renderBlock(node, ctx) {
  switch (node.type) {
    case 'root':
      return renderBlocks(node.children ?? [], ctx);
    case 'block':
      if (node.visibility === 'remove') return '';
      if (node.kind !== undefined && node.kind !== 'notebook-code') {
        throw new Error(`unsupported mdast node: ${node.type}`);
      }
      return renderBlocks(node.children ?? [], ctx);
    case 'div':
      return renderBlocks(node.children ?? [], ctx);
    case 'container':
      return node.kind === 'quote'
        ? renderQuote(node, ctx)
        : renderBlocks(node.children ?? [], ctx);
    case 'heading': {
      const level = Math.max(2, node.depth);
      const id = node.html_id ? ` {#${node.html_id}}` : '';
      return `${'#'.repeat(level)} ${renderInline(node.children ?? [])}${id}`;
    }
    case 'paragraph':
      return renderInline(node.children ?? []);
    case 'list':
      return renderList(node, ctx);
    case 'code':
      return node.visibility === 'remove' ? '' : renderFence(node.lang ?? '', node.value);
    case 'outputs':
      return renderBlocks(node.children ?? [], ctx);
    case 'output':
      return renderOutput(node);
    case 'math':
      return `$$\n${node.value}\n$$`;
    case 'image':
      return renderImage(node);
    case 'iframe':
      return `<iframe src="${node.src}" title="${node.title}" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>`;
    case 'blockquote':
      return quoteLines(renderBlocks(node.children ?? [], ctx));
    case 'table':
      return renderTable(node);
    case 'footnoteDefinition':
      return collectFootnote(node, ctx);
    case 'include':
      return renderFence(
        langForFile(node.file),
        (node.children ?? []).map((child) => child.value).join('\n'),
      );
    case 'thematicBreak':
      return '---';
    default:
      throw new Error(`unsupported mdast node: ${node.type}`);
  }
}

/**
 * Renders a sequence of inline nodes.
 * @param {MdNode[]} nodes Inline nodes.
 * @returns {string} The concatenated Markdown.
 */
function renderInline(nodes) {
  return nodes.map((node) => renderInlineNode(node)).join('');
}

/**
 * Renders one inline mdast node.
 * @param {MdNode} node An inline node.
 * @returns {string} The Markdown for the node.
 * @throws {Error} When the node type is not supported.
 */
function renderInlineNode(node) {
  switch (node.type) {
    case 'text':
      return escapeText(node.value ?? '');
    case 'emphasis':
      return `*${renderInline(node.children ?? [])}*`;
    case 'strong':
      return `**${renderInline(node.children ?? [])}**`;
    case 'inlineCode':
      return renderInlineCode(node.value ?? '');
    case 'inlineMath':
      return `$${node.value}$`;
    case 'link':
      return `[${renderInline(node.children ?? [])}](${node.url})`;
    case 'crossReference': {
      const base = node.url ?? '';
      const target = node.html_id ? `${base}#${node.html_id}` : base;
      return `[${renderInline(node.children ?? [])}](${target})`;
    }
    case 'footnoteReference':
      return `[^${node.identifier}]`;
    case 'break':
      return '<br>';
    case 'image':
      return renderImage(node);
    default:
      throw new Error(`unsupported mdast node: ${node.type}`);
  }
}

/**
 * Converts an MyST mdast tree into a VitePress Markdown page with frontmatter and an h1 title.
 * @param {object} root The `mdast` root node of a page.
 * @param {{title: string}} opts Page options; `title` is the page title.
 * @returns {string} The Markdown document, ending with a single newline.
 */
export function mdastToMarkdown(root, opts) {
  /** @type {Ctx} */
  const ctx = { footnotes: [] };
  const body = renderBlock(/** @type {MdNode} */ (root), ctx);
  const blocks = [`# ${opts.title}`, body, ...ctx.footnotes].filter((part) => part !== '');
  const text = `---\ntitle: ${JSON.stringify(opts.title)}\n---\n\n${blocks.join('\n\n')}\n`;
  return text
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/, ''))
    .join('\n');
}
