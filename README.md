# Harman Khaira

Personal portfolio website for **Harman Khaira** (Harmanjit Kaur Khaira) — Computer Science and Engineering student at Lovely Professional University (2025–2029) and aspiring software developer. Built with a clean white-and-red editorial aesthetic, semantic HTML5, modern CSS3, and lightweight vanilla JavaScript — ready to host directly on GitHub Pages with no build step or backend required.

## Features

- **Editorial white-and-red design** — crisp `#FFFFFF` surface, `#FF1F1F` accent red, `#0D0D0D` ink, paired with **Anton**, **Inter Tight**, and **JetBrains Mono**.
- **Instant load** — no preloaders, loading counters, or background videos.
- **Responsive layout** — adapts cleanly across desktop, tablet, and mobile with a dedicated mobile navigation drawer.
- **Complete portfolio sections** — Home/Hero (with custom illustrated character), About Me, Education, Technical Skills (alternating red/white pill and category chips), Professional & Creative Skills, Experience & Leadership, Internships (MSSquare Technologies & Sapphire IQ Innovations Pvt. Ltd. — both marked **UPCOMING**), Projects (AirIndex India & HydroGuard), Certifications, Achievements & Participation, Future Goals & Growth, Creative Portfolio (`@hazeinmono`), Contact, and Footer.
- **Interactive controls** — scroll progress rail, active section navigation with inverted header state on the red Contact section, Certifications category filter tabs (**24** unique credentials), and an in-page certificate preview lightbox modal with verified online credential links.
- **Accessibility & polish** — semantic landmarks, keyboard-dismissible modal and drawer (`Escape`), descriptive `alt` attributes, and `prefers-reduced-motion` support.

## Technologies Used

- **HTML5** — semantic, accessible page structure
- **CSS3** — custom properties, Flexbox/Grid, backdrop blur, responsive media queries
- **Vanilla JavaScript (ES6+)** — scroll progress, active nav tracking, IntersectionObserver reveals, mobile drawer, category filtering, and certificate preview modal
- **Google Fonts** — Anton, Inter Tight, JetBrains Mono
- **GitHub Pages** — static hosting with zero build tools or dependencies

## Project Structure

```text
Harman-Portfolio/
├── .gitignore
├── README.md
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
└── assets/
    ├── images/
    │   └── harman-hero-character.png
    ├── certificates/
    │   └── (32 web-optimized certificate & event scans)
    └── projects/
        └── .gitkeep
```

## Local Preview

Double-click `index.html` to open directly, or serve locally with Python for full testing:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.

## Deploy with GitHub Pages

1. Push the repository files listed above to a public GitHub repository (`.gitignore` excludes private local documents).
2. In your repository on GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Wait a minute for GitHub to publish your site at `https://<your-username>.github.io/<repository-name>/`.

## Connect

- **LinkedIn:** [linkedin.com/in/harmankhaira24](https://www.linkedin.com/in/harmankhaira24/)
- **GitHub:** [github.com/harmankhaira24](https://github.com/harmankhaira24)
- **Unstop:** [unstop.com/u/harmakha67239](https://unstop.com/u/harmakha67239)
