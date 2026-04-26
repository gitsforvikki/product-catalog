# Dynamic Multi-Category Catalog

A product catalog built with Next.js 15 (App Router), TypeScript, and Material UI. Browse 35+ items across four categories — Cars, Bikes, Phones, and Computers — with a horizontally scrollable home screen and statically generated detail pages.

## Features

- **Multi-category home screen** — items grouped by category (Cars, Bikes, Phones, Computers) with color-coded chips and horizontal scroll
- **Item detail pages** — full-page view with image, category badge, and a spec table
- **Static generation** — all item routes pre-rendered at build time via `generateStaticParams`
- **Loading skeleton** — Suspense-compatible loading state on item pages
- **MUI theming** — Material UI v6 with a custom `Providers` wrapper

## Project Structure

```
app/
  page.tsx                        # Home screen — category sections
  layout.tsx                      # Root layout with MUI ThemeProvider
  providers.tsx                   # Client-side MUI Providers wrapper
  components/
    ItemCard.tsx                  # Card used in the home grid
  item/[category]/[slug]/
    page.tsx                      # Item detail page
    loading.tsx                   # Loading skeleton
lib/
  catalog.ts                      # Data, types, slugify(), getItemBySlug()
  categoryColors.ts               # Category → brand color map
```

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Adding Items

Edit `lib/catalog.ts` — add an object to the `catalog` array:

```ts
{
  itemname: "Product Name",
  category: "Cars", // Cars | Bikes | Phones | Computers
  image: "https://...",
  itemprops: [
    { label: "Engine", value: "2.0L Turbo" },
  ],
}
```

The item will appear on the home screen and get its own statically generated detail page automatically.

## Tech Stack

- [Next.js 15](https://nextjs.org) — App Router, `generateStaticParams`
- [Material UI v6](https://mui.com) — components and theming
- [TypeScript](https://www.typescriptlang.org)
- [pnpm](https://pnpm.io)