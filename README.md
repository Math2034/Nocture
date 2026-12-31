<div align="center">

![Nocture Banner](img/banner.png)

# NOCTURE CLUB
### Fictitious Client Project — Nightclub Landing Page

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Formspree](https://img.shields.io/badge/Formspree-FF5733?style=for-the-badge&logo=minutemailer&logoColor=white)](https://formspree.io)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=github&logoColor=white)](https://pages.github.com)

**[→ Live Demo](https://math2034.github.io/Nocture/)**

</div>

---

## 📌 About The Project

Nocture Club is a fictitious client project — a landing page designed for an underground nightclub with a strong visual identity inspired by **early 2000s animated worlds** such as *Batman Beyond* and *Teen Titans*.

The goal was not to build a purely functional website, but to **recreate a feeling** the imagined version of nightlife we carried before ever experiencing it in real life.

> *"This isn't just a club. It's the digital resurrection of a memory we all share the nightlife we dreamed of before we ever felt the bass."*
> — RAMOX

---

## 🖥️ Preview

<!-- Adiciona 2 ou 3 screenshots do site -->
| Hero | About |
|------|-------|
| ![Hero](img/preview-hero.png) | ![About](img/preview-about.png) |

---

## ✨ Features

- Fullscreen GIF background with overlay
- Animated side navigation
- Gallery grid with lazy-loaded images
- Event-booking CTA and contact section
- Contact form prepared for Formspree
- Smooth scroll navigation
- Fully responsive layout

---

## 🎨 Design Decisions

### Color System

| Color | Hex | Usage |
|-------|-----|-------|
| Near Black | `#0D0D0D` | Base background |
| Deep Blue | `#010440` | Depth and atmosphere |
| Electric Blue | `#3243A6` | Futuristic accents |
| Neon Orange | `#F27405` | Primary accent, CTAs |

### Typography
- **Inter** — body text, clean and modern
- **Rajdhani** — headings and UI elements, bold and urban

### Visual Inspiration
Scenes from *Batman Beyond* — futuristic cities, neon lighting, crowded dancefloors, shaped every design decision: dark backgrounds, high contrast, and motion throughout.

---

## 📁 Project Structure
nocture-club/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── video/
│   └── club.gif
└── img/
├── logo1.png
├── alive.jpg
└── ...

---

## 🚀 Getting Started

No dependencies, no build tools. Just clone and open.

```bash
git clone https://github.com/Math2034/Nocture.git
cd Nocture
```

Then open `index.html` in your browser — or use Live Server if you're on VS Code.

---

## 📬 Contact Form

Form submissions are handled by **Formspree** — no backend required. To connect to your own email, replace the form action with your Formspree endpoint:

```html
<form action="https://formspree.io/f/your-id" method="POST">
```

## 🔎 SEO and accessibility audit

See the [SEO, UX and technical audit](NOCTURE-SEO-AUDIT.md) for the issues identified, the fixes applied and the next improvements. The audit is based on the source code and is documented as portfolio evidence.

---

## 📄 License

This is a fictitious project built for portfolio purposes. All content including brand name, events, and copy  is fictional.

---

<div align="center">
  <img src="img/logo1.png" width="60px" alt="Nocture logo" /><br><br>
  <sub>Designed & developed by <a href="https://github.com/Math2034">Matheus</a> · 2026</sub>
</div>



## Contact form setup

The contact form is disabled in the demo until a real Formspree endpoint is
configured. Set `data-endpoint` on the `.contact-form` element in
`index.html` to your own `https://formspree.io/f/yourFormId` endpoint.
The script enables the form only for a valid-looking Formspree URL. Test a
submission against your own endpoint before sharing the site. No messages are
sent by the unconfigured demo.

The side navigation supports keyboard use and Escape. When a navigation link
is selected, focus moves to the destination section.

Run the navigation and form configuration checks with `node tests/navigation.test.cjs` from the repository root. These checks use a simulated DOM.
