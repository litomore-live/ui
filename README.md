<a href="https://litomore-live.github.io/ui/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/social-preview.png">
    <img src="./public/social/opengraph.png" width="100%" alt="LitoMore Live UI — Pastel pixels, one prompt away.">
  </picture>
</a>

# LitoMore Live UI

[Explore the gallery](https://litomore-live.github.io/ui/) to try pastel pixel UI components and copy prompts for your own web or native app. Keep your existing framework, controls and interactions.

## [Built with LitoMore Live UI](https://litomore-live.github.io/ui/showcase/)

- **[blivechat-say](https://litomore-live.github.io/blivechat-say/)** — Try the text-to-speech console and assign voices to Bilibili Live viewers.
- **[LitoMore Live](https://litomore.live/)** — Browse stream notes and pick a voice for your chat messages.

## Style a project

Choose **View DESIGN.md** to read the [design guide](DESIGN.md) in the gallery. Use **Copy Markdown** to paste the full guide into a conversation, or **Download** to save it in your project. The **Copy design prompt** shortcut on the home page copies the same Markdown.

> Read DESIGN.md and style the preferences window of my macOS app. Use the existing SwiftUI views and preserve the settings, keyboard shortcuts and VoiceOver labels.

Explore **Foundations** to see the palette, type scale, borders, shadows, spacing, interaction states, pixel art and responsive layouts. Click a swatch to copy its hex value.

## Style one component

Use **Copy prompt** on a [component](prompts/components) card. Each prompt works on its own. Tell your assistant which control to change.

> Apply these rules to the sign-in button on the account screen. Keep the existing sign-in handler, translations and loading state.

The Buttons card shows three examples. Its shortcut copies a single medium primary button with a leading icon. Open **Playground** to choose the variant, size, icon placement and disabled state. The preview and prompt update together. The sample label and action stay in the gallery.

The [Dialog](src/dialog.tsx) example uses the same window as the design guide. Try choosing an avatar, then apply or cancel the change. The [dialog prompt](prompts/components/dialog.md) works with your own content and actions.

## Build a scene or sticker

- The simple examples in **Showcase** combine a [scene prompt](prompts/use-cases) with the full design guide. The chat and mixer previews use in-memory sample data. They send no messages and leave system audio untouched.
- **Stickers** combines the [pixel art instructions](prompts/stickers/base.md) with a subject such as the [pixel heart](prompts/stickers/heart.md). Use the result in an image generator or download the SVG directly.

See [Contributing](CONTRIBUTING.md) to run the gallery or add examples.

## License

The gallery code and example components use the [MIT License](LICENSE). Keep the copyright and permission notices when distributing copies or substantial portions.

The [design guide](DESIGN.md), [prompts](prompts/LICENSE) (including configured prompts) and [original stickers](artwork/LICENSE) are dedicated to the public domain under CC0 1.0. You can copy, adapt and share them commercially or privately without attribution.

Each downloadable SVG includes its own license notice. The pixel heart and cursor are CC0. The other stickers use MIT.
