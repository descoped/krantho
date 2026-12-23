# Changelog

Every krantho release, newest first. Versions follow [semver.org](https://semver.org); a release's tag is
`vMAJOR.MINOR.PATCH`.

## 1.1.6 - 2026-12-23

### Fixed

- `@krantho/core` reads a body's `## ` section headings in linear time. Its heading pattern backtracked without end
  on a long line of spaces, so a single line in a page body could hold up the server.
- Trailing slashes are trimmed in linear time where a `/\/+$/` pattern was quadratic on a long run of slashes: the
  public URL of `@krantho/media-gcs` and `@krantho/media-s3`, the `@id`s `@krantho/seo` builds, and the route
  slugs of `@krantho/config`.

### Changed

- `@krantho/server` accepts `@vercel/functions` 3 or 4 as its optional peer; its tag purges work the same with both.
- `@krantho/media-vercel-blob` is on `@vercel/blob` 3. Like krantho, it requires Node.js 22.
- Studio's image editor is on `react-image-crop` 12: the crop stays inside the image however far the pointer moves.
- `create-krantho` pins TypeScript to `~7.0.2` in the Next.js projects it creates.
- Dependency updates, among them Next.js 16.5.3, SvelteKit 3.6, Svelte 5.63, Milkdown 7.26.1, `@xyflow/react` 13.1,
  Vite 8.4.5, shiki 4.8, postgres 4.3 and the AWS SDK 3.1195.

## 1.1.5 - 2026-12-03

### Changed

- `create-krantho` scaffolds the current releases: Next.js 16.5, SvelteKit 3.4, Svelte 5.60, Vite 8.4, MUI 9.6 and
  `@sveltejs/adapter-auto` 9. With adapter-auto 9, a SvelteKit site deployed to Cloudflare builds for Cloudflare
  Workers rather than Cloudflare Pages.
- Studio's graph canvas is built on `@xyflow/react` 13 and keeps its margin around the graph. The canvas follows
  Studio's light or dark theme as before.
- The status icons of the graph's property rows (missing required, missing recommended, set) are labelled images,
  so screen readers announce them by their label.
- Dependency updates, among them Next.js 16.5, SvelteKit 3.4.1, Svelte 5.60, Vite 8.4.1, Vitest 5.1.2, marked 18.4,
  DOMPurify 3.5.1, postgres 4.2, `@vercel/functions` 3.12, the AWS SDK 3.1184 and sharp 0.35.6.

### Security

- `@krantho/media-vercel-blob` reaches `cross-spawn` through `@vercel/blob`, and cross-spawn 7.0 allows command
  injection on Windows when it spawns batch files (GHSA-ghv9-86vm-4v8m). A fresh install resolves the fixed 7.1;
  a project with an older lockfile updates it with `pnpm update cross-spawn` (or `npm update cross-spawn`).

## 1.1.4 - 2026-11-25

### Fixed

- The image cache key of the static starter's Pages workflow also follows `krantho.config.ts` and the project's
  lockfile, so copies remade after a quality change or a krantho upgrade are saved for the next run instead of
  being encoded again on every deploy.
- `prepareImages()` writes its manifest even when `public/` has no images, so the workflow's cache always has a
  folder to save and no longer warns that the path does not exist.

### Changed

- Dependency updates: `@sveltejs/kit` 3.2.1, `@sveltejs/adapter-node` 6.0.5, `@sveltejs/adapter-vercel` 7.0.5,
  `@sveltejs/package` 3.0.3, `@vercel/functions` 3.11.3, `dompurify` 3.4.18.

## 1.1.3 - 2026-11-22

### Changed

- `@krantho/static` copies images at its own widths, `STATIC_IMAGE_WIDTHS`: 320, 480, 640, 750, 828, 1080, 1200,
  1536, 1920 and 2048, from a phone in portrait to a content column on a 2× laptop or desktop. Each image is
  copied at the widths narrower than itself and its own width, up to 2048. `prepareImages({ widths })` replaces
  the list. The server's `media.image.presets` and `maxWidth` no longer shape static copies; quality still comes
  from `media.image.quality`.
- An image is decoded once for all its copies, and its copies are kept while its content is the same (a hash of
  its bytes, not its date), so a fresh CI checkout reuses copies restored from a cache. Only missing copies of
  an unchanged image are made.
- The static starter's Pages workflow caches `public/_krantho` between runs, so a deploy encodes only new and
  changed images.

### Fixed

- An image whose markdown gives a width in pixels (`<img width="340">`) gets that width as its `sizes`, so the
  browser picks a copy for it rather than for the content column. A percentage width keeps the column's.
- An image sharp cannot read is served as it is, with a warning, and no longer fails the build.
- Only a static site's `.gitignore` lists `public/_krantho/`; Next.js and SvelteKit projects get the one they had.
- The image cache key of the Pages workflow reads upper-case extensions (`.PNG`).

## 1.1.2 - 2026-11-22

### Added

- `prepareImages()` from `@krantho/static/images` gives each PNG, JPEG and WebP in `public/` AVIF and WebP copies
  at the widths the server serves its media at (`media.image.presets`, and the image's own width up to
  `media.image.maxWidth`), at `media.image.quality`, in `public/_krantho/images/` with a manifest. A copy is
  remade when its image or the settings change.
- `createStaticSite()` reads the manifest into `site.rendering.images`, and takes `images.sizes` and
  `images.publicDir`. Each markdown image with copies renders as a `<picture>` with a `<source>` per format,
  the original as the fallback with its width and height, `decoding="async"`, and `loading="lazy"` after the
  first image.
- `pictureImages()` in `@krantho/core`, and an `images` option on `renderContent()`, `MarkdownProcessor` and
  `initServerLoader()`.
- The static starter runs `prepareImages()` from `next.config.ts` on build and dev, and ignores
  `public/_krantho/` in git.

### Changed

- The krantho plugin's `start` and `content` skills cover static sites for GitHub Pages, including publishing a
  repository's existing `docs/` folder.

### Fixed

- The `@krantho/static` README passes `site.rendering` to `initServerLoader()`, so links between files and
  `atNotation` apply.

## 1.1.1 - 2026-11-14

### Added

- A collection's `indexFile` names the file read as its `index` document, such as `README.md`, the file GitHub
  shows for a folder. `index.md` is then not read.
- `createStaticSite()` returns `site.rendering` (`basePath`, `resolveUrl`, `atNotation`) for `initServerLoader()`.
  Relative links between markdown files (`setup.md#install`) go to their pages, and files beside them
  (`images/flow.png`) are served from the site's root. `createLinkResolver()` builds the same resolver.
- `renderContent()` and `MarkdownProcessor` take `resolveUrl`, and `initServerLoader()` takes `resolveUrl` and
  `atNotation`.

### Changed

- The `src` and `href` of raw `<img>` and `<a>` tags in markdown are rewritten as markdown links are, for the
  base path and the resolver.
- A static site's pages follow `content.atNotation`.
- The static starter writes no `.env`, and wide tables scroll on their own.

## 1.1.0 - 2026-11-13

### Added

- `@krantho/static`: a site built from its markdown to static files, for GitHub Pages or any file host.
  `createStaticSite()` gives the read loader, the pages to write (`params()`), `sitemapXml()`, `llmsTxt()`,
  `robotsTxt()` and the base path from `site.baseUrl`; `@krantho/static/base-path` exports `basePathOf()` for
  `next.config.ts`.
- `create-krantho` has a third choice, "Static site (Next.js, GitHub Pages)": a docs site with a grouped sidebar,
  a static export under the path Pages serves it at, and a GitHub Pages workflow.
- `@krantho/api` exports the sitemap, robots.txt and llms.txt builders, which take a `SeoFileSource` instead of a
  request.
- `renderContent()` and `initServerLoader()` take a `basePath`: root-relative links and images in markdown get it.

### Fixed

- On the filesystem provider, pages compose the structured data the `seo` section configures, held in memory;
  before, they fell back to the blog-post archetype with no site entities.
- The filesystem adapter dates each file by its last git commit (`dateOf`), so publish dates and the sitemap's
  `lastmod` no longer change with each checkout.
- Every package that depends on `glob` resolves 14.0.2 or later.

## 1.0.2 - 2026-11-13

### Fixed

- A content file removed from the repository deletes its document on the next deploy, unless an editor changed the
  document in Studio; a collection directory without files deletes nothing, and a checkpoint is taken first.
  Before, deleted and renamed files left their pages live and in the sitemap.
- `create-krantho` allows `better-sqlite3`'s native build under pnpm 10 (`onlyBuiltDependencies`) and pnpm 11+
  (`allowBuilds`), so a scaffolded pnpm project builds SQLite.

### Changed

- SvelteKit 3: the scaffolder and examples configure SvelteKit in its Vite plugin; `@krantho/ui-svelte` publishes a
  compiled `dist/`.
- postgres.js 4 is the supported Postgres client (`@krantho/server`'s peer range).
- Every dependency and tool is at its latest version: pnpm 12, TypeScript 7 (6 for the SvelteKit packages),
  Vitest 5, Node 26.

## 1.0.1 - 2026-11-13

### Fixed

- Next.js sites installed from npm start: `@krantho/server-next` imports `next/server`, `next/cache` and
  `next/headers` with their file extension, which Node's resolver needs when Next loads the package as an external.
  In 1.0.0 every page, the API and Studio answered 500.
- Studio is found under every package manager: `@krantho/server` depends on `@krantho/studio` and resolves it from
  its own dependencies, so `/studio` loads under pnpm's strict layout.

### Changed

- Every published package has a description, and packages are published through npm trusted publishing, with
  provenance.
- Dependencies are updated to their patched versions.

## 1.0.0 - 2026-11-12

The first public release, and the first on npm. Krantho grew through 0.x releases in a private repository; this
entry gathers what they built, and the changelog starts here.

### Added

- Content templates defined in code: a collection is a Zod schema, its documents are markdown with frontmatter.
  Code-defined fields are read-only; runtime fields extend them.
- Content in the repository: a new database imports the markdown, and every deploy imports new and changed files
  without overwriting an editor's change. Edits made in production come back to the repository as a branch.
- Drafts, publishing that promotes a saved version, append-only version history, edit locks, locales, and metadata
  (SEO included) versioned with each page.
- A media library with folders, tags, crop, hotspots and an image optimizer serving sized WebP and AVIF.
- Studio, the dashboard for editors, served at `/studio` by `@krantho/studio` on Next.js, SvelteKit and Express:
  Pulse, Site, Structure, Media and Setup; Live, Structure and Data modes; preview on the site; an assistant chat.
- Structured SEO: archetypes at site, collection, route and document scope composed into one JSON-LD graph,
  checked against Schema.org and search engine rules, with meta tags, Open Graph, sitemap, `robots.txt`,
  `llms.txt` and IndexNow.
- Enrichment of meta descriptions and Schema.org properties by a language model through `@krantho/ai`
  (Anthropic, OpenAI, Gemini, OpenRouter, Ollama), never overwriting an editor's values.
- Persistence on SQLite and Postgres with automatic migrations; media on local disk, Vercel Blob, S3-compatible
  stores and Google Cloud Storage.
- Page caching with Next.js ISR, optionally shared across instances, or at a CDN (CloudFront, Cloud CDN, Vercel)
  purged by tag; pages read the published version in-process.
- One typed configuration from `krantho.config.ts` and the environment.
- A REST API with an OpenAPI 3.1 specification, plugins, webhooks with retries, and sign-in by token or OpenID
  Connect; CI jobs sign in with their platform identity.
- One-install bundles per framework (`@krantho/next`, `@krantho/sveltekit`, `@krantho/node`), UI packages for
  React, MUI, Tailwind and Svelte, the `krantho` command-line tool, the Claude Code plugin with its skills, and
  the `create-krantho` scaffolder.
