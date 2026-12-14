# Sanagala Farms website

The landing page for Sanagala Farms, built with Next.js (App Router) and
Tailwind CSS v4. It implements the "Bold Harvest" mockup in
`design/design.zip`.

## Run locally

This project needs Node.js 24 or later. The Tailwind build fails on Node 20.

```bash
nvm use
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project layout

```
src/
├── app/                    # Routes. Each page.tsx assembles its sections.
│   ├── globals.css         # Tailwind import, color and font tokens, custom utilities
│   ├── icon.svg            # Favicon
│   ├── layout.tsx          # Fonts and metadata
│   └── page.tsx            # Home page
├── assets/                 # Images imported by components
│   ├── logo.svg
│   └── photos/
├── components/
│   ├── layout/             # Shared across every page: navbar and footer
│   ├── pages/
│   │   └── home/           # Home page sections, numbered in page order
│   │       ├── 1-hero.tsx
│   │       ├── 2-about.tsx
│   │       ├── 3-stats.tsx
│   │       ├── 4-products.tsx
│   │       └── 5-cta.tsx
│   └── ui/                 # Small reusable pieces: buttons, icons, and the brand mark
├── config/site.ts          # Farm name, description, and nav links
└── lib/utils.ts            # cn() helper for merging Tailwind classes
design/                     # Source mockup and the original logo.png
```

To add a page, such as `/about`, create `src/app/about/page.tsx` and put its
sections in `src/components/pages/about/`, numbered in page order.

## Styling

The colors from the mockup are Tailwind theme tokens in
`src/app/globals.css`. Use them like any Tailwind color, for example
`bg-forest`, `text-gold`, or `border-sand`. The file also defines two custom
utilities:

- `page-container`: centers content at 1440px with responsive side padding.
- `eyebrow`: the small uppercase label above section headings.

## Placeholder copy

Text in square brackets, such as `[YOUR FARM STORY]` and `[XX]`, comes from the
mockup and still needs real content. The **Read More** and **Learn more** links
point to `#` until those pages exist.

## Photo credits

All photos come from [Unsplash](https://unsplash.com) and are free to use under
the [Unsplash License](https://unsplash.com/license).

| File | Photographer | Source |
| --- | --- | --- |
| `mango-tree.jpg` | stephan de MARANTHI | [Mangoes hanging from a tree branch](https://unsplash.com/photos/PUixpEsWjH8) |
| `farmer-rice-field.jpg` | Nandhu Kumar | [Man standing on rice field](https://unsplash.com/photos/fg5k00uT0TU) |
| `rice-closeup.jpg` | Andhika Y. Wiguna | [Rice paddy close-up](https://unsplash.com/photos/VsNWi5gNIbE) |
| `ripe-mangoes.jpg` | Daniel Dan | [A pile of ripe mangoes](https://unsplash.com/photos/7DrqdqKTroY) |
