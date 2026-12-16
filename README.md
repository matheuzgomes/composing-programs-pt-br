# Compondo Programas

Compondo Programas is an unofficial Brazilian Portuguese translation of the 3rd edition of
[Composing Programs](https://composingprograms.com/3ed/), the free online textbook by John DeNero.

> This is NOT an official translation. John DeNero did not review or endorse it.
> The author's text, in English, is at <https://composingprograms.com/3ed/>. If the two disagree, the original is right.

## Original work

| | |
|---|---|
| Title | Composing Programs, 3rd edition |
| Author | John DeNero |
| Original text | <https://composingprograms.com/3ed/> |
| License | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) |
| Based on | Structure and Interpretation of Computer Programs (SICP), 2nd edition, by Harold Abelson and Gerald Jay Sussman with Julie Sussman |

All credit for the book goes to its author. Mistakes in the Portuguese text belong to this repository, so report them
here and not to John DeNero.

## Status

All 24 pages imported from the original are translated: chapters 1 to 3 and the appendices. The translation is still
under review. The original is still being written, so new sections may appear there first.

## Read it online

The site is at <https://matheuzgomes.github.io/composing-programs-pt-br/>.

## Read it locally

You need Node.js and npm.

```bash
git clone https://github.com/matheuzgomes/composing-programs-pt-br.git
cd composing-programs-pt-br
npm install
npm run docs:dev
```

The site opens at `http://localhost:5173`.

## What changed from the original

- The text, the code comments and the docstrings are in Portuguese. The rest of the code is the same as the original.
- The book is built with [VitePress](https://vitepress.dev/) instead of the original site's tooling.
- Some broken links now point to the original site or to a working address.
- The embedded Gleam language tour is still in English.

## Repository layout

| Path | Content |
|---|---|
| `docs/` | Translated pages, with the same slugs as the original |
| `upstream/` | Original content, and the hash of each page to detect changes |
| `scripts/` | Converter from the original format to Markdown, and its tests (`npm test`) |

## Contributing

Open a pull request. It needs a passing build and the approval of the repository owner before it is merged.

Use the terms in [GLOSSARY.md](GLOSSARY.md). It is in Portuguese.

## License

The original text is copyright John DeNero, under
[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). This translation uses the same license: you can
share and adapt it with attribution, for non-commercial purposes, under the same terms. See [LICENSE](LICENSE).
