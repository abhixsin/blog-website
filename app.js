/* Inkwell — Markdown Blog Application (Vanilla JS) */

(function () {
  'use strict';

  const STORAGE_KEYS = {
    POSTS: 'inkwell_posts_v1',
    BOOKMARKS: 'inkwell_bookmarks_v1',
    LIKES: 'inkwell_likes_v1',
    THEME: 'inkwell_theme_v1',
  };

  /* -------------------------------------------------------------------------- */
  /*  Cover Artwork Presets (Safe Static SVG Templates)                         */
  /* -------------------------------------------------------------------------- */

  const COVER_PRESETS = {
    'terracotta-grid': {
      label: 'Terracotta Grid',
      swatch: 'linear-gradient(135deg, #c2410c 0%, #ea580c 55%, #fdba74 100%)',
      renderSvg: function (uid) {
        return (
          '<svg viewBox="0 0 800 420" preserveAspectRatio="xMidYMid slice" class="h-full w-full" aria-hidden="true">' +
          '<defs>' +
          '<linearGradient id="tg-' + uid + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#431407"/>' +
          '<stop offset="55%" stop-color="#c2410c"/>' +
          '<stop offset="100%" stop-color="#fb923c"/>' +
          '</linearGradient>' +
          '<pattern id="tgp-' + uid + '" width="40" height="40" patternUnits="userSpaceOnUse">' +
          '<path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>' +
          '</pattern>' +
          '</defs>' +
          '<rect width="800" height="420" fill="url(#tg-' + uid + ')"/>' +
          '<rect width="800" height="420" fill="url(#tgp-' + uid + ')"/>' +
          '<circle cx="620" cy="140" r="130" fill="rgba(255,237,213,0.14)"/>' +
          '<circle cx="620" cy="140" r="78" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1.5"/>' +
          '<rect x="110" y="230" width="220" height="110" rx="18" fill="rgba(255,255,255,0.09)" stroke="rgba(255,255,255,0.22)"/>' +
          '</svg>'
        );
      },
    },
    'ocean-waves': {
      label: 'Ocean Waves',
      swatch: 'linear-gradient(135deg, #0f172a 0%, #0369a1 55%, #38bdf8 100%)',
      renderSvg: function (uid) {
        return (
          '<svg viewBox="0 0 800 420" preserveAspectRatio="xMidYMid slice" class="h-full w-full" aria-hidden="true">' +
          '<defs>' +
          '<linearGradient id="ow-' + uid + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#082f49"/>' +
          '<stop offset="55%" stop-color="#0284c7"/>' +
          '<stop offset="100%" stop-color="#7dd3fc"/>' +
          '</linearGradient>' +
          '</defs>' +
          '<rect width="800" height="420" fill="url(#ow-' + uid + ')"/>' +
          '<path d="M0,260 C180,190 320,330 520,250 C650,198 730,240 800,220 L800,420 L0,420 Z" fill="rgba(255,255,255,0.1)"/>' +
          '<path d="M0,315 C200,260 360,375 580,300 C690,262 750,295 800,280 L800,420 L0,420 Z" fill="rgba(255,255,255,0.14)"/>' +
          '<circle cx="170" cy="120" r="54" fill="rgba(224,242,254,0.22)"/>' +
          '</svg>'
        );
      },
    },
    'forest-topo': {
      label: 'Forest Topo',
      swatch: 'linear-gradient(135deg, #052e16 0%, #15803d 55%, #86efac 100%)',
      renderSvg: function (uid) {
        return (
          '<svg viewBox="0 0 800 420" preserveAspectRatio="xMidYMid slice" class="h-full w-full" aria-hidden="true">' +
          '<defs>' +
          '<linearGradient id="ft-' + uid + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#064e3b"/>' +
          '<stop offset="55%" stop-color="#059669"/>' +
          '<stop offset="100%" stop-color="#6ee7b7"/>' +
          '</linearGradient>' +
          '</defs>' +
          '<rect width="800" height="420" fill="url(#ft-' + uid + ')"/>' +
          '<ellipse cx="420" cy="210" rx="340" ry="180" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="2"/>' +
          '<ellipse cx="420" cy="210" rx="260" ry="135" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>' +
          '<ellipse cx="420" cy="210" rx="180" ry="90" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="2"/>' +
          '<ellipse cx="420" cy="210" rx="95" ry="48" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.35)" stroke-width="2"/>' +
          '</svg>'
        );
      },
    },
    'midnight-nodes': {
      label: 'Midnight Nodes',
      swatch: 'linear-gradient(135deg, #0f172a 0%, #312e81 55%, #818cf8 100%)',
      renderSvg: function (uid) {
        return (
          '<svg viewBox="0 0 800 420" preserveAspectRatio="xMidYMid slice" class="h-full w-full" aria-hidden="true">' +
          '<defs>' +
          '<linearGradient id="mn-' + uid + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#0f172a"/>' +
          '<stop offset="55%" stop-color="#3730a3"/>' +
          '<stop offset="100%" stop-color="#6366f1"/>' +
          '</linearGradient>' +
          '</defs>' +
          '<rect width="800" height="420" fill="url(#mn-' + uid + ')"/>' +
          '<g stroke="rgba(199,210,254,0.3)" stroke-width="1.5">' +
          '<line x1="120" y1="120" x2="320" y2="210"/>' +
          '<line x1="320" y1="210" x2="520" y2="110"/>' +
          '<line x1="320" y1="210" x2="460" y2="310"/>' +
          '<line x1="520" y1="110" x2="680" y2="230"/>' +
          '<line x1="460" y1="310" x2="680" y2="230"/>' +
          '</g>' +
          '<g fill="#e0e7ff">' +
          '<circle cx="120" cy="120" r="8"/>' +
          '<circle cx="320" cy="210" r="12"/>' +
          '<circle cx="520" cy="110" r="9"/>' +
          '<circle cx="460" cy="310" r="7"/>' +
          '<circle cx="680" cy="230" r="11"/>' +
          '</g>' +
          '</svg>'
        );
      },
    },
    'amber-arch': {
      label: 'Amber Arch',
      swatch: 'linear-gradient(135deg, #451a03 0%, #b45309 55%, #fcd34d 100%)',
      renderSvg: function (uid) {
        return (
          '<svg viewBox="0 0 800 420" preserveAspectRatio="xMidYMid slice" class="h-full w-full" aria-hidden="true">' +
          '<defs>' +
          '<linearGradient id="aa-' + uid + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#292524"/>' +
          '<stop offset="50%" stop-color="#92400e"/>' +
          '<stop offset="100%" stop-color="#f59e0b"/>' +
          '</linearGradient>' +
          '</defs>' +
          '<rect width="800" height="420" fill="url(#aa-' + uid + ')"/>' +
          '<path d="M240,420 L240,190 A160,160 0 0,1 560,190 L560,420 Z" fill="rgba(254,243,199,0.14)" stroke="rgba(255,255,255,0.28)" stroke-width="2"/>' +
          '<path d="M300,420 L300,210 A100,100 0 0,1 500,210 L500,420 Z" fill="rgba(254,243,199,0.16)"/>' +
          '<circle cx="400" cy="150" r="24" fill="rgba(255,255,255,0.32)"/>' +
          '</svg>'
        );
      },
    },
    'indigo-prism': {
      label: 'Rose Slate',
      swatch: 'linear-gradient(135deg, #1e1b4b 0%, #9d174d 55%, #fda4af 100%)',
      renderSvg: function (uid) {
        return (
          '<svg viewBox="0 0 800 420" preserveAspectRatio="xMidYMid slice" class="h-full w-full" aria-hidden="true">' +
          '<defs>' +
          '<linearGradient id="ip-' + uid + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#1e1b4b"/>' +
          '<stop offset="55%" stop-color="#9f1239"/>' +
          '<stop offset="100%" stop-color="#fb7185"/>' +
          '</linearGradient>' +
          '</defs>' +
          '<rect width="800" height="420" fill="url(#ip-' + uid + ')"/>' +
          '<polygon points="400,60 640,340 160,340" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.3)" stroke-width="2"/>' +
          '<polygon points="400,125 560,315 240,315" fill="rgba(255,255,255,0.12)"/>' +
          '</svg>'
        );
      },
    },
  };

  /* -------------------------------------------------------------------------- */
  /*  Sample Developer & Design Articles (Pre-loaded)                           */
  /* -------------------------------------------------------------------------- */

  const SAMPLE_POSTS = [
    {
      id: 'calm-interfaces-dev-tools',
      title: 'Designing Calm Interfaces for High-Density Developer Tools',
      author: 'Abhishek Singh',
      date: '2026-11-28',
      tags: ['Design', 'UI/UX', 'Systems'],
      cover: 'terracotta-grid',
      likes: 42,
      excerpt: 'Why visual restraint, predictable hierarchy, and quiet chrome make complex developer workflows feel effortless rather than overwhelming.',
      content: [
        'Modern developer tools carry an enormous amount of state: build logs, diff trees, environment flags, and diagnostic metrics. The temptation is to surface every knob at once—yet the best tools feel **remarkably calm**.',
        '',
        '> Clarity is rarely achieved by hiding capability; it comes from establishing an unmistakable hierarchy between primary work and supporting controls.',
        '',
        '## 1. Separate Canvas from Chrome',
        '',
        'When users spend six hours a day inside an editor or dashboard, high-contrast borders and saturated badges compete with their actual work. Push secondary controls into muted surfaces and reserve sharp contrast for the active selection or primary action.',
        '',
        '- Use **subtle hairline borders** instead of heavy drop shadows for dense panels.',
        '- Group related metadata onto a single baseline rather than scattering pills across corners.',
        '- Keep destructive actions behind an *inline confirmation* rather than interrupting flow with modal popups.',
        '',
        '## 2. Progressive Disclosure with Keyboard Speed',
        '',
        'A calm interface does not mean a slow interface. Keyboard shortcuts (`/` to search, `Esc` to dismiss) let experienced users bypass visual chrome altogether while keeping the default viewport uncluttered for newcomers.',
        '',
        '```css',
        '/* Reserve accent colors for focus, active filters, and primary CTAs */',
        '.surface-card {',
        '  background: var(--surface-elevated);',
        '  border: 1px solid var(--border-subtle);',
        '  transition: border-color 150ms ease, transform 150ms ease;',
        '}',
        '```',
        '',
        '---',
        '',
        '### A Quick Checklist Before Shipping',
        '',
        '1. Squint at the screen: can you immediately identify the single most important element?',
        '2. Are there more than two competing accent colors in the same viewport?',
        '3. Does every badge earn its pixels by answering a real user question?',
        '',
        'Calm software respects the user\'s attention. When the interface steps back, the craft takes center stage.',
      ].join('\n'),
    },
    {
      id: 'safe-markdown-renderer-browser',
      title: 'The Anatomy of a Safe Markdown Renderer in the Browser',
      author: 'Abhishek Singh',
      date: '2026-11-19',
      tags: ['Security', 'JavaScript', 'Engineering'],
      cover: 'midnight-nodes',
      likes: 58,
      excerpt: 'How to build a lightweight, dependency-free Markdown parser in Vanilla JS without opening the door to Cross-Site Scripting (XSS).',
      content: [
        'Rendering user-authored Markdown directly in the browser is deceptively tricky. A naive regex pipeline that converts `**bold**` and `[links](url)` before escaping HTML leaves a classic **XSS vector** wide open.',
        '',
        '## Escape First, Transform Second',
        '',
        'The golden rule of a safe custom Markdown parser is simple: **neutralize raw HTML before emitting any markup**, and tokenize code spans early so characters like `<` or `*` inside backticks are preserved verbatim.',
        '',
        '```js',
        'function escapeHtml(value) {',
        '  return String(value)',
        '    .replace(/&/g, "&amp;")',
        '    .replace(/</g, "&lt;")',
        '    .replace(/>/g, "&gt;")',
        '    .replace(/"/g, "&quot;")',
        '    .replace(/\'/g, "&#39;");',
        '}',
        '```',
        '',
        '## Guarding Markdown Links Against `javascript:` Payloads',
        '',
        'Even after escaping angle brackets, `[Click me](javascript:alert(1))` will happily slip past `escapeHtml` unless you validate URL schemes explicitly.',
        '',
        '1. Strip control characters and leading whitespace before inspecting the URL.',
        '2. Allow only `https:`, `http:`, `mailto:`, fragment `#anchors`, or relative paths.',
        '3. Attach `rel="noopener noreferrer"` to external links opened in a new tab.',
        '',
        '> Treat every untrusted string as plain text until your parser proves it matches a safe, well-defined token.',
        '',
        'By combining early code-block tokenization, strict HTML escaping, and URL scheme allow-listing, you get fast editorial rendering in ~120 lines of Vanilla JavaScript—zero external runtime dependencies required.',
      ].join('\n'),
    },
    {
      id: 'zero-build-vanilla-js-state',
      title: 'Zero-Build Vanilla JavaScript State Patterns That Scale',
      author: 'Maya Lin',
      date: '2026-11-10',
      tags: ['JavaScript', 'Architecture', 'Web'],
      cover: 'ocean-waves',
      likes: 34,
      excerpt: 'You do not always need a bundler or virtual DOM to build reactive, maintainable web apps. A single state store and clean render pass go a long way.',
      content: [
        'Static-first web apps deployed on platforms like GitHub Pages shine when there is **no build step to break**. Modern browsers give us native `Map`, `Set`, `Intl.DateTimeFormat`, and delegated events out of the box.',
        '',
        '## One Source of Truth, Deterministic Renders',
        '',
        'Bugs creep into Vanilla JS apps when DOM nodes quietly store state that disagrees with JavaScript variables. Keep all state in a single plain object and derive the UI deterministically from it.',
        '',
        '```js',
        'const state = {',
        '  posts: [],',
        '  activeTag: "All",',
        '  searchQuery: "",',
        '  bookmarksOnly: false,',
        '};',
        '',
        'function setState(patch) {',
        '  Object.assign(state, patch);',
        '  renderFeed();',
        '}',
        '```',
        '',
        '## Event Delegation Over Per-Card Listeners',
        '',
        'Instead of binding twenty separate click handlers every time a list re-renders, attach **one listener** to the parent container and inspect `event.target.closest("[data-action]")`.',
        '',
        '- Fewer memory leaks when cards are added, filtered, or deleted.',
        '- Works seamlessly for dynamically injected code copy buttons.',
        '- Keeps render functions pure and easy to reason about.',
        '',
        '### When to Reach for a Framework',
        '',
        'If your app has deeply nested concurrent forms or multi-user CRDT sync, a framework pays for itself. For focused tools, journals, and dashboards, disciplined Vanilla JS remains astonishingly fast.',
      ].join('\n'),
    },
    {
      id: 'fluid-typography-modern-css',
      title: 'Fluid Typography & Editorial Rhythm with Modern CSS',
      author: 'Elena Rostova',
      date: '2026-10-29',
      tags: ['CSS', 'Design', 'Typography'],
      cover: 'amber-arch',
      likes: 29,
      excerpt: 'Pairing a humanist serif display face with crisp sans-serif UI chrome and deliberate vertical rhythm turns raw Markdown into a pleasure to read.',
      content: [
        'Reading long-form technical writing on the web often feels exhausting because line lengths stretch past 100 characters and headings lack breathing room.',
        '',
        '## Measure, Leading, and Vertical Rhythm',
        '',
        'Aim for an optimal reading measure between **60 and 72 characters per line**. Beyond 80 characters, the reader\'s eye struggles to track back to the start of the next line.',
        '',
        '- **Body copy**: `1.0625rem` (17px) with a generous `1.78` line-height.',
        '- **Headings**: Asymmetric spacing—more margin *above* (`2.1rem`) than *below* (`0.85rem`) so headings visually belong to the section they introduce.',
        '- **Code blocks**: Slightly smaller font size (`0.845rem`) with horizontal scroll rather than awkward wrapping.',
        '',
        '```css',
        '.prose-editorial h2 {',
        '  margin-top: 2.1rem;',
        '  margin-bottom: 0.85rem;',
        '  padding-bottom: 0.4rem;',
        '  border-bottom: 1px solid var(--prose-border);',
        '}',
        '```',
        '',
        '> Good typography is invisible until it is missing; when rhythm is tuned well, readers finish the article without noticing why it felt effortless.',
        '',
        'Pair warm paper backgrounds (`#faf9f6`) in light mode with deep slate ink (`#0b0e14`) in dark mode to reduce harsh contrast fatigue during late-night reading.',
      ].join('\n'),
    },
    {
      id: 'local-first-apps-feel-instant',
      title: 'Why Local-First Apps Feel Instant (And How to Prototype One)',
      author: 'Arjun Mehta',
      date: '2026-10-14',
      tags: ['Architecture', 'Performance', 'Web'],
      cover: 'forest-topo',
      likes: 51,
      excerpt: 'Latency is the silent killer of creative flow. Storing drafts, bookmarks, and preferences locally makes every interaction resolve in under a millisecond.',
      content: [
        'Every network round-trip adds hesitation between thought and action. When you click **Bookmark** or hit **Publish** in a local-first prototype, there is no spinner—the update happens in the same animation frame.',
        '',
        '## Defensive `localStorage` Persistence',
        '',
        'Browser storage is synchronous and straightforward, provided you wrap reads and writes defensively against quota limits or malformed JSON.',
        '',
        '```js',
        'function readStorage(key, fallback) {',
        '  try {',
        '    const raw = localStorage.getItem(key);',
        '    return raw ? JSON.parse(raw) : fallback;',
        '  } catch {',
        '    return fallback;',
        '  }',
        '}',
        '```',
        '',
        '## Three Principles for Snappy Prototypes',
        '',
        '1. **Optimistic updates by default**: Mutate state and persist immediately; never block UI on feedback.',
        '2. **Recoverable defaults**: Provide a one-click *Reset Sample Data* path so visitors can freely experiment, edit, and delete posts without fear.',
        '3. **Keyboard-first authoring**: Support `Tab` indentation and live split-pane previews so writers stay in flow.',
        '',
        'Explore more patterns in the [MDN Web Storage API docs](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API) and try editing this very post using the **Edit** button above.',
      ].join('\n'),
    },
  ];

  /* -------------------------------------------------------------------------- */
  /*  Safe XSS-Escaped Markdown Parser                                          */
  /* -------------------------------------------------------------------------- */

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sanitizeUrl(rawUrl) {
    if (!rawUrl) return null;
    // Strip control characters and trim whitespace
    const cleaned = String(rawUrl)
      .replace(/[\u0000-\u001F\u007F]/g, '')
      .trim()
      .replace(/^<|>$/g, '');

    if (!cleaned) return null;

    // Allow anchors and relative paths
    if (cleaned.startsWith('#') || cleaned.startsWith('./') || cleaned.startsWith('../') || cleaned.startsWith('/')) {
      return cleaned;
    }

    // Check explicit scheme
    const schemeMatch = cleaned.match(/^([a-zA-Z][a-zA-Z0-9+.-]*):/);
    if (schemeMatch) {
      const scheme = schemeMatch[1].toLowerCase();
      if (scheme === 'http' || scheme === 'https' || scheme === 'mailto') {
        return cleaned;
      }
      return null;
    }

    // Relative filename/path without scheme (reject anything with suspicious colon)
    if (cleaned.includes(':')) return null;
    return cleaned;
  }

  function applyEmphasis(escapedText) {
    return escapedText
      .replace(/\*\*\*([^*\n]+)\*\*\*/g, '<strong><em>$1</em></strong>')
      .replace(/___([^_\n]+)___/g, '<strong><em>$1</em></strong>')
      .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
      .replace(/__([^_\n]+)__/g, '<strong>$1</strong>')
      .replace(/\*([^*\n]+)\*/g, '<em>$1</em>')
      .replace(/(^|[\s(])_([^_\n]+)_(?=[\s).,!?:;]|$)/g, '$1<em>$2</em>')
      .replace(/~~([^~\n]+)~~/g, '<del>$1</del>');
  }

  function parseInline(rawText) {
    const clean = String(rawText || '').replace(/\u0000/g, '');
    const inlineCodes = [];
    const links = [];

    // 1. Tokenize inline code spans first so inner chars aren't parsed as links/emphasis
    let tokenized = clean.replace(/``([\s\S]+?)``|`([^`\n]+)`/g, function (_, dbl, sgl) {
      const codeContent = dbl !== undefined ? dbl : sgl;
      const idx = inlineCodes.length;
      inlineCodes.push('<code>' + escapeHtml(codeContent) + '</code>');
      return '\u0000IC' + idx + '\u0000';
    });

    // 2. Tokenize Markdown links [label](url)
    tokenized = tokenized.replace(/\[([^\]]+)\]\(([^)\n]+)\)/g, function (_, label, rawUrl) {
      const safeUrl = sanitizeUrl(rawUrl);
      const renderedLabel = applyEmphasis(escapeHtml(label));
      const idx = links.length;
      if (safeUrl) {
        const isExternal = /^https?:\/\//i.test(safeUrl);
        const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
        links.push('<a href="' + escapeHtml(safeUrl) + '"' + attrs + '>' + renderedLabel + '</a>');
      } else {
        links.push('<span class="underline decoration-dotted opacity-75">' + renderedLabel + '</span>');
      }
      return '\u0000LK' + idx + '\u0000';
    });

    // 3. Escape all remaining raw HTML & apply emphasis
    let html = applyEmphasis(escapeHtml(tokenized));

    // 4. Restore links first, then inline code (supports [`code`](url))
    html = html.replace(/\u0000LK(\d+)\u0000/g, function (_, idx) {
      return links[Number(idx)] || '';
    });
    html = html.replace(/\u0000IC(\d+)\u0000/g, function (_, idx) {
      return inlineCodes[Number(idx)] || '';
    });

    return html;
  }

  function parseMarkdown(markdown) {
    if (!markdown || !String(markdown).trim()) {
      return '';
    }

    const lines = String(markdown)
      .replace(/\u0000/g, '')
      .replace(/\r\n?/g, '\n')
      .split('\n');

    const blocks = [];
    let i = 0;

    function isBlockStarter(line) {
      return (
        /^```/.test(line) ||
        /^(#{1,4})\s+/.test(line) ||
        /^>\s?/.test(line) ||
        /^(?:---+|\*\*\*+|___+)\s*$/.test(line) ||
        /^\s*[-*+]\s+/.test(line) ||
        /^\s*\d+\.\s+/.test(line)
      );
    }

    while (i < lines.length) {
      const line = lines[i];

      // Skip blank lines
      if (!line.trim()) {
        i++;
        continue;
      }

      // Fenced Code Block
      const fenceMatch = line.match(/^```([a-zA-Z0-9_+-]*)\s*$/);
      if (fenceMatch) {
        const lang = fenceMatch[1] || 'text';
        const codeLines = [];
        i++;
        while (i < lines.length && !/^```\s*$/.test(lines[i])) {
          codeLines.push(lines[i]);
          i++;
        }
        if (i < lines.length && /^```\s*$/.test(lines[i])) {
          i++;
        }
        const escapedLang = escapeHtml(lang);
        const escapedCode = escapeHtml(codeLines.join('\n'));
        blocks.push(
          '<div class="code-block-wrapper">' +
            '<div class="code-block-header">' +
              '<span class="code-lang-label">' + escapedLang + '</span>' +
              '<button type="button" class="copy-code-btn" aria-label="Copy code snippet">Copy</button>' +
            '</div>' +
            '<pre><code class="language-' + escapedLang + '">' + escapedCode + '</code></pre>' +
          '</div>'
        );
        continue;
      }

      // Horizontal Rule
      if (/^(?:---+|\*\*\*+|___+)\s*$/.test(line)) {
        blocks.push('<hr />');
        i++;
        continue;
      }

      // Headings (# to ####)
      const headingMatch = line.match(/^(#{1,4})\s+(.+?)\s*#*\s*$/);
      if (headingMatch) {
        const level = headingMatch[1].length;
        blocks.push('<h' + level + '>' + parseInline(headingMatch[2]) + '</h' + level + '>');
        i++;
        continue;
      }

      // Blockquote
      if (/^>\s?/.test(line)) {
        const quoteParagraphs = [];
        let currentQuoteLines = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) {
          const inner = lines[i].replace(/^>\s?/, '');
          if (!inner.trim()) {
            if (currentQuoteLines.length) {
              quoteParagraphs.push('<p>' + parseInline(currentQuoteLines.join(' ')) + '</p>');
              currentQuoteLines = [];
            }
          } else {
            currentQuoteLines.push(inner.trim());
          }
          i++;
        }
        if (currentQuoteLines.length) {
          quoteParagraphs.push('<p>' + parseInline(currentQuoteLines.join(' ')) + '</p>');
        }
        blocks.push('<blockquote>' + quoteParagraphs.join('') + '</blockquote>');
        continue;
      }

      // Unordered List
      if (/^\s*[-*+]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
          const itemText = lines[i].replace(/^\s*[-*+]\s+/, '');
          items.push('<li>' + parseInline(itemText) + '</li>');
          i++;
        }
        blocks.push('<ul>' + items.join('') + '</ul>');
        continue;
      }

      // Ordered List
      if (/^\s*\d+\.\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          const itemText = lines[i].replace(/^\s*\d+\.\s+/, '');
          items.push('<li>' + parseInline(itemText) + '</li>');
          i++;
        }
        blocks.push('<ol>' + items.join('') + '</ol>');
        continue;
      }

      // Paragraph
      const paraLines = [];
      while (i < lines.length && lines[i].trim() && !isBlockStarter(lines[i])) {
        paraLines.push(lines[i].trim());
        i++;
      }
      if (paraLines.length) {
        blocks.push('<p>' + parseInline(paraLines.join(' ')) + '</p>');
      }
    }

    return blocks.join('\n');
  }

  /* -------------------------------------------------------------------------- */
  /*  Reading Time & Metadata Helpers                                           */
  /* -------------------------------------------------------------------------- */

  function countWords(markdown) {
    const trimmed = String(markdown || '').trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).filter(Boolean).length;
  }

  function calculateReadingTime(markdown) {
    const plain = String(markdown || '')
      .replace(/```[\s\S]*?```/g, ' code ')
      .replace(/[#>*_`~\[\]()!-]/g, ' ')
      .trim();
    if (!plain) return 1;
    const words = plain.split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
  }

  function deriveExcerpt(markdown) {
    const lines = String(markdown || '')
      .replace(/```[\s\S]*?```/g, '')
      .split('\n')
      .map(function (l) { return l.trim(); })
      .filter(function (l) {
        return l && !l.startsWith('#') && !l.startsWith('>') && !/^[-*+]\s+/.test(l) && !/^---/.test(l);
      });
    const text = (lines[0] || 'Read the full article in Markdown.')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/[*_`~]/g, '');
    return text.length > 155 ? text.slice(0, 152).trim() + '...' : text;
  }

  function formatDate(isoDate) {
    try {
      const date = new Date(isoDate + 'T00:00:00');
      if (Number.isNaN(date.getTime())) return isoDate;
      return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }).format(date);
    } catch (e) {
      return isoDate;
    }
  }

  function getInitials(name) {
    const parts = String(name || 'AU').trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  /* -------------------------------------------------------------------------- */
  /*  Browser Application Runtime                                               */
  /* -------------------------------------------------------------------------- */

  if (typeof document === 'undefined') {
    if (typeof module !== 'undefined' && module.exports) {
      module.exports = {
        parseMarkdown: parseMarkdown,
        parseInline: parseInline,
        escapeHtml: escapeHtml,
        sanitizeUrl: sanitizeUrl,
        calculateReadingTime: calculateReadingTime,
        countWords: countWords,
        deriveExcerpt: deriveExcerpt,
        SAMPLE_POSTS: SAMPLE_POSTS,
      };
    }
    return;
  }

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // Ignore storage quota errors gracefully
    }
  }

  function cloneSamplePosts() {
    return SAMPLE_POSTS.map(function (post) {
      return Object.assign({}, post, { tags: post.tags.slice() });
    });
  }

  const state = {
    posts: [],
    bookmarks: new Set(),
    likedPosts: new Set(),
    activeTag: 'All',
    searchQuery: '',
    bookmarksOnly: false,
    activeReaderId: null,
    editingPostId: null,
    editorMode: 'split',
    selectedCover: 'terracotta-grid',
  };

  /* DOM References */
  const dom = {
    brandResetBtn: document.getElementById('brandResetBtn'),
    searchInput: document.getElementById('searchInput'),
    searchInputMobile: document.getElementById('searchInputMobile'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    bookmarksFilterBtn: document.getElementById('bookmarksFilterBtn'),
    bookmarksFilterIcon: document.getElementById('bookmarksFilterIcon'),
    bookmarksCountBadge: document.getElementById('bookmarksCountBadge'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    writePostBtn: document.getElementById('writePostBtn'),

    feedStatsText: document.getElementById('feedStatsText'),
    resetTriggerBtn: document.getElementById('resetTriggerBtn'),
    resetConfirmBar: document.getElementById('resetConfirmBar'),
    confirmResetBtn: document.getElementById('confirmResetBtn'),
    cancelResetBtn: document.getElementById('cancelResetBtn'),
    tagFilterBar: document.getElementById('tagFilterBar'),

    activeFilterBanner: document.getElementById('activeFilterBanner'),
    activeFilterSummary: document.getElementById('activeFilterSummary'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    featuredContainer: document.getElementById('featuredContainer'),
    articlesGrid: document.getElementById('articlesGrid'),
    emptyState: document.getElementById('emptyState'),
    emptyStateTitle: document.getElementById('emptyStateTitle'),
    emptyStateDesc: document.getElementById('emptyStateDesc'),
    emptyClearFiltersBtn: document.getElementById('emptyClearFiltersBtn'),
    emptyWritePostBtn: document.getElementById('emptyWritePostBtn'),

    readerModal: document.getElementById('readerModal'),
    readingProgressBar: document.getElementById('readingProgressBar'),
    closeReaderBtn: document.getElementById('closeReaderBtn'),
    readerLikeBtn: document.getElementById('readerLikeBtn'),
    readerLikeCount: document.getElementById('readerLikeCount'),
    readerBookmarkBtn: document.getElementById('readerBookmarkBtn'),
    readerBookmarkLabel: document.getElementById('readerBookmarkLabel'),
    readerEditBtn: document.getElementById('readerEditBtn'),
    readerDeleteBtn: document.getElementById('readerDeleteBtn'),
    readerDeleteConfirm: document.getElementById('readerDeleteConfirm'),
    confirmDeletePostBtn: document.getElementById('confirmDeletePostBtn'),
    cancelDeletePostBtn: document.getElementById('cancelDeletePostBtn'),
    readerCover: document.getElementById('readerCover'),
    readerTags: document.getElementById('readerTags'),
    readerTitle: document.getElementById('readerTitle'),
    readerAuthorAvatar: document.getElementById('readerAuthorAvatar'),
    readerAuthor: document.getElementById('readerAuthor'),
    readerDate: document.getElementById('readerDate'),
    readerReadTime: document.getElementById('readerReadTime'),
    readerContent: document.getElementById('readerContent'),

    editorModal: document.getElementById('editorModal'),
    editorForm: document.getElementById('editorForm'),
    editorModalTitle: document.getElementById('editorModalTitle'),
    editorStatsBadge: document.getElementById('editorStatsBadge'),
    closeEditorBtn: document.getElementById('closeEditorBtn'),
    cancelEditorBtn: document.getElementById('cancelEditorBtn'),
    postTitleInput: document.getElementById('postTitleInput'),
    postAuthorInput: document.getElementById('postAuthorInput'),
    postTagsInput: document.getElementById('postTagsInput'),
    postExcerptInput: document.getElementById('postExcerptInput'),
    coverPresetPicker: document.getElementById('coverPresetPicker'),
    markdownToolbar: document.getElementById('markdownToolbar'),
    editorWorkspace: document.getElementById('editorWorkspace'),
    editorWritePane: document.getElementById('editorWritePane'),
    editorPreviewPane: document.getElementById('editorPreviewPane'),
    postContentInput: document.getElementById('postContentInput'),
    previewTitleText: document.getElementById('previewTitleText'),
    editorPreviewContent: document.getElementById('editorPreviewContent'),
    editorErrorMsg: document.getElementById('editorErrorMsg'),
    savePostBtn: document.getElementById('savePostBtn'),

    toastContainer: document.getElementById('toastContainer'),
  };

  /* -------------------------------------------------------------------------- */
  /*  Toast Notifications                                                       */
  /* -------------------------------------------------------------------------- */

  function showToast(message, tone) {
    const toast = document.createElement('div');
    const isError = tone === 'error';
    toast.className =
      'toast-enter pointer-events-auto flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold shadow-lg ' +
      (isError
        ? 'border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-500/40 dark:bg-rose-950 dark:text-rose-200'
        : 'border-stone-200 bg-stone-900 text-white dark:border-stone-700 dark:bg-stone-100 dark:text-stone-900');
    toast.textContent = message;
    dom.toastContainer.appendChild(toast);

    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(6px)';
      toast.style.transition = 'opacity 180ms ease, transform 180ms ease';
      setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 200);
    }, 2400);
  }

  /* -------------------------------------------------------------------------- */
  /*  Data & Theme Persistence                                                  */
  /* -------------------------------------------------------------------------- */

  function loadInitialState() {
    const savedPosts = readStorage(STORAGE_KEYS.POSTS, null);
    if (Array.isArray(savedPosts) && savedPosts.length > 0) {
      state.posts = savedPosts;
    } else if (Array.isArray(savedPosts) && savedPosts.length === 0) {
      state.posts = [];
    } else {
      state.posts = cloneSamplePosts();
      writeStorage(STORAGE_KEYS.POSTS, state.posts);
    }

    const savedBookmarks = readStorage(STORAGE_KEYS.BOOKMARKS, []);
    state.bookmarks = new Set(Array.isArray(savedBookmarks) ? savedBookmarks : []);

    const savedLikes = readStorage(STORAGE_KEYS.LIKES, []);
    state.likedPosts = new Set(Array.isArray(savedLikes) ? savedLikes : []);
  }

  function persistPosts() {
    writeStorage(STORAGE_KEYS.POSTS, state.posts);
  }

  function persistBookmarks() {
    writeStorage(STORAGE_KEYS.BOOKMARKS, Array.from(state.bookmarks));
  }

  function persistLikes() {
    writeStorage(STORAGE_KEYS.LIKES, Array.from(state.likedPosts));
  }

  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, isDark ? 'dark' : 'light');
    } catch (e) {}
    showToast(isDark ? 'Dark mode enabled' : 'Light mode enabled');
  }

  /* -------------------------------------------------------------------------- */
  /*  Filtering & Rendering                                                     */
  /* -------------------------------------------------------------------------- */

  function getFilteredPosts() {
    const query = state.searchQuery.trim().toLowerCase();

    return state.posts
      .filter(function (post) {
        if (state.bookmarksOnly && !state.bookmarks.has(post.id)) {
          return false;
        }
        if (state.activeTag !== 'All') {
          const hasTag = (post.tags || []).some(function (t) {
            return t.toLowerCase() === state.activeTag.toLowerCase();
          });
          if (!hasTag) return false;
        }
        if (query) {
          const haystack = [
            post.title,
            post.excerpt,
            post.author,
            (post.tags || []).join(' '),
            post.content,
          ]
            .join(' ')
            .toLowerCase();
          if (!haystack.includes(query)) return false;
        }
        return true;
      })
      .sort(function (a, b) {
        return String(b.date).localeCompare(String(a.date));
      });
  }

  function renderCoverSvg(coverKey, uid) {
    const preset = COVER_PRESETS[coverKey] || COVER_PRESETS['terracotta-grid'];
    return preset.renderSvg(uid);
  }

  function renderTagFilters() {
    const tagCounts = new Map();
    state.posts.forEach(function (post) {
      (post.tags || []).forEach(function (tag) {
        const clean = String(tag).trim();
        if (!clean) return;
        tagCounts.set(clean, (tagCounts.get(clean) || 0) + 1);
      });
    });

    const sortedTags = Array.from(tagCounts.entries()).sort(function (a, b) {
      return b[1] - a[1] || a[0].localeCompare(b[0]);
    });

    if (state.activeTag !== 'All' && !tagCounts.has(state.activeTag)) {
      state.activeTag = 'All';
    }

    const pills = [{ name: 'All', count: state.posts.length }].concat(
      sortedTags.map(function (entry) {
        return { name: entry[0], count: entry[1] };
      })
    );

    dom.tagFilterBar.innerHTML = pills
      .map(function (pill) {
        const isActive = state.activeTag.toLowerCase() === pill.name.toLowerCase();
        const activeClasses =
          'bg-stone-900 text-white border-stone-900 dark:bg-amber-500 dark:text-stone-950 dark:border-amber-500';
        const idleClasses =
          'bg-white text-stone-700 border-stone-200 hover:border-stone-300 hover:bg-stone-50 dark:bg-stone-900 dark:text-stone-300 dark:border-stone-800 dark:hover:border-stone-700';

        return (
          '<button type="button" role="tab" aria-selected="' + isActive + '" data-tag="' + escapeHtml(pill.name) + '" ' +
          'class="shrink-0 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ' +
          (isActive ? activeClasses : idleClasses) + '">' +
          '<span>' + escapeHtml(pill.name) + '</span>' +
          '<span class="opacity-65 text-[11px]">' + pill.count + '</span>' +
          '</button>'
        );
      })
      .join('');
  }

  function renderBookmarksControl() {
    const count = state.bookmarks.size;
    dom.bookmarksCountBadge.textContent = String(count);
    dom.bookmarksFilterBtn.setAttribute('aria-pressed', String(state.bookmarksOnly));

    if (state.bookmarksOnly) {
      dom.bookmarksFilterBtn.classList.add(
        'border-accent-600',
        'bg-orange-50',
        'text-accent-600',
        'dark:border-amber-500',
        'dark:bg-amber-500/15',
        'dark:text-amber-300'
      );
      dom.bookmarksFilterIcon.setAttribute('fill', 'currentColor');
    } else {
      dom.bookmarksFilterBtn.classList.remove(
        'border-accent-600',
        'bg-orange-50',
        'text-accent-600',
        'dark:border-amber-500',
        'dark:bg-amber-500/15',
        'dark:text-amber-300'
      );
      dom.bookmarksFilterIcon.setAttribute('fill', 'none');
    }
  }

  function buildTagChipsHtml(tags) {
    return (tags || [])
      .slice(0, 3)
      .map(function (tag) {
        return (
          '<span class="inline-flex items-center rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-semibold text-stone-700 dark:bg-stone-800 dark:text-stone-300">' +
          escapeHtml(tag) +
          '</span>'
        );
      })
      .join('');
  }

  function buildBookmarkIconSvg(isBookmarked) {
    return (
      '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="' +
      (isBookmarked ? 'currentColor' : 'none') +
      '" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />' +
      '</svg>'
    );
  }

  function renderFeaturedCard(post) {
    const isBookmarked = state.bookmarks.has(post.id);
    const readMins = calculateReadingTime(post.content);
    const excerpt = post.excerpt || deriveExcerpt(post.content);

    return (
      '<article data-open-post="' + escapeHtml(post.id) + '" tabindex="0" role="button" ' +
      'class="group cursor-pointer overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:border-stone-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-accent-600/30 dark:border-stone-800 dark:bg-stone-900/75 dark:hover:border-stone-700">' +
        '<div class="grid grid-cols-1 lg:grid-cols-12">' +
          '<div class="relative h-56 overflow-hidden lg:col-span-6 lg:h-auto lg:min-h-[290px]">' +
            '<div class="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">' +
              renderCoverSvg(post.cover, 'feat-' + escapeHtml(post.id)) +
            '</div>' +
            '<span class="absolute left-4 top-4 rounded-full bg-stone-950/75 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-white backdrop-blur-sm">Featured</span>' +
          '</div>' +
          '<div class="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">' +
            '<div>' +
              '<div class="mb-3 flex flex-wrap items-center justify-between gap-2">' +
                '<div class="flex flex-wrap gap-1.5">' + buildTagChipsHtml(post.tags) + '</div>' +
                '<button type="button" data-toggle-bookmark="' + escapeHtml(post.id) + '" aria-label="Toggle bookmark" ' +
                'class="rounded-lg p-1.5 transition ' +
                (isBookmarked
                  ? 'text-accent-600 bg-orange-50 dark:text-amber-400 dark:bg-amber-500/15'
                  : 'text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-stone-800 dark:hover:text-stone-200') + '">' +
                  buildBookmarkIconSvg(isBookmarked) +
                '</button>' +
              '</div>' +
              '<h2 class="font-serif text-2xl font-semibold leading-snug tracking-tight text-stone-900 transition-colors group-hover:text-accent-600 sm:text-3xl dark:text-stone-50 dark:group-hover:text-amber-400">' +
                escapeHtml(post.title) +
              '</h2>' +
              '<p class="mt-3 line-clamp-3 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-400">' +
                escapeHtml(excerpt) +
              '</p>' +
            '</div>' +
            '<div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-4 text-xs text-stone-500 dark:border-stone-800 dark:text-stone-400">' +
              '<div class="flex items-center gap-2">' +
                '<span class="flex h-7 w-7 items-center justify-center rounded-full bg-stone-900 text-[11px] font-bold text-white dark:bg-amber-500/20 dark:text-amber-300">' +
                  escapeHtml(getInitials(post.author)) +
                '</span>' +
                '<span class="font-semibold text-stone-800 dark:text-stone-200">' + escapeHtml(post.author || 'Anonymous') + '</span>' +
                '<span>&middot;</span>' +
                '<span>' + escapeHtml(formatDate(post.date)) + '</span>' +
              '</div>' +
              '<div class="flex items-center gap-3 font-medium">' +
                '<span>' + readMins + ' min read</span>' +
                '<span class="inline-flex items-center gap-1 text-stone-500 dark:text-stone-400">' +
                  '<svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>' +
                  (post.likes || 0) +
                '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderArticleCard(post) {
    const isBookmarked = state.bookmarks.has(post.id);
    const readMins = calculateReadingTime(post.content);
    const excerpt = post.excerpt || deriveExcerpt(post.content);

    return (
      '<article data-open-post="' + escapeHtml(post.id) + '" tabindex="0" role="button" ' +
      'class="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-accent-600/30 dark:border-stone-800 dark:bg-stone-900/75 dark:hover:border-stone-700">' +
        '<div class="aspect-[16/9] w-full overflow-hidden">' +
          '<div class="h-full w-full transition-transform duration-500 group-hover:scale-105">' +
            renderCoverSvg(post.cover, 'card-' + escapeHtml(post.id)) +
          '</div>' +
        '</div>' +
        '<div class="flex flex-1 flex-col justify-between p-5">' +
          '<div>' +
            '<div class="mb-2.5 flex items-center justify-between gap-2">' +
              '<div class="flex flex-wrap gap-1.5">' + buildTagChipsHtml(post.tags) + '</div>' +
              '<button type="button" data-toggle-bookmark="' + escapeHtml(post.id) + '" aria-label="Toggle bookmark" ' +
              'class="rounded-lg p-1.5 transition ' +
              (isBookmarked
                ? 'text-accent-600 bg-orange-50 dark:text-amber-400 dark:bg-amber-500/15'
                : 'text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-stone-800 dark:hover:text-stone-200') + '">' +
                buildBookmarkIconSvg(isBookmarked) +
              '</button>' +
            '</div>' +
            '<h3 class="font-serif text-xl font-semibold leading-snug tracking-tight text-stone-900 transition-colors group-hover:text-accent-600 dark:text-stone-50 dark:group-hover:text-amber-400">' +
              escapeHtml(post.title) +
            '</h3>' +
            '<p class="mt-2 line-clamp-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">' +
              escapeHtml(excerpt) +
            '</p>' +
          '</div>' +
          '<div class="mt-5 flex items-center justify-between border-t border-stone-100 pt-3.5 text-xs text-stone-500 dark:border-stone-800 dark:text-stone-400">' +
            '<div class="flex items-center gap-2 min-w-0">' +
              '<span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-stone-900 text-[10px] font-bold text-white dark:bg-amber-500/20 dark:text-amber-300">' +
                escapeHtml(getInitials(post.author)) +
              '</span>' +
              '<span class="truncate font-semibold text-stone-800 dark:text-stone-200">' + escapeHtml(post.author || 'Anonymous') + '</span>' +
            '</div>' +
            '<div class="flex shrink-0 items-center gap-2.5">' +
              '<span>' + escapeHtml(formatDate(post.date)) + '</span>' +
              '<span>&middot;</span>' +
              '<span class="font-medium text-stone-700 dark:text-stone-300">' + readMins + 'm</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderFeed() {
    renderTagFilters();
    renderBookmarksControl();

    const filtered = getFilteredPosts();
    const totalCount = state.posts.length;
    dom.feedStatsText.textContent = totalCount + (totalCount === 1 ? ' article' : ' articles');

    const hasActiveFilters =
      state.bookmarksOnly || state.activeTag !== 'All' || state.searchQuery.trim().length > 0;

    if (hasActiveFilters) {
      const parts = [];
      if (state.bookmarksOnly) parts.push('Saved bookmarks');
      if (state.activeTag !== 'All') parts.push('Tag: ' + state.activeTag);
      if (state.searchQuery.trim()) parts.push('Search: "' + state.searchQuery.trim() + '"');
      dom.activeFilterSummary.textContent =
        'Showing ' + filtered.length + ' of ' + totalCount + ' articles (' + parts.join(' · ') + ')';
      dom.activeFilterBanner.classList.remove('hidden');
      dom.activeFilterBanner.classList.add('flex');
    } else {
      dom.activeFilterBanner.classList.add('hidden');
      dom.activeFilterBanner.classList.remove('flex');
    }

    if (filtered.length === 0) {
      dom.featuredContainer.innerHTML = '';
      dom.articlesGrid.innerHTML = '';
      dom.emptyState.classList.remove('hidden');

      if (state.posts.length === 0) {
        dom.emptyStateTitle.textContent = 'Your journal is empty';
        dom.emptyStateDesc.textContent = 'Write your first Markdown article or restore the curated sample posts.';
      } else if (state.bookmarksOnly) {
        dom.emptyStateTitle.textContent = 'No bookmarked articles yet';
        dom.emptyStateDesc.textContent = 'Click the bookmark icon on any article card or inside the reader to save it here.';
      } else {
        dom.emptyStateTitle.textContent = 'No matching articles';
        dom.emptyStateDesc.textContent = 'Try adjusting your search query, clearing tag filters, or writing a new Markdown article.';
      }
      return;
    }

    dom.emptyState.classList.add('hidden');

    // Show featured card for the newest post when viewing unfiltered feed
    if (!hasActiveFilters && filtered.length >= 2) {
      dom.featuredContainer.innerHTML = renderFeaturedCard(filtered[0]);
      dom.articlesGrid.innerHTML = filtered.slice(1).map(renderArticleCard).join('');
    } else {
      dom.featuredContainer.innerHTML = '';
      dom.articlesGrid.innerHTML = filtered.map(renderArticleCard).join('');
    }
  }

  /* -------------------------------------------------------------------------- */
  /*  Article Reader Modal                                                      */
  /* -------------------------------------------------------------------------- */

  function updateReaderActions(post) {
    const isBookmarked = state.bookmarks.has(post.id);
    const isLiked = state.likedPosts.has(post.id);

    dom.readerLikeCount.textContent = String(post.likes || 0);
    if (isLiked) {
      dom.readerLikeBtn.classList.add('border-rose-300', 'bg-rose-50', 'text-rose-600', 'dark:border-rose-500/40', 'dark:bg-rose-950/40', 'dark:text-rose-400');
      dom.readerLikeBtn.querySelector('svg').setAttribute('fill', 'currentColor');
    } else {
      dom.readerLikeBtn.classList.remove('border-rose-300', 'bg-rose-50', 'text-rose-600', 'dark:border-rose-500/40', 'dark:bg-rose-950/40', 'dark:text-rose-400');
      dom.readerLikeBtn.querySelector('svg').setAttribute('fill', 'none');
    }

    dom.readerBookmarkLabel.textContent = isBookmarked ? 'Saved' : 'Save';
    if (isBookmarked) {
      dom.readerBookmarkBtn.classList.add('border-amber-300', 'bg-orange-50', 'text-accent-600', 'dark:border-amber-500/40', 'dark:bg-amber-500/15', 'dark:text-amber-300');
      dom.readerBookmarkBtn.querySelector('svg').setAttribute('fill', 'currentColor');
    } else {
      dom.readerBookmarkBtn.classList.remove('border-amber-300', 'bg-orange-50', 'text-accent-600', 'dark:border-amber-500/40', 'dark:bg-amber-500/15', 'dark:text-amber-300');
      dom.readerBookmarkBtn.querySelector('svg').setAttribute('fill', 'none');
    }
  }

  function resetReaderDeleteConfirm() {
    dom.readerDeleteBtn.classList.remove('hidden');
    dom.readerDeleteConfirm.classList.add('hidden');
    dom.readerDeleteConfirm.classList.remove('flex');
  }

  function openReader(postId) {
    const post = state.posts.find(function (p) { return p.id === postId; });
    if (!post) return;

    state.activeReaderId = post.id;
    resetReaderDeleteConfirm();

    dom.readerCover.innerHTML = renderCoverSvg(post.cover, 'reader-' + escapeHtml(post.id));
    dom.readerTags.innerHTML = (post.tags || [])
      .map(function (t) {
        return (
          '<span class="rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-semibold text-stone-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300">' +
          escapeHtml(t) +
          '</span>'
        );
      })
      .join('');

    dom.readerTitle.textContent = post.title;
    dom.readerAuthorAvatar.textContent = getInitials(post.author);
    dom.readerAuthor.textContent = post.author || 'Anonymous';
    dom.readerDate.textContent = formatDate(post.date);

    const mins = calculateReadingTime(post.content);
    const words = countWords(post.content);
    dom.readerReadTime.textContent = mins + ' min read · ' + words + ' words';

    dom.readerContent.innerHTML = parseMarkdown(post.content);
    updateReaderActions(post);

    dom.readingProgressBar.style.width = '0%';
    dom.readerModal.classList.remove('hidden');
    dom.readerModal.scrollTop = 0;
    document.body.style.overflow = 'hidden';
  }

  function closeReader() {
    state.activeReaderId = null;
    resetReaderDeleteConfirm();
    dom.readerModal.classList.add('hidden');
    if (dom.editorModal.classList.contains('hidden')) {
      document.body.style.overflow = '';
    }
  }

  /* -------------------------------------------------------------------------- */
  /*  Markdown Editor Modal                                                     */
  /* -------------------------------------------------------------------------- */

  function renderCoverPresetPicker() {
    dom.coverPresetPicker.innerHTML = Object.keys(COVER_PRESETS)
      .map(function (key) {
        const preset = COVER_PRESETS[key];
        const isSelected = state.selectedCover === key;
        return (
          '<button type="button" data-cover-key="' + escapeHtml(key) + '" title="' + escapeHtml(preset.label) + '" ' +
          'aria-label="Select cover ' + escapeHtml(preset.label) + '" ' +
          'class="h-8 w-8 rounded-lg border-2 transition ' +
          (isSelected ? 'border-stone-900 scale-110 ring-2 ring-accent-600/30 dark:border-amber-400' : 'border-transparent opacity-80 hover:opacity-100') + '" ' +
          'style="background: ' + preset.swatch + ';"></button>'
        );
      })
      .join('');
  }

  function setEditorMode(mode) {
    state.editorMode = mode;

    document.querySelectorAll('.editor-mode-btn').forEach(function (btn) {
      const isActive = btn.getAttribute('data-editor-mode') === mode;
      btn.classList.toggle('bg-white', isActive);
      btn.classList.toggle('text-stone-900', isActive);
      btn.classList.toggle('shadow-sm', isActive);
      btn.classList.toggle('dark:bg-stone-950', isActive);
      btn.classList.toggle('dark:text-stone-100', isActive);
      if (!isActive) {
        btn.classList.add('text-stone-500', 'dark:text-stone-400');
      } else {
        btn.classList.remove('text-stone-500', 'dark:text-stone-400');
      }
    });

    if (mode === 'write') {
      dom.editorWritePane.classList.remove('hidden');
      dom.editorPreviewPane.classList.add('hidden');
      dom.editorWorkspace.classList.remove('md:grid-cols-2');
      dom.editorWorkspace.classList.add('md:grid-cols-1');
    } else if (mode === 'preview') {
      dom.editorWritePane.classList.add('hidden');
      dom.editorPreviewPane.classList.remove('hidden');
      dom.editorWorkspace.classList.remove('md:grid-cols-2');
      dom.editorWorkspace.classList.add('md:grid-cols-1');
    } else {
      dom.editorWritePane.classList.remove('hidden');
      dom.editorPreviewPane.classList.remove('hidden');
      dom.editorWorkspace.classList.remove('md:grid-cols-1');
      dom.editorWorkspace.classList.add('md:grid-cols-2');
    }
  }

  function updateEditorPreview() {
    const title = dom.postTitleInput.value.trim();
    const content = dom.postContentInput.value;

    dom.previewTitleText.textContent = title || 'Untitled Article';
    const words = countWords(content);
    const mins = calculateReadingTime(content);
    dom.editorStatsBadge.textContent = words + (words === 1 ? ' word' : ' words') + ' · ' + mins + ' min read';

    if (!content.trim()) {
      dom.editorPreviewContent.innerHTML =
        '<p class="text-sm italic text-stone-400 dark:text-stone-500">Live Markdown preview will appear here as you type...</p>';
    } else {
      dom.editorPreviewContent.innerHTML = parseMarkdown(content);
    }
  }

  function openEditor(postId) {
    dom.editorErrorMsg.classList.add('hidden');
    dom.editorErrorMsg.textContent = '';

    if (postId) {
      const post = state.posts.find(function (p) { return p.id === postId; });
      if (!post) return;
      state.editingPostId = post.id;
      dom.editorModalTitle.textContent = 'Edit Article';
      dom.savePostBtn.textContent = 'Save Changes';
      dom.postTitleInput.value = post.title;
      dom.postAuthorInput.value = post.author || '';
      dom.postTagsInput.value = (post.tags || []).join(', ');
      dom.postExcerptInput.value = post.excerpt || '';
      dom.postContentInput.value = post.content || '';
      state.selectedCover = COVER_PRESETS[post.cover] ? post.cover : 'terracotta-grid';
    } else {
      state.editingPostId = null;
      dom.editorModalTitle.textContent = 'Write New Post';
      dom.savePostBtn.textContent = 'Publish Article';
      dom.postTitleInput.value = '';
      dom.postAuthorInput.value = 'Abhishek Singh';
      dom.postTagsInput.value = 'JavaScript, Engineering';
      dom.postExcerptInput.value = '';
      dom.postContentInput.value = '';
      state.selectedCover = 'terracotta-grid';
    }

    renderCoverPresetPicker();
    setEditorMode(window.innerWidth < 768 ? 'write' : 'split');
    updateEditorPreview();

    dom.editorModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    setTimeout(function () {
      dom.postTitleInput.focus();
    }, 30);
  }

  function closeEditor() {
    state.editingPostId = null;
    dom.editorModal.classList.add('hidden');
    if (dom.readerModal.classList.contains('hidden')) {
      document.body.style.overflow = '';
    }
  }

  function insertMarkdownSyntax(action) {
    const textarea = dom.postContentInput;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const value = textarea.value;
    const selected = value.slice(start, end);

    let replacement = '';
    let cursorOffsetStart = 0;
    let cursorOffsetEnd = 0;

    switch (action) {
      case 'h2':
        replacement = '\n## ' + (selected || 'Section Heading') + '\n';
        cursorOffsetStart = 4;
        cursorOffsetEnd = replacement.length - 1;
        break;
      case 'h3':
        replacement = '\n### ' + (selected || 'Subsection Heading') + '\n';
        cursorOffsetStart = 5;
        cursorOffsetEnd = replacement.length - 1;
        break;
      case 'bold':
        replacement = '**' + (selected || 'bold text') + '**';
        cursorOffsetStart = 2;
        cursorOffsetEnd = replacement.length - 2;
        break;
      case 'italic':
        replacement = '*' + (selected || 'italic text') + '*';
        cursorOffsetStart = 1;
        cursorOffsetEnd = replacement.length - 1;
        break;
      case 'code':
        replacement = '`' + (selected || 'inlineCode') + '`';
        cursorOffsetStart = 1;
        cursorOffsetEnd = replacement.length - 1;
        break;
      case 'codeblock':
        replacement = '\n```js\n' + (selected || 'console.log("Hello Inkwell");') + '\n```\n';
        cursorOffsetStart = 7;
        cursorOffsetEnd = replacement.length - 5;
        break;
      case 'quote':
        replacement = '\n> ' + (selected || 'Insightful quote here.') + '\n';
        cursorOffsetStart = 3;
        cursorOffsetEnd = replacement.length - 1;
        break;
      case 'ul':
        replacement = '\n- ' + (selected || 'List item') + '\n';
        cursorOffsetStart = 3;
        cursorOffsetEnd = replacement.length - 1;
        break;
      case 'ol':
        replacement = '\n1. ' + (selected || 'First item') + '\n';
        cursorOffsetStart = 4;
        cursorOffsetEnd = replacement.length - 1;
        break;
      case 'link':
        replacement = '[' + (selected || 'link text') + '](https://example.com)';
        cursorOffsetStart = 1;
        cursorOffsetEnd = 1 + (selected || 'link text').length;
        break;
      case 'hr':
        replacement = '\n---\n';
        cursorOffsetStart = replacement.length;
        cursorOffsetEnd = replacement.length;
        break;
      default:
        return;
    }

    textarea.value = value.slice(0, start) + replacement + value.slice(end);
    textarea.focus();
    textarea.setSelectionRange(start + cursorOffsetStart, start + cursorOffsetEnd);
    updateEditorPreview();
  }

  /* -------------------------------------------------------------------------- */
  /*  Event Handlers & Initialization                                           */
  /* -------------------------------------------------------------------------- */

  function toggleBookmark(postId) {
    if (state.bookmarks.has(postId)) {
      state.bookmarks.delete(postId);
      showToast('Removed from saved');
    } else {
      state.bookmarks.add(postId);
      showToast('Saved to bookmarks');
    }
    persistBookmarks();
    renderFeed();

    if (state.activeReaderId === postId) {
      const post = state.posts.find(function (p) { return p.id === postId; });
      if (post) updateReaderActions(post);
    }
  }

  function handleSearchChange(value) {
    state.searchQuery = value;
    dom.searchInput.value = value;
    dom.searchInputMobile.value = value;
    dom.clearSearchBtn.classList.toggle('hidden', !value);
    renderFeed();
  }

  function clearAllFilters() {
    state.activeTag = 'All';
    state.bookmarksOnly = false;
    handleSearchChange('');
  }

  function bindEvents() {
    // Brand click resets filters
    dom.brandResetBtn.addEventListener('click', clearAllFilters);

    // Theme toggle
    dom.themeToggleBtn.addEventListener('click', toggleTheme);

    // Search inputs
    dom.searchInput.addEventListener('input', function (e) {
      handleSearchChange(e.target.value);
    });
    dom.searchInputMobile.addEventListener('input', function (e) {
      handleSearchChange(e.target.value);
    });
    dom.clearSearchBtn.addEventListener('click', function () {
      handleSearchChange('');
      dom.searchInput.focus();
    });

    // Bookmarks filter toggle
    dom.bookmarksFilterBtn.addEventListener('click', function () {
      state.bookmarksOnly = !state.bookmarksOnly;
      renderFeed();
    });

    // Tag filter delegation
    dom.tagFilterBar.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-tag]');
      if (!btn) return;
      state.activeTag = btn.getAttribute('data-tag') || 'All';
      renderFeed();
    });

    // Clear filters buttons
    dom.resetFiltersBtn.addEventListener('click', clearAllFilters);
    dom.emptyClearFiltersBtn.addEventListener('click', clearAllFilters);

    // Write post buttons
    dom.writePostBtn.addEventListener('click', function () { openEditor(null); });
    dom.emptyWritePostBtn.addEventListener('click', function () { openEditor(null); });

    // Inline Reset Sample Posts flow
    dom.resetTriggerBtn.addEventListener('click', function () {
      dom.resetTriggerBtn.classList.add('hidden');
      dom.resetConfirmBar.classList.remove('hidden');
      dom.resetConfirmBar.classList.add('flex');
    });
    dom.cancelResetBtn.addEventListener('click', function () {
      dom.resetConfirmBar.classList.add('hidden');
      dom.resetConfirmBar.classList.remove('flex');
      dom.resetTriggerBtn.classList.remove('hidden');
    });
    dom.confirmResetBtn.addEventListener('click', function () {
      state.posts = cloneSamplePosts();
      state.bookmarks.clear();
      state.likedPosts.clear();
      persistPosts();
      persistBookmarks();
      persistLikes();
      clearAllFilters();
      dom.resetConfirmBar.classList.add('hidden');
      dom.resetConfirmBar.classList.remove('flex');
      dom.resetTriggerBtn.classList.remove('hidden');
      showToast('Sample posts restored');
    });

    // Feed card clicks & bookmark buttons (event delegation)
    function handleFeedClick(e) {
      const bookmarkBtn = e.target.closest('[data-toggle-bookmark]');
      if (bookmarkBtn) {
        e.stopPropagation();
        toggleBookmark(bookmarkBtn.getAttribute('data-toggle-bookmark'));
        return;
      }
      const card = e.target.closest('[data-open-post]');
      if (card) {
        openReader(card.getAttribute('data-open-post'));
      }
    }

    function handleFeedKeydown(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('[data-open-post]');
        if (card && !e.target.closest('[data-toggle-bookmark]')) {
          e.preventDefault();
          openReader(card.getAttribute('data-open-post'));
        }
      }
    }

    dom.featuredContainer.addEventListener('click', handleFeedClick);
    dom.featuredContainer.addEventListener('keydown', handleFeedKeydown);
    dom.articlesGrid.addEventListener('click', handleFeedClick);
    dom.articlesGrid.addEventListener('keydown', handleFeedKeydown);

    // Reader modal controls
    dom.closeReaderBtn.addEventListener('click', closeReader);
    dom.readerModal.addEventListener('click', function (e) {
      if (e.target === dom.readerModal) closeReader();
    });

    dom.readerModal.addEventListener('scroll', function () {
      const scrollable = dom.readerModal.scrollHeight - dom.readerModal.clientHeight;
      if (scrollable <= 0) {
        dom.readingProgressBar.style.width = '100%';
        return;
      }
      const progress = Math.min(100, Math.max(0, (dom.readerModal.scrollTop / scrollable) * 100));
      dom.readingProgressBar.style.width = progress + '%';
    });

    dom.readerBookmarkBtn.addEventListener('click', function () {
      if (state.activeReaderId) toggleBookmark(state.activeReaderId);
    });

    dom.readerLikeBtn.addEventListener('click', function () {
      if (!state.activeReaderId) return;
      const post = state.posts.find(function (p) { return p.id === state.activeReaderId; });
      if (!post) return;

      if (state.likedPosts.has(post.id)) {
        state.likedPosts.delete(post.id);
        post.likes = Math.max(0, (post.likes || 0) - 1);
      } else {
        state.likedPosts.add(post.id);
        post.likes = (post.likes || 0) + 1;
      }
      persistLikes();
      persistPosts();
      updateReaderActions(post);
      renderFeed();
    });

    dom.readerEditBtn.addEventListener('click', function () {
      if (!state.activeReaderId) return;
      const id = state.activeReaderId;
      closeReader();
      openEditor(id);
    });

    dom.readerDeleteBtn.addEventListener('click', function () {
      dom.readerDeleteBtn.classList.add('hidden');
      dom.readerDeleteConfirm.classList.remove('hidden');
      dom.readerDeleteConfirm.classList.add('flex');
    });

    dom.cancelDeletePostBtn.addEventListener('click', resetReaderDeleteConfirm);

    dom.confirmDeletePostBtn.addEventListener('click', function () {
      if (!state.activeReaderId) return;
      const targetId = state.activeReaderId;
      state.posts = state.posts.filter(function (p) { return p.id !== targetId; });
      state.bookmarks.delete(targetId);
      state.likedPosts.delete(targetId);
      persistPosts();
      persistBookmarks();
      persistLikes();
      closeReader();
      renderFeed();
      showToast('Article deleted');
    });

    // Copy code button delegation inside Reader & Editor Preview
    function handleCodeCopyClick(e) {
      const btn = e.target.closest('.copy-code-btn');
      if (!btn) return;
      const wrapper = btn.closest('.code-block-wrapper');
      const codeEl = wrapper ? wrapper.querySelector('pre code') : null;
      if (!codeEl) return;

      const text = codeEl.textContent || '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () {
            markCopied(btn);
          },
          function () {
            fallbackCopy(text, btn);
          }
        );
      } else {
        fallbackCopy(text, btn);
      }
    }

    function markCopied(btn) {
      btn.textContent = 'Copied!';
      btn.classList.add('copied');
      showToast('Code copied to clipboard');
      setTimeout(function () {
        btn.textContent = 'Copy';
        btn.classList.remove('copied');
      }, 1800);
    }

    function fallbackCopy(text, btn) {
      const tmp = document.createElement('textarea');
      tmp.value = text;
      tmp.style.position = 'fixed';
      tmp.style.opacity = '0';
      document.body.appendChild(tmp);
      tmp.select();
      try {
        document.execCommand('copy');
        markCopied(btn);
      } catch (err) {
        showToast('Unable to copy code', 'error');
      }
      document.body.removeChild(tmp);
    }

    dom.readerContent.addEventListener('click', handleCodeCopyClick);
    dom.editorPreviewContent.addEventListener('click', handleCodeCopyClick);

    // Editor Modal controls
    dom.closeEditorBtn.addEventListener('click', closeEditor);
    dom.cancelEditorBtn.addEventListener('click', closeEditor);
    dom.editorModal.addEventListener('click', function (e) {
      if (e.target === dom.editorModal) closeEditor();
    });

    document.querySelectorAll('.editor-mode-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setEditorMode(btn.getAttribute('data-editor-mode'));
      });
    });

    dom.coverPresetPicker.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-cover-key]');
      if (!btn) return;
      state.selectedCover = btn.getAttribute('data-cover-key');
      renderCoverPresetPicker();
    });

    dom.markdownToolbar.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-md-action]');
      if (!btn) return;
      insertMarkdownSyntax(btn.getAttribute('data-md-action'));
    });

    dom.postTitleInput.addEventListener('input', updateEditorPreview);
    dom.postContentInput.addEventListener('input', updateEditorPreview);

    // Support Tab indentation inside Markdown editor
    dom.postContentInput.addEventListener('keydown', function (e) {
      if (e.key === 'Tab') {
        e.preventDefault();
        const start = this.selectionStart;
        const end = this.selectionEnd;
        this.value = this.value.slice(0, start) + '  ' + this.value.slice(end);
        this.selectionStart = this.selectionEnd = start + 2;
        updateEditorPreview();
      }
    });

    dom.editorForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const title = dom.postTitleInput.value.trim();
      const author = dom.postAuthorInput.value.trim() || 'Anonymous';
      const content = dom.postContentInput.value.trim();
      const rawTags = dom.postTagsInput.value
        .split(',')
        .map(function (t) { return t.trim(); })
        .filter(Boolean);
      const tags = rawTags.length ? Array.from(new Set(rawTags)).slice(0, 5) : ['General'];
      const excerpt = dom.postExcerptInput.value.trim() || deriveExcerpt(content);

      if (!title) {
        dom.editorErrorMsg.textContent = 'Please add an article title before publishing.';
        dom.editorErrorMsg.classList.remove('hidden');
        dom.postTitleInput.focus();
        return;
      }

      if (!content) {
        dom.editorErrorMsg.textContent = 'Please write some Markdown content before publishing.';
        dom.editorErrorMsg.classList.remove('hidden');
        dom.postContentInput.focus();
        return;
      }

      if (state.editingPostId) {
        const idx = state.posts.findIndex(function (p) { return p.id === state.editingPostId; });
        if (idx !== -1) {
          state.posts[idx] = Object.assign({}, state.posts[idx], {
            title: title,
            author: author,
            tags: tags,
            excerpt: excerpt,
            cover: state.selectedCover,
            content: content,
          });
        }
        persistPosts();
        const updatedId = state.editingPostId;
        closeEditor();
        renderFeed();
        openReader(updatedId);
        showToast('Article updated');
      } else {
        const slugBase = title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '')
          .slice(0, 40) || 'post';
        const newId = slugBase + '-' + Date.now().toString(36);
        const today = new Date().toISOString().slice(0, 10);

        const newPost = {
          id: newId,
          title: title,
          author: author,
          date: today,
          tags: tags,
          cover: state.selectedCover,
          likes: 0,
          excerpt: excerpt,
          content: content,
        };

        state.posts.unshift(newPost);
        persistPosts();
        closeEditor();
        clearAllFilters();
        openReader(newId);
        showToast('Article published');
      }
    });

    // Global Keyboard Shortcuts
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (!dom.editorModal.classList.contains('hidden')) {
          closeEditor();
        } else if (!dom.readerModal.classList.contains('hidden')) {
          closeReader();
        }
        return;
      }

      const activeTag = document.activeElement ? document.activeElement.tagName : '';
      const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA';

      if (e.key === '/' && !isTyping && dom.editorModal.classList.contains('hidden') && dom.readerModal.classList.contains('hidden')) {
        e.preventDefault();
        dom.searchInput.focus();
      }
    });
  }

  function init() {
    loadInitialState();
    bindEvents();
    renderFeed();
  }

  init();
})();
