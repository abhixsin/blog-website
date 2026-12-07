# Inkwell — Markdown Blog Website

A responsive, editorial-grade developer and design blog built with **HTML**, **Tailwind CSS (Play CDN)**, and **Vanilla JavaScript**, featuring a custom XSS-safe Markdown parser, interactive split-pane editor, and `localStorage` persistence.

**Live Demo:** [https://abhixsin.github.io/blog-website/](https://abhixsin.github.io/blog-website/)

---

## Features

- **Editorial Feed & Discovery**
  - Featured lead article layout + responsive multi-column card grid
  - Instant search across titles, excerpts, tags, authors, and article bodies (`/` keyboard shortcut)
  - Dynamic tag filter pills with live article counts
  - Saved bookmarks filter with persistent count badge
  - Light & Dark theme toggle with system preference detection
- **Pre-loaded Curated Articles**
  - 5 developer & design essays with realistic metadata, auto-calculated reading time, word count, and custom SVG/gradient cover artwork
  - One-click **Reset Sample Posts** with inline confirmation (no browser `alert`/`confirm`/`prompt` dialogs)
- **Article Reader Modal**
  - Scroll-linked reading progress bar
  - Clean editorial Markdown typography (`.prose-editorial`)
  - Fenced code blocks with language labels and one-click **Copy** buttons
  - Interactive Like counter, Bookmark toggle, Edit action, and Delete with inline confirmation
- **Interactive Markdown Editor**
  - **Write**, **Split**, and **Preview** view modes
  - Formatting toolbar for headings, bold, italic, inline code, code blocks, quotes, lists, links, and horizontal rules
  - `Tab` indentation support, live word count, auto-calculated reading time, and cover artwork preset picker
  - Full `localStorage` persistence for created/edited posts, bookmarks, likes, and theme

---

## Supported Markdown Syntax

All Markdown is escaped against Cross-Site Scripting (XSS) before rendering, and link URLs are strictly allow-listed (`https:`, `http:`, `mailto:`, `#`, or relative paths).

| Element | Markdown Syntax |
| :--- | :--- |
| Headings | `# H1`, `## H2`, `### H3`, `#### H4` |
| Emphasis | `**bold**`, `*italic*`, `***bold italic***`, `~~strikethrough~~` |
| Inline Code | `` `code` `` |
| Code Blocks | ```` ```js ... ``` ```` (with language label & copy button) |
| Blockquotes | `> Quoted text` |
| Unordered Lists | `- Item` or `* Item` |
| Ordered Lists | `1. First item` |
| Links | `[Label](https://example.com)` |
| Horizontal Rule | `---` or `***` |

---

## Tech Stack

- **HTML5** — Semantic structure and accessible modal dialogs
- **Tailwind CSS (Play CDN)** — Utility styling and class-based dark mode
- **CSS3 (`styles.css`)** — Editorial prose typography, CSS custom properties, and code block styling
- **Vanilla JavaScript (`app.js`)** — Safe Markdown parser, state management, DOM rendering, and `localStorage` persistence

---

## Running Locally

Because all asset references use relative paths (`styles.css`, `app.js`), the site works directly from `/` on GitHub Pages or any static server:

```bash
# Serve locally with any static HTTP server, for example:
npx serve .
```

Or open `index.html` directly in your browser.
