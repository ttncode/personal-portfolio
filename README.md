<div align="center">
  <h1>🌐 personal-portfolio</h1>
  <p>
    <strong>Personal portfolio website for Truong Trung Nghia, Full Stack Developer.</strong><br>
    A resume in — a sharp, modern, deploy-simple site out.
  </p>

  [![Vercel](https://img.shields.io/badge/deploy-Vercel-black)](https://vercel.com)
  [![HTML5](https://img.shields.io/badge/HTML5-e34f26)](#)
  [![CSS3](https://img.shields.io/badge/CSS3-1572b6)](#)
  [![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-f7df1e)](#)

  <sub>Built and maintained by <strong>Truong Trung Nghia</strong>.</sub>
</div>

---

## Why it exists

**⚡ No build toolchain**
- Pure HTML + vanilla CSS + JavaScript — no framework, no bundler.
- Deploy-simple: push to `main`, Vercel serves it as-is.

**🎨 Multi-theme system**
- Four selectable themes — Midnight, Arctic, Forest, Dusk — applied via `data-theme` on `<html>`.
- Choice persists across visits via `localStorage`.

**📄 Resume-driven content**
- Hero, About, Experience, Skills, Projects, Education, Contact — all real content, no placeholders.
- Sticky navbar with smooth in-page scroll.

## Structure

```
personal-portfolio/
├── index.html          # Single-page site: hero, about, experience, skills, projects, education, contact
├── assets/
│   ├── css/
│   │   ├── style.css    # Layout, components, typography
│   │   └── themes.css   # Theme variable sets (midnight/arctic/forest/dusk)
│   ├── js/
│   │   ├── main.js      # Navbar, scroll, interaction behavior
│   │   └── theme.js      # Theme selector + persistence
│   └── images/
│       └── avatar.jpeg
└── vercel.json          # Security headers, asset caching, clean URLs
```

## Sections

| Section | Content |
| ------- | ------- |
| Hero | Name, title, intro |
| About | Summary, highlights |
| Experience | Work history |
| Skills | Tech stack |
| Projects | Featured work |
| Education | Academic background |
| Contact | Email, phone, LinkedIn, GitHub |

## Run locally

- Open `index.html` directly in a browser, or
- Serve it: `npx serve .` (or any static file server)

## Deploy

- `vercel --prod`
- Config in `vercel.json`: security headers (`X-Frame-Options`, `X-Content-Type-Options`, etc.), immutable caching for `/assets/*`, clean URLs.
