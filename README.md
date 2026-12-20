# Hariprasaadh Portfolio

React 18 + Vite single-page portfolio.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` / `npm run preview` | Production build / serve it |
| `npm run lint` | ESLint |
| `npm run format` | Prettier on `src/` |
| `npm test` | Vitest |

## Structure

```
src/
  App.jsx                 Shell: loader, lazy-loaded sections, error boundaries
  components/
    layout/               NavBar, Loader, StarBackground (three.js), ErrorBoundary
    sections/             Banner, Skills, TechStack, Experience, Projects, Education, Contact
    ui/                   Reusable pieces (ProjectCard)
  data/                   All page content (projects, experiences, education, techStack, skillCards)
  hooks/                  useInViewOnce
  config/                 emailjs.js (override with VITE_EMAILJS_* env vars)
  styles/                 index.css imports the per-section stylesheets in cascade order
  assets/                 Fonts, images (WebP), resume
```

Edit page content in `src/data/`, not in components. Every component is a named export;
`App.jsx` code-splits everything below the fold and prefetches it while the loader plays.
