# Gallery development

Use Node.js 24 or newer. Run `npm ci` and `npm run dev` to start Vite.

Edit `DESIGN.md` to update the preview, copied design prompt and download. The Foundations swatches read the name and hex columns of its color table. Keep the Chinese names in `src/foundations.tsx` in sync.

1. Write a standalone rule in `prompts/components`. Keep example labels, counts and actions in the preview. The gallery adds the selected settings for Buttons. For scenes, put the task in `prompts/use-cases` and let the gallery append `DESIGN.md`. For stickers, put the subject in `prompts/stickers` and let the gallery append the sticker base prompt.
2. Add an MIT example in `src/examples.tsx` or an original CC0 sticker in `artwork/`. The root `DESIGN.md` and all prompts use CC0. Keep borrowed artwork in `src/assets` and preserve its license notices.
3. Register the entry and its English and Chinese labels in `src/catalog.ts`. Its ID must match the Markdown filename without the extension. For stickers, match the license label to the notice embedded in the SVG's `<metadata>`.
4. Try the control with a keyboard and a narrow viewport. Check that the copied prompt matches the preview and preserves the host project’s behavior. Run `npm test` to lint, type-check, build and test the generated site.

Run `npm run preview` after building and open the printed URL (by default `/ui/`). The build renders each section as English and Simplified Chinese HTML and writes `dist/sitemap.xml`. Check both languages with JavaScript disabled. The gallery, navigation and license links should still be readable.

Routes live in `src/pages.ts`. The build replaces the default metadata from `<title>` through `<!--page-head-end-->` in `index.html` with the per-page metadata in `src/prerender.tsx`.

## GitHub Actions

[Test](.github/workflows/test.yml) runs `npm test` on Node.js 24 and 26 for branch pushes and pull requests that affect the site or its checks. The [site tests](test/site.test.mjs) check the sitemap, rendered pages, localized URLs, internal links and sharing images.

Select **GitHub Actions** under **Settings → Pages → Build and deployment → Source**. When site inputs or the deployment workflow change on `main`, [GitHub Pages](.github/workflows/pages.yml) runs `npm test` on Node.js 24 with the published base URL and deploys the tested `dist/` directory. Both workflows also support manual runs from the Actions tab.

Changes limited to the README, contributor guide or social image prompts skip both workflows. The gallery reads `DESIGN.md` and `prompts/*/*.md` at build time, so changes to those files trigger both workflows on `main`.

## Sharing images

| Destination           | Export                                        | Generation prompt                                          |
| --------------------- | --------------------------------------------- | ---------------------------------------------------------- |
| Website link previews | [1200 × 630 PNG](public/social/opengraph.png) | [Open Graph](prompts/social/opengraph.txt)                 |
| GitHub repository     | [1280 × 640 PNG](.github/social-preview.png)  | [Social preview](prompts/social/github-social-preview.txt) |

Generate the pair in this order with the built-in image generator. Resize each output proportionally with Lanczos resampling and export an opaque RGB PNG.

1. For the dark GitHub preview, use [streamer.webp](src/assets/streamer.webp) as the only reference. Resize the 1774 × 887 original to 1280 × 640 and keep the file below 1 MB.
2. For the light Open Graph image, use the exported [dark preview](.github/social-preview.png) as the only edit target. Resize the 1731 × 909 result to 1200 × 630.

Both previews use “Pastel pixels, one prompt away.” The [dark](prompts/social/edits/github-social-preview.txt) and [light](prompts/social/edits/opengraph.txt) edit prompts replaced the previous slogan on the [earlier designs](prompts/social/archive/). After resizing, only the new text areas were copied onto the original exports. The dark patch was 548 × 55 at (35, 452) and the light patch was 509 × 52 at (31, 432).

The Pages workflow supplies the published base URL for navigation, assets, search metadata and sharing tags. Local builds use the default in `.env`. Set `VITE_SITE_URL` without a trailing slash to build for another host. To update the repository preview, upload `.github/social-preview.png` under **Settings → Social preview** on GitHub.
