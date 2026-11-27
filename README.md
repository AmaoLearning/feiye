# Feiye 扉页

A single-page academic homepage built with Astro, with Feiye's serif typography,
date-aligned lists, and text navigation. The included content is fictional.
Each editable data file contains a complete example you can replace.

## Edit the examples

| File | Content and example |
| --- | --- |
| [`src/site.config.json`](src/site.config.json) | Site URL, blog URL and label, and six section switches. Set a section such as `"news": false` to omit its content and navigation link at build time. |
| [`src/data/profile.json`](src/data/profile.json) | Name, role, affiliation, and labeled links. The example uses `mailto:avery@example.org` for an email link. |
| [`src/data/intro.md`](src/data/intro.md) | The About biography. Use Markdown paragraphs and links. |
| [`src/data/news.json`](src/data/news.json) | Dated updates. Each entry has `date` and `text`. |
| [`src/data/experience.json`](src/data/experience.json) | Positions with `date`, `title`, and `company`. The example demonstrates optional `location` and `description`. |
| [`src/data/education.json`](src/data/education.json) | Degrees with `date`, `title`, and `school`. The example shows how to write an ongoing degree. |
| [`src/data/publications.json`](src/data/publications.json) | Papers with `year`, `title`, `authors`, and `venue`. The example also provides a paper link and an expandable abstract. |

The homepage displays entries in file order. Empty lists omit their sections.
The Blogs switch controls the homepage section and its link. The destination
blog is hosted separately and can use a same-site path such as `/blog/` or a
full URL.

Optional images include a small portrait at `src/assets/portrait.jpg` and a
replacement favicon at [`public/feiye-favicon.ico`](public/feiye-favicon.ico).
The portrait also accepts PNG, WebP, AVIF, and JPEG. Only sections enabled in
the build appear in the generated HTML. Use private storage for drafts that
should also stay out of a public source repository.

## Build

Use the Node.js version in `.nvmrc`.

```sh
npm ci
npm run dev
npm run check
npm run build
```

The static site is built in `dist/`. See the
[Astro deployment guide](https://docs.astro.build/en/guides/deploy/github/)
for GitHub Pages setup.

Based on [MaxwelsDonc/feiye](https://github.com/MaxwelsDonc/feiye), licensed
under [MIT](LICENSE). The fonts have separate licenses in `public/fonts/`.
