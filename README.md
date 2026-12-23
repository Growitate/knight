# Knight Lifestyle

Static website for **Knight Lifestyle**, led by CEO **Akshay Gupta** — built with Vite, vanilla HTML, CSS, and JavaScript.

## Quick start

```bash
npm install
npm run dev
```

Build static production files into `dist/`:

```bash
npm run build
npm run preview
```

## Editing content, links, and photos

All editable text, credentials, contact details, and asset paths live in one file: [`content.js`](./content.js).

1. Place your supplied brand logo and founder portraits inside `public/assets/` (for example `public/assets/logo.svg`, `public/assets/founder-hero.jpg`, `public/assets/founder-editorial.jpg`).
2. Set `brand.logoSrc`, `hero.portrait.src`, and `founder.portrait.src` in [`content.js`](./content.js).
3. Replace `[Placeholder: ...]` entries in [`content.js`](./content.js) for founder biography, career experience, education, awards, phone, email, LinkedIn URL, and WhatsApp number (digits only with country code for `whatsappNumber`, e.g. `'9198XXXXXXXX'`).
