<div align="center">

# Keshaboina Karthik (KKY) — Personal Portfolio Website

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla_ES6-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

**Personal developer portfolio website for Keshaboina Karthik — showcasing AI / Gen AI internship work at Centle India, full-stack & Python projects, achievements, certifications, and downloadable résumé.**

</div>

---

## Project Objectives

- Present a fast, zero-build-step portfolio highlighting **Generative AI**, **Python**, and **full-stack web development** projects for recruiters and hiring managers.
- Provide easy filtering/searching across projects, interactive timeline details, and direct contact / résumé access.

---

## Actual Implemented Features

- **Animated Build Replay (`agents.js`)**: Scripted cursor-reveal entrance with a **Motion on/off** toggle, automatic `prefers-reduced-motion` support, speed control, tour mode, and optional sound effects.
- **Filterable Project Showcase (`main.js`)**: Category tabs (`All`, `Web App`, `Engineering`, `E-Commerce`, `Python`), live search bar, technology tags, and links to live demos / GitHub repositories.
- **Internship & Leadership Sections (`index.html`)**: Details the 3-month **Gen AI Developer Internship at Centle India**, **Centle Tri City AI-thon 2026**, Tech-a-Thon 2025 & Acumen 2024 Runner-Up awards, and Python PCEP / Oracle SQL certifications.
- **Education & Interactive Journey Timeline**: Expandable accordion covering B.E. Mechanical Engineering (Vasavi College of Engineering, 2022–2026, CGPA 7.97/10) through recent projects and events.
- **Responsive Design & Mobile Navigation**: Accessible keyboard-friendly nav menu and skip link.
- **Contact & Résumé**: Direct `mailto:` inquiry form, LinkedIn/GitHub links, and downloadable PDF résumé (`assets/Keshaboina-Karthik-Resume.pdf`).

---

## Technology Stack

- **Frontend:** Semantic HTML5, CSS3 (custom properties & responsive layout), Vanilla JavaScript (ES6+)
- **Typography:** Google Fonts (`Anton`, `Caveat`, `Manrope`)
- **Assets:** SVG monogram logo & favicon, portrait image, PDF résumé, WAV sound effects
- **Build Tooling:** None required (static site)

---

## Project Structure

```text
Karthik-PortFolio-Web/
├── assets/
│   ├── favicon.svg
│   ├── Keshaboina-Karthik-Resume.pdf
│   ├── portrait.jpg
│   └── sfx/                   # Optional UI sound effects
├── agents.js                  # Scripted build-reveal animation engine
├── index.html                 # Portfolio markup, metadata & sections
├── main.js                    # Project catalog, experience, skills & UI logic
├── style.css                  # Theme variables, layout & responsive styles
├── LICENSE.txt
└── README.md
```

---

## Local Setup & Execution

### Prerequisites
- Any modern web browser
- Python 3 (or Node.js) for serving files locally

### Run Locally
```bash
git clone https://github.com/keshaboinakarthikyadav05-sketch/Karthik-PortFolio-Web.git
cd Karthik-PortFolio-Web

# Using Python:
python -m http.server 5500
```
Open `http://localhost:5500` (append `?still` to skip the scripted animation).

Alternatively, with Node.js:
```bash
npx serve .
```

---

## Troubleshooting

- **Sound effects do not play automatically**: Browsers restrict audio autoplay until user interaction; click the sound toggle inside the animation bar.
- **Animation feels distracting during editing**: Open `http://localhost:5500/?still` or click **Motion on** to switch to static mode.

---

## Future Improvements

- Add **Predictive ML System** and **FirstShow (BMS-alert)** project cards to `main.js`.
- Remove duplicate source copies in `my-files/` and leftover template guide files (`PROMPT.md`, `SETUP-GUIDE.md`, `SETUP-GUIDE.pdf`) after local backup.
- Add Open Graph / Twitter preview meta tags for richer LinkedIn link previews.
- Consider removing or masking the public phone number in `index.html` for privacy if preferred.

---

## Author

**Keshaboina Karthik** — [GitHub](https://github.com/keshaboinakarthikyadav05-sketch) · [LinkedIn](https://www.linkedin.com/in/keshaboina-karthik-yadav-200510o)
