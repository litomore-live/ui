# LitoMore Live UI

A pixel-inspired design system for AI-assisted development. Bring the style into an existing project using its own controls, language and framework. React powers the interactive gallery.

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

- **Use cases** combines a [scene prompt](prompts/use-cases) with the full design guide. The chat and mixer previews use in-memory sample data. They send no messages and leave system audio untouched.
- **Stickers** combines the [pixel art instructions](prompts/stickers/base.md) with a subject such as the [pixel heart](prompts/stickers/heart.md). Use the result in an image generator or download the SVG directly.

See [Contributing](CONTRIBUTING.md) to run the gallery or add examples.

## License

The gallery code and example components use the [MIT License](LICENSE). Keep the copyright and permission notices when distributing copies or substantial portions.

The [design guide](DESIGN.md), [prompts](prompts/LICENSE) (including configured prompts) and [original stickers](artwork/LICENSE) are dedicated to the public domain under CC0 1.0. You can copy, adapt and share them commercially or privately without attribution.

Each downloadable SVG includes its own notice. The pixel heart and cursor are CC0. The four stickers from blivechat-say retain their MIT notice, even though their prompts are CC0.

## Credits

- The streamer and favicon come from [LitoMore Live Assets](https://github.com/litomore-live/assets) under [CC0](public/licenses/cc0.txt).
- The brand icon and GitHub mark come from [website](https://github.com/litomore-live/website). The listener, radio, heart bubble and sparkle come from [blivechat-say](https://github.com/litomore-live/blivechat-say). Both projects use the [MIT license](public/licenses/mit.txt).
- [Cherry Bomb One](https://github.com/satsuyako/CherryBomb) is bundled under the [SIL Open Font License](public/licenses/cherry-bomb-one.txt).
- The guide preview uses [markdown-to-jsx](public/licenses/markdown-to-jsx.txt).
- The gallery includes [React, React DOM and Scheduler](public/licenses/react.txt) and [Lucide and Feather icons](public/licenses/lucide.txt).
