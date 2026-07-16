# Innovative Studio — Website

A 3D-animated, single-page website for **Innovative Studio** — a full-service
branding, premium printing, and creative production studio based in Sharjah, UAE.

> _Designed to Inspire Beyond Imagination — Premium Printing · Branding · Photography_

## ✨ Features

- **Live WebGL background** (Three.js) — an interactive particle field with floating
  glass/wireframe geometry in the brand's amber & purple palette. It reacts to the
  mouse and travels through the scene as you scroll.
- **Scroll-driven animations** (GSAP + ScrollTrigger) — line-by-line heading reveals,
  staggered card entrances, parallax imagery, a sticky "Creative Studio" showcase with
  a synced index, and a word-by-word illuminated brand statement.
- **Video-style motion** — the animated 3D backdrop and looping media panels give the
  site continuous, cinematic movement without any heavy video files.
- **3D tilt & custom cursor** — cards and images tilt in 3D on hover; a blend-mode
  cursor tracks the pointer.
- **Fully responsive** with a mobile slide-in menu, and it respects
  `prefers-reduced-motion`.
- **100% self-contained** — Three.js, GSAP and the web fonts are vendored locally, so
  the site works offline and has no third-party CDN dependencies.

## 🗂 Structure

```
index.html            # markup for all sections
css/
  fonts.css           # self-hosted @font-face declarations
  style.css           # full design system & responsive layout
js/
  three-scene.js      # WebGL background scene
  main.js             # scroll animations, cursor, tilt, counters, menu
  vendor/             # three.min.js, gsap.min.js, ScrollTrigger.min.js
assets/
  fonts/              # Sora + Space Grotesk (woff2)
  img/                # brand photography from the company profile
```

## 🚀 Run locally

It's a static site — just serve the folder:

```bash
python3 -m http.server 8099
# then open http://localhost:8099
```

Or open `index.html` directly in a browser.

## 🏢 Studio details

- **Address:** King Abdul Aziz Street — Behind 2XL Building, Backside of Mega Mall,
  Budaniq, Sharjah, UAE
- **Phone:** +971 50 159 2818 · +971 50 159 2131
- **Email:** studioinnovativeuae@gmail.com
- **Instagram:** [@innovative_ae](https://instagram.com/innovative_ae)

## 🛠 Built with

Three.js · GSAP + ScrollTrigger · vanilla JS · self-hosted Sora & Space Grotesk.
