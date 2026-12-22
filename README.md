# Ismail Elhassouni — Portfolio

Personal software engineering portfolio built with React 19, TypeScript, and Vite.

**Live site:** [ismailelhassouni.github.io/portfolio](https://IsmailElhassouni.github.io/portfolio)

## Project Structure

```text
.
├── .github/workflows/deploy-pages.yml  # Automated GitHub Pages deployment
├── public/
│   └── favicon.svg
├── src/
│   ├── components/                     # Shared UI & navigation components
│   │   ├── MobileMenu.tsx
│   │   ├── NavBar.tsx
│   │   └── ScrollReveal.tsx
│   ├── data/
│   │   └── portfolio.ts                # Projects, skills, experience, education & links
│   ├── sections/                       # Page sections
│   │   ├── Hero.tsx
│   │   ├── Projects.tsx
│   │   ├── About.tsx
│   │   └── Contact.tsx
│   ├── App.tsx
│   ├── index.css                       # Design tokens, light/dark themes & styles
│   └── main.tsx
├── .env.example
├── index.html
├── package.json
└── vite.config.ts
```

## Local Development

```bash
git clone https://github.com/IsmailElhassouni/portfolio.git
cd portfolio
npm install
npm run dev
```

### Environment Variables

Copy `.env.example` to `.env` and fill in your EmailJS credentials for the contact form:

```env
VITE_serviceid=your_emailjs_service_id
VITE_tempid=your_emailjs_template_id
VITE_pubKey=your_emailjs_public_key
```

## Scripts

- `npm run dev` — Start local development server
- `npm run build` — Type-check and build production bundle to `dist/`
- `npm run lint` — Run ESLint
- `npm run preview` — Preview production build locally
- `npm run deploy` — Build and deploy to `gh-pages`