# 🚀 COSMOS — Space Dashboard

An interactive space data dashboard powered by real NASA and SpaceDevs APIs. Explore today's astronomy picture, upcoming rocket launches, and detailed planetary data — all in a sleek dark-mode UI built with Tailwind CSS utility classes.

## ✨ Features

- 🌌 **Today in Space (APOD)** — Fetches NASA's Astronomy Picture of the Day with title, explanation, copyright, and HD image link; supports custom date selection
- 🚀 **Upcoming Launches** — Live rocket launch data from the SpaceDevs API
- 🪐 **Planets Explorer** — Data cards for all 8 solar system planets with color-coded type badges (Terrestrial, Gas Giant, Ice Giant)
- ⏳ **Lazy Loading** — Each section loads its API data only when first navigated to — no unnecessary requests on page load
- 🔄 **Loading Spinners** — Full-section loaders while API data is being fetched
- 🗂️ **SPA-style Navigation** — Section switching with active state management, no page reloads
- 📱 **Responsive Sidebar** — Collapsible sidebar for mobile with toggle button
- 🎨 **Space-themed Design** — Dark gradient background, Space Grotesk and Inter fonts, blue-to-purple color palette

## 🛠️ Tech Stack

- **HTML5** — Semantic app shell
- **CSS3 + Tailwind CSS** — Utility-first styling compiled to `style.css`
- **JavaScript (ES Modules)** — `index.js` (navigation/routing) + `render.js` (API fetching and DOM rendering)
- **NASA APOD API** — `https://api.nasa.gov/planetary/apod`
- **SpaceDevs Launch API** — Rocket launch data
- **Font Awesome 6** — Icon library (loaded via CDN JS)
- **Google Fonts** — Space Grotesk · Inter

## 🚀 Getting Started

```bash
git clone https://github.com/SaifHarraz/Cosmos-Space-Dashboard.git
cd Cosmos-Space-Dashboard
# Open index.html in your browser
# Note: requires an internet connection for API calls
```

> **API Key:** The app uses a NASA API key included in `render.js`. For production use, replace with your own key from [api.nasa.gov](https://api.nasa.gov).

## 📂 Project Structure

```
Cosmos-Space-Dashboard/
├── index.html                  # App shell and section markup
└── assets/
    ├── css/
    │   └── style.css           # Compiled Tailwind + custom styles
    ├── js/
    │   ├── index.js            # Navigation, tab switching, sidebar toggle
    │   └── render.js           # API calls and DOM rendering (APOD, Planets, Launches)
    └── images/
        └── favicon.png
```

## 📸 Dashboard Sections

| Section | Data Source | Description |
|---|---|---|
| Today in Space | NASA APOD API | Daily astronomy image/video with metadata |
| Launches | SpaceDevs API | Upcoming rocket launch schedule |
| Planets | SpaceDevs Solar System | Planet cards with type, color theme, and data |