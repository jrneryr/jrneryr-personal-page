# Junior Neryr — Portfolio

Personal portfolio of Rubilar Santos Nery Junior (Junior Neryr), a web developer working in IT since 2016. I currently work as a full-stack developer at Instituto J&F (Grupo JBS), building web platforms with React and mobile apps with Flutter.

The page brings together my career and work:

- **Sobre mim** — a timeline from Telefônica Educação Digital and MZGROUP to Instituto J&F
- **Projetos** — a carousel of the main projects I've worked on, with period, company and stack
- **Participações** — investor relations (RI) portals built at MZGROUP, filterable by sector
- **Contato** — links to LinkedIn and GitHub

Built with plain HTML, CSS and JavaScript, with no framework or build step. The projects carousel uses [Swiper](https://swiperjs.com/). The site is hosted on GitHub Pages.

## Features

- Responsive layout, from mobile to wide desktop
- Scroll reveal animations, animated counters and a hover light that follows the cursor on cards
- Hero videos framed as a browser and a phone, paused while off screen
- Sector filters and "show more" in the participations list
- Respects `prefers-reduced-motion` and is keyboard navigable

## Structure

- `index.html` — page markup
- `css/styles.css` — styles
- `js/data.js` — projects, participations, sectors and stack lists
- `js/main.js` — renders the lists, carousel, filters, navigation and animations
- `assets/` — logo, project images and videos

To add a project or participation, edit `js/data.js`. The page updates automatically.

## Running locally

Serve the folder with any static server, for example:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy on GitHub Pages

In the repository settings, go to **Pages** and choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
