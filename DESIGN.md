# DitCraft Design System

## Direction
Matte obsidian architectural workspace inspired by Polar.sh restraint: stepped Zinc charcoal surfaces, whisper-subtle 1px hairline separation, high-contrast two-tone typography (pure off-white primary headlines over cool slate subtitles), crisp high-contrast primary actions, and functional interactive UI workspaces instead of decorative boxes or invented metrics. Supports dark-first default with a synchronized Light mode toggle persisted via `localStorage.ditcraft_theme` across `ditcraft.acrossthis.net` and `review.acrossthis.net`.

## Palette

### Dark Mode (Default)
- Canvas background (`--background`): `#09090B`
- Primary surface (`--card`): `#111114`
- Elevated / Floating inspector (`--popover`, `--surface-elevated`): `#16161A` / `#18181B`
- Primary text (`--foreground`): `#FAFAFA` (contrast 19.06:1 on `#09090B`)
- Body / secondary text (`--subtle-foreground`): `#A1A1AA` (7.76:1)
- Muted / contrasting display half (`--muted-foreground`): `#8B8B95` (5.90:1 on `#09090B`, 5.59:1 on `#111114`)
- Primary CTA button fill (`--primary` / `--primary-foreground`): `#FAFAFA` bg / `#09090B` text
- Hairline structural borders (`--border` / `--border-strong`): `rgba(255, 255, 255, 0.08)` / `rgba(255, 255, 255, 0.14)`
- Interactive control & form input boundaries (`--input`): `#666672` (3.33:1 on `#111114`, WCAG 1.4.11 PASS)
- Semantic accents (restricted to interactive telemetry, active states, and product routing diagrams): Blue `#60A5FA` (7.41:1), Emerald `#34D399` (9.80:1), Focus Ring `#60A5FA`, Destructive `#FCA5A5` on `rgba(127, 29, 29, 0.28)`

### Light Mode (`[data-theme="light"]`)
- Canvas background (`--background`): `#FFFFFF`
- Card surface (`--card`): `#FFFFFF`
- Recessed workspace panel (`--surface-subtle`): `#F4F4F5`
- Primary text (`--foreground`): `#09090B` (19.90:1 on `#FFFFFF`)
- Muted / secondary text (`--muted-foreground`): `#52525B` (7.73:1 on `#FFFFFF`, 7.03:1 on `#F4F4F5`)
- Primary CTA button fill (`--primary` / `--primary-foreground`): `#09090B` bg / `#FAFAFA` text
- Hairline structural borders (`--border` / `--border-strong`): `#E4E4E7` / `#D4D4D8`
- Interactive control & form input boundaries (`--input`): `#71717A` (4.83:1 on `#FFFFFF`, WCAG 1.4.11 PASS)
- Semantic accents: Blue `#2563EB` (5.17:1), Emerald `#047857` (5.48:1), Destructive `#B91C1C` on `#FEF2F2`

## Typography & Scale
- Display & Body UI: `Plus Jakarta Sans` (`letter-spacing: -0.025em` on headings)
- Monospace / Specs / Codes: `JetBrains Mono` (`font-variant-numeric: tabular-nums`)
- Minimum interactive control height/width: `44px x 44px` on touch targets
- Zero em dashes (`—` / `--`) in user-facing copy

## Layout Architecture
- **Header (`56px` min height):** Left brand lockup + clean center navigation (`Kapabilitas`, `Layanan`, `DitCraft Review`, `FAQ`) + right compact Theme Toggle and solid high-contrast CTA.
- **Hero + 3-Pane Showcase:** Left-aligned contrasting two-line headline (`text-foreground` stacked above `text-muted-foreground`) followed by a full-width 3-pane interactive workspace (`Modul Sistem` filterable list + live interactive workbench + floating overlapping Inspector card).
- **Capabilities Split & Hairline Grid:** Left minimalist numbered selector paired with dark capability cards, followed by an edge-to-edge `1px` hairline divided 3-column geometric icon specification strip.
- **DitCraft Review (`Rp 149.000`) & Brief Builder (`#brief`):** Live 1 to 5 star interactive phone simulator and deterministic WhatsApp/Clipboard project brief composer with on-blur validation and accessible focus routing.
