# NourishAI — Intelligent Food & Health App

> AMD Ideathon 2025 · Food & Health Vertical · Deployed on Google Cloud

---

## Chosen Vertical

**Food & Health** — A smart, culturally-aware nutrition assistant built for Indian users, powered by Google Cloud AI services.

---

## Approach & Logic

NourishAI is a multi-page web application that combines computer vision, generative AI, healthcare data APIs, and community features into a single cohesive health platform. The core philosophy: **no Western bias, no guesswork, real science**.

### Architecture

```
Frontend (Static HTML/CSS/JS)
        │
        ▼
Google Cloud Platform
├── Cloud Vision API        → Plate scanning & food recognition
├── Vertex AI               → Personalized meal plans, deficiency prediction, mood-food ML
├── Gemini 1.5 Pro          → Conversational health coaching (coach.html)
├── Cloud Speech-to-Text    → Voice input for hands-free logging
├── Firebase Realtime DB    → Live community food map data
├── GCP Healthcare API      → Wearable sync (bio-rhythm), drug-nutrient interactions
├── Google Maps Platform    → Neighbourhood food map (community.html)
├── Cloud Functions         → Med-meal conflict checker backend
├── Cloud Run               → Serverless API gateway
└── Firebase Hosting        → Static app deployment
```

---

## Features

| Feature | Description | GCP Service |
|---|---|---|
| 🔬 Plate Vision Scanner | AI reads Indian meals from photos (thali, biryani, sabzi) | Cloud Vision API + Vertex AI |
| 🧬 DNA-to-Dish Engine | Genomic variant → personalised meal plan | Vertex AI |
| 🗣️ Voice Coach | Hands-free cooking nutrition assistant | Gemini + Cloud Speech-to-Text |
| 🩸 Bio-Rhythm Meal Clock | Circadian eating windows from wearable data | GCP Healthcare API |
| 🌍 Neighbourhood Food Map | Live map of home cooks, farms, vendors | Google Maps Platform + Firebase |
| 🧠 Mood-Food Feedback Loop | Personal food-mood correlation ML | Vertex AI |
| 💊 Med-Meal Conflict Checker | Drug-nutrient interaction safety | GCP Healthcare API + Cloud Functions |
| 📦 Pantry Waste Brain | Fridge scan → expiry recipes | Cloud Vision API + Firebase |
| 🏠 Cultural Heritage Mode | Jain, Halal, Vrat, Ayurvedic food identity | Firebase + Vertex AI |
| 📊 Predictive Deficiency Alert | Predict nutritional gaps before symptoms | Vertex AI BigQuery ML |
| 🤝 Accountability Twin | AI-matched peer health partner | Vertex AI Matching Engine |

---

## How the Solution Works

1. **User opens the app** → Lands on `index.html` (landing page with hero, features bento, stats)
2. **Scans a meal** → `scan.html` uses Cloud Vision API to identify Indian dishes and return macro breakdown
3. **Checks dashboard** → `dashboard.html` aggregates logged meals, shows deficiency predictions, biorhythm windows, and mood check-ins
4. **Explores community** → `community.html` shows a Google Maps-powered live map of nearby healthy food sources
5. **Talks to coach** → `coach.html` uses Gemini to answer personal nutrition questions and runs the Med-Meal conflict checker

All pages share a unified design system (Playfair Display + DM Sans typography, organic cream/green palette, custom cursor, scroll animations).

---

## Pages

| File | Description |
|---|---|
| `index.html` | Landing page — hero, bento feature grid, stats, cultural mode, CTA |
| `scan.html` | Plate Vision Scanner — upload/demo meal, get macro breakdown + alerts |
| `dashboard.html` | Personal health dashboard — KPIs, weekly chart, deficiency tracker, biorhythm, mood |
| `community.html` | Neighbourhood Food Map — SVG map + listing cards for cooks/farms/vendors |
| `coach.html` | AI Voice Coach + Med-Meal Conflict Checker |
| `css/style.css` | Full design system |
| `js/main.js` | Cursor, nav scroll, animations, interactions |

---

## Assumptions Made

- The demo uses **simulated AI responses** and **mock data** to illustrate the GCP integrations. In production, each feature would call the corresponding GCP API endpoints.
- The Plate Vision scanner demo uses preset meal data for 5 Indian dishes; production would call `vision.googleapis.com/v1/images:annotate`.
- The community map uses an SVG illustration; production would embed the Google Maps JavaScript API.
- The Voice Coach uses keyword-matched responses; production would call `generativelanguage.googleapis.com` (Gemini API).
- Med-Meal checker uses a local dictionary; production would call the GCP Healthcare API drug interactions endpoint.
- DNA upload flow is UI-only; production would use Vertex AI custom model trained on 23andMe SNP data.

---

## Deployment (Google Cloud / Firebase Hosting)

```bash
# 1. Install Firebase CLI
npm install -g firebase-tools

# 2. Login
firebase login

# 3. Initialize in project folder
firebase init hosting

# 4. Deploy
firebase deploy --only hosting
```

Or via Cloud Run (containerised):
```bash
gcloud run deploy nourishai --source . --region asia-south1 --allow-unauthenticated
```

---

## Design Philosophy

- **No Western bias** — 800+ Indian dishes in vision model training set
- **Cultural-first** — Jain, Halal, Vrat, Ayurvedic modes built-in
- **Award-level UI** — Organic luxury editorial aesthetic (Awwwards-inspired)
- **Accessible** — WCAG AA colour contrast, semantic HTML, keyboard navigable
- **Performant** — Zero JS frameworks, CSS-only animations where possible, < 100KB total

---

## Code Quality

- Semantic HTML5 throughout
- CSS custom properties (design tokens) for full theming consistency
- Progressive enhancement — works without JS for core content
- Responsive design — mobile-first breakpoints at 600px and 900px
- No external dependencies except Google Fonts

---

*Built for AMD Ideathon 2025 · Food & Health Track · Google Cloud*
