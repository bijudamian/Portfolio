# Biju Damian — Portfolio

Personal portfolio site built with React, Vite, Tailwind CSS v4, and Framer Motion. Deployed on Vercel.

**Live**: [biju0x.tech](https://biju0x.tech)

## Tech Stack

- **React 19** + TypeScript
- **Vite 6** — build tooling
- **Tailwind CSS 4** — styling
- **Framer Motion** — animations
- **EmailJS** — contact form
- **Vercel** — hosting

## Run Locally

```bash
npm install
npm run dev
```

Create a `.env.local` from `.env.example` and fill in your EmailJS credentials.

## Deploy

Deployed automatically via Vercel on push to `main`. To deploy manually:

```bash
npx vercel --prod
```

## Project Structure

```
src/
├── components/    # UI components (Hero, Contact, Work, etc.)
├── contexts/      # React context (language/i18n)
├── lib/           # Utilities (audio, i18n translations)
├── App.tsx        # Root component
├── main.tsx       # Entry point
└── index.css      # Global styles + Tailwind theme
```
