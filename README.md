# Personal Website

Thomas McClean's personal website: a static Next.js site styled as a terminal, with a working `tommcclean` CLI in the hero.

## Features

- ⚡ **Next.js 16** with App Router
- 📦 **Static Site Generation** - Fully static export for fast, CDN-friendly deployment
- 🔷 **TypeScript** for type safety
- 🎨 **Tailwind CSS** for styling
- 📱 **Responsive design**

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Building for Production

This site is configured for static site generation. To build a static export:

```bash
npm run build
```

This will generate a static site in the `out/` directory that can be deployed to any static hosting service (Cloudflare Pages, Vercel, Netlify, GitHub Pages, etc.).

### Cloudflare Pages Deployment

**Build Settings:**
- **Build command**: `npm run build`
- **Build output directory**: `out`
- **Node version**: 22 (from `.node-version` and `.nvmrc`; Next.js needs 20.9 or later)

The project is configured to ignore ESLint errors during builds to prevent deployment failures. Node 22 is pinned in `.node-version` and `.nvmrc`, which Cloudflare Pages reads to pick its Node.

## Project Structure

```
├── app/
│   ├── layout.tsx        # Fonts, metadata, page backdrop
│   ├── page.tsx          # The one page, section by section
│   └── globals.css       # Theme colours and global styles
├── components/
│   ├── sections.tsx      # Header, hero, apps, projects, career, readme, contact, footer
│   └── Terminal.tsx      # The interactive terminal in the hero
├── lib/
│   ├── content.ts        # Every word the site shows
│   └── commands.tsx      # The `tommcclean` CLI's commands
└── public/               # Images and icons
```

## Editing

- **Copy:** change `lib/content.ts`. The page and the terminal both read from it.
- **A new command:** add it to the `commands` list in `lib/commands.tsx`; `tommcclean --help` and Tab completion pick it up.
- **A new liveworkspace app:** add it to `apps` in `lib/content.ts`.

## The terminal

Try `tommcclean --help`, `tommcclean hello-world`, `tommcclean apps`, `tommcclean open diagram` or `tommcclean goto career`.
Tab completes, the arrow keys walk history, Ctrl+L clears and `/` focuses the prompt from anywhere on the page.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
