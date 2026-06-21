# Ashish B — Portfolio

A premium, recruiter-focused full stack developer portfolio. React + Vite + Framer Motion + React Icons, "Black Comet" dark theme.

## Run locally

```bash
npm install
npm run dev
```

Open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

Output goes to `dist/`. Deploy that folder to Vercel, Netlify, GitHub Pages, etc.

## Edit content

All copy (name, bio, skills, experience, projects, certifications, contact info) lives in one place:

`src/data/portfolioData.js`

Update that file and the whole site updates — no need to touch components.

## Structure

```
src/
├── assets/
├── components/
│   ├── Navbar/        sticky nav, scroll blur, active-section tracking, mobile menu
│   ├── Hero/           heading, CTA buttons, animated code panel, comet/grid/orb background
│   ├── About/           4 highlight cards
│   ├── Skills/          category cards with tag chips
│   ├── Experience/      vertical scroll-reveal timeline
│   ├── Projects/        hover-reveal project cards
│   ├── Certifications/  credential cards
│   ├── Contact/         info panel + validated contact form
│   ├── Footer/
│   └── Shared/          Button, SectionHeader, RevealOnScroll, ScrollProgress
├── data/portfolioData.js
├── styles/ (variables.css, global.css, animations.css)
├── App.jsx
└── main.jsx
```

## Notes

- Replace the GitHub/LinkedIn URLs and demo links in `portfolioData.js` with real ones.
- The contact form validates and shows a success message; it doesn't send email yet — wire it to a service like Formspree, EmailJS, or your own API route in `Contact.jsx`'s `handleSubmit`.
- Respects `prefers-reduced-motion`.
