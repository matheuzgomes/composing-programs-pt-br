import { test } from 'node:test';
import assert from 'node:assert/strict';
import { assetName, collectInlineDiagrams, inlineDiagramName, mdastToMarkdown } from './mdast-to-md.mjs';

/**
 * @param {...object} children Block nodes.
 * @returns {object} A root node.
 */
const root = (...children) => ({ type: 'root', children });

/**
 * @param {string} value Text content.
 * @returns {object} A text node.
 */
const text = (value) => ({ type: 'text', value });

/**
 * @param {...object} children Inline nodes.
 * @returns {object} A paragraph node.
 */
const para = (...children) => ({ type: 'paragraph', children });

/**
 * @param {object} node A root node.
 * @param {string} [title] Page title.
 * @returns {string} The rendered Markdown.
 */
const render = (node, title = 'T') => mdastToMarkdown(node, { title });

/**
 * @param {object} node A root node.
 * @returns {string} The body of a page rendered with title T.
 */
const body = (node) => {
  const out = render(node);
  return out.slice(out.indexOf('\n# T\n') + '\n# T\n'.length).trim();
};

test('heading with html_id keeps the anchor', () => {
  const out = body(root({ type: 'heading', depth: 2, html_id: 'x', children: [text('A')] }));
  assert.equal(out, '## A {#x}');
});

test('heading of depth 1 is demoted below the page title', () => {
  const out = body(root({ type: 'heading', depth: 1, children: [text('A')] }));
  assert.equal(out, '## A');
});

test('emphasis, strong, inline code and link render as Markdown', () => {
  const out = body(
    root(
      para(
        { type: 'emphasis', children: [text('e')] },
        text(' '),
        { type: 'strong', children: [text('s')] },
        text(' '),
        { type: 'inlineCode', value: 'a`b' },
        text(' '),
        { type: 'link', url: 'u', children: [text('t')] },
      ),
    ),
  );
  assert.equal(out, '*e* **s** ``a`b`` [t](u)');
});

test('text escapes Markdown and math characters', () => {
  assert.equal(body(root(para(text('2*3 $x [y]')))), '2\\*3 \\$x \\[y\\]');
});

test('inline and display math render with dollar delimiters', () => {
  assert.equal(body(root(para({ type: 'inlineMath', value: 'x^2' }))), '$x^2$');
  assert.equal(body(root({ type: 'math', value: 'a = b' })), '$$\na = b\n$$');
});

test('nested ordered list is indented under its unordered parent', () => {
  const nested = {
    type: 'list',
    ordered: true,
    start: 3,
    children: [{ type: 'listItem', children: [para(text('inner'))] }],
  };
  const out = body(
    root({
      type: 'list',
      ordered: false,
      children: [{ type: 'listItem', children: [para(text('outer')), nested] }],
    }),
  );
  assert.equal(out, '- outer\n  3. inner');
});

test('python code uses a python fence', () => {
  const out = body(root({ type: 'code', lang: 'python', value: 'x = 1' }));
  assert.equal(out, '```python\nx = 1\n```');
});

test('code containing a triple backtick uses a longer fence', () => {
  const out = body(root({ type: 'code', lang: '', value: 'a ```\nb' }));
  assert.equal(out, '````\na ```\nb\n````');
});

test('blocks and code with visibility remove are skipped', () => {
  const out = body(
    root(
      { type: 'block', visibility: 'remove', children: [para(text('secret'))] },
      { type: 'code', lang: '', value: 'hidden', visibility: 'remove' },
      para(text('shown')),
    ),
  );
  assert.equal(out, 'shown');
});

test('outputs with an html path become an EnvDiagram tag', () => {
  const out = body(
    root({
      type: 'outputs',
      children: [{ type: 'output', jupyter_data: { data: { 'text/html': { path: '/3ed/build/h1.html' } } } }],
    }),
  );
  assert.equal(out, '<EnvDiagram src="/diagrams/h1.html" />');
});

test('outputs with plain text become a text block', () => {
  const out = body(
    root({
      type: 'outputs',
      children: [{ type: 'output', jupyter_data: { data: { 'text/plain': { content: '1024' } } } }],
    }),
  );
  assert.equal(out, '```text\n1024\n```');
});

test('empty outputs render nothing', () => {
  assert.equal(body(root({ type: 'outputs', children: [] })), '');
});

test('image renders against the copied asset path', () => {
  const out = body(root({ type: 'image', url: '/3ed/build/i.svg', alt: 'd' }));
  assert.equal(out, '![d](/img/i.svg)');
  assert.equal(assetName('/3ed/build/abc.svg'), 'abc.svg');
});

test('iframe renders as an embedded frame', () => {
  const out = body(
    root({ type: 'iframe', src: 'https://example.com/v', title: 'Video', width: '100%' }),
  );
  assert.equal(
    out,
    '<iframe src="https://example.com/v" title="Video" width="100%" style="border:none;aspect-ratio:16/9" allowfullscreen></iframe>',
  );
});

test('cross reference links to the section anchor', () => {
  const out = body(
    root(
      para({
        type: 'crossReference',
        url: '/compound-data',
        html_id: 'linked-lists',
        children: [text('Section 2.3')],
      }),
    ),
  );
  assert.equal(out, '[Section 2.3](/compound-data#linked-lists)');
});

test('cross reference without url points at the anchor on this page', () => {
  const out = body(
    root(para({ type: 'crossReference', html_id: 'here', children: [text('here')] })),
  );
  assert.equal(out, '[here](#here)');
});

test('footnote reference is inline and its definition is emitted at the end', () => {
  const out = body(
    root(
      para(text('x'), { type: 'footnoteReference', identifier: 'repr' }),
      {
        type: 'footnoteDefinition',
        identifier: 'repr',
        children: [para(text('Repr text'))],
      },
      para(text('y')),
    ),
  );
  assert.equal(out, 'x[^repr]\n\ny\n\n[^repr]: Repr text');
});

test('quote container appends the caption as a quoted line', () => {
  const out = body(
    root({
      type: 'container',
      kind: 'quote',
      children: [
        { type: 'blockquote', children: [para(text('quote'))] },
        {
          type: 'caption',
          children: [
            para({
              type: 'link',
              url: 'https://arikaokrent.com/',
              children: [text('Arika Okrent')],
            }),
          ],
        },
      ],
    }),
  );
  assert.equal(out, '> quote\n>\n> — [Arika Okrent](https://arikaokrent.com/)');
});

test('table renders a GFM table with the first row as header', () => {
  const cell = (value) => ({ type: 'tableCell', children: [text(value)] });
  const out = body(
    root({
      type: 'table',
      children: [
        { type: 'tableRow', children: [cell('a'), cell('b')] },
        { type: 'tableRow', children: [cell('c'), cell('d|e')] },
      ],
    }),
  );
  assert.equal(out, '| a | b |\n| --- | --- |\n| c | d\\|e |');
});

test('include renders its code with a language from the file extension', () => {
  const out = body(
    root({ type: 'include', file: 'examples/link.py', children: [{ type: 'code', value: 'x = 1' }] }),
  );
  assert.equal(out, '```python\nx = 1\n```');
});

test('unknown node type throws', () => {
  assert.throws(() => render(root({ type: 'foo' })), {
    message: 'unsupported mdast node: foo',
  });
});

test('unknown inline node type throws', () => {
  assert.throws(() => render(root(para({ type: 'bar' }))), {
    message: 'unsupported mdast node: bar',
  });
});

test('output starts with frontmatter and the page title', () => {
  const out = render(root(para(text('x'))), '1.1 Getting Started');
  assert.ok(
    out.startsWith('---\ntitle: "1.1 Getting Started"\n---\n\n# 1.1 Getting Started\n\nx\n'),
  );
  assert.ok(out.endsWith('\n') && !out.endsWith('\n\n'));
});

test('blocks are separated by exactly one blank line', () => {
  const out = body(root(para(text('a')), para(text('b'))));
  assert.equal(out, 'a\n\nb');
});

const inlineHtmlOutput = {
  type: 'outputs',
  children: [
    {
      type: 'output',
      jupyter_data: {
        data: {
          'text/html': { content: '<iframe srcdoc="x"></iframe>' },
          'text/plain': { content: '<IPython.core.display.HTML object>' },
        },
      },
    },
  ],
};

test('outputs with embedded html become an EnvDiagram tag named by content hash', () => {
  const name = inlineDiagramName('<iframe srcdoc="x"></iframe>');
  assert.match(name, /^[0-9a-f]{32}\.html$/);
  assert.equal(body(root(inlineHtmlOutput)), `<EnvDiagram src="/diagrams/${name}" />`);
});

test('collectInlineDiagrams maps each embedded diagram name to its html', () => {
  const found = collectInlineDiagrams(root(inlineHtmlOutput));
  assert.deepEqual([...found], [[inlineDiagramName('<iframe srcdoc="x"></iframe>'), '<iframe srcdoc="x"></iframe>']]);
});
