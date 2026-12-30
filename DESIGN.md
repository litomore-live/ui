# LitoMore Live UI

Apply these rules to the interface the user requests. Work in the host project's language, framework and native control system. Preserve its copy, actions, navigation, data bindings and accessibility semantics. Limit changes to the requested surface. A request for one control should produce one control.

Aim for a playful pixel-art desktop with quiet, legible working areas. Concentrate decorative details around the edges and in title bars. Give the task itself plenty of white space. Use logical units such as CSS px, pt or dp and respect platform font scaling and minimum hit areas.

## Colors

| Name     | Hex     | Role                                  |
| -------- | ------- | ------------------------------------- |
| Ink      | #30203E | Text, outlines and hard shadows       |
| Paper    | #F5EFFF | Page background and graph paper       |
| White    | #FFFFFF | Panels, fields and secondary actions  |
| Lavender | #C5A6FF | Primary actions and selected items    |
| Pink     | #FFB9D4 | Accent actions and slider thumbs      |
| Mint     | #B6EDDB | Positive feedback and status          |
| Yellow   | #FFE483 | Small highlights and sparkles         |
| Violet   | #7943C6 | Keyboard focus ring on light surfaces |

Use ink on pastel fills. Keep one primary action per group. Pair each status with text or a recognizable symbol. On a dense screen, reserve the pastel fills for selection, headings and feedback. Honor system contrast settings.

## Typography

Use system sans for controls and reading. Start with 14–16 for body text, 12–13 for hints, 16–20 bold for panel titles and 24–28 bold for page headings. Make actions semibold or bold. Use line heights of 1.5 for body text and 1.25 for headings. Use tabular numerals for changing values and monospace for code.

Reserve Jersey 10 for brand lettering. Slant it 8° to the right and add a hard pink shadow (#FF5BBD) offset 0.05em right and down. Fall back to a pixel font or system sans.

## Borders and shadows

Draw a 2-unit ink outline. Use a 6-unit radius on controls with a solid ink shadow offset 2 right and 2 down. Give panels a 10-unit radius and a 4-by-4 offset. Use zero blur and spread. Keep inputs, status badges and passive surfaces flat. Separate groups with a thin, pale lavender rule. A dashed divider can separate a preview from its tools.

## Spacing

Start with a 4-unit step. Use 4 between tightly coupled details, 8 between an icon and label, 12 between actions, 16 inside compact panels and 24 between groups. For buttons, pair heights of 34, 42 and 50 with horizontal padding of 12, 16 and 20 respectively. Allow room for text to grow and for shadows and focus rings to extend beyond the control.

## Motion and states

On pointer hover, lighten the fill and lift a raised action by 1 unit. On press, move it 2 units right and down from rest to meet its shadow, hiding the shadow. Restore it on release or cancellation. Draw a 3-unit violet keyboard focus ring with a clear gap. Disabled actions lose their shadow and ignore activation. Keep labels readable. For reduced motion use fill and shadow changes alone. Preserve native keyboard, touch and assistive technology behavior.

## Pixel art

Draw silhouettes on an integer grid with flat fills and stepped ink contours. Add a small white glint and a single darker shade if needed. Scale uniformly with nearest-neighbor sampling. Use a heart, sparkle or speech bubble sparingly near the identity or an empty state. Keep decorative art clear of controls and hide it from assistive technology. Give meaningful images an accessible name.

## Layout

Start with the host's navigation and reading order. Place white panels on pale paper. Use a faint 24-unit square grid behind introductory artwork and a solid background behind text. Group related controls under a pastel title bar with a dark lower edge. Align labels and values consistently. On narrow screens simplify artwork first, wrap actions and stack panels in task order.

For modal dialogs, use a lavender title bar and a translucent plum backdrop. Keep the title and actions visible while the body scrolls. Move focus inside when opening, support cancellation and restore focus to the opener when closing.

For an unfamiliar component, start with the closest platform control. Give actions depth, keep editable content flat and mark selection with a symbol and a lavender fill. For example, a date picker can use a flat month grid, raised navigation buttons and a marked selected date. Check long translations, large text, visible focus and each supported input method before shipping.

<!-- SPDX-License-Identifier: CC0-1.0 -->
