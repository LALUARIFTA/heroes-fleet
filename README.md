<div align="center">

# 🚛 Heroes Fleet

Dibuat oleh [Lalu Arif Trasna Ashari](https://github.com/LALUARIFTA) · [Portofolio](https://porto.laluarif.site/)

**Enterprise Fleet Analytics & Management — Dashboard Template**

An open-source, production-grade admin dashboard template for fleet-management SaaS:
finance analytics, vehicle registry, trip monitoring, maintenance scheduling and CO₂
emission reporting — in a single, dependency-light frontend.

**[🔗 Live Demo](https://laluarifta.github.io/heroes-fleet/)** &nbsp;·&nbsp;
[Report Bug](../../issues) &nbsp;·&nbsp;
[Request Feature](../../issues)

![Preview — Heroes Fleet Finance Analytics Dashboard](docs/preview.png)

![License](https://img.shields.io/badge/license-MIT-4F46E5)
![Stack](https://img.shields.io/badge/stack-HTML%20%7C%20Tailwind%20CSS%20%7C%20Chart.js-4F46E5)
![Build](https://img.shields.io/badge/build-none%20%2F%20static-success-brightgreen)
![Backend](https://img.shields.io/badge/backend-not%20required-blue)

</div>

---

## ✨ Features

| Module | What you get |
| --- | --- |
| 📊 **Analytics — Finance** | KPI cards (Revenue, Profit, Expenses, Labour Hours), Revenue area chart (Day/Month/Year), Expenses donut chart, period & date-range filters |
| 🚛 **Vehicles** | Fleet registry with status badges, efficiency metrics, search, sort, pagination and full CRUD |
| 🗺️ **Trips** | Trip monitoring with driver profiles, route stats, revenue per trip and full CRUD |
| 🔧 **Maintenance** | Work-order scheduling with priority, cost tracking, status workflow and full CRUD |
| ⚙️ **Settings** | Profile & notification preferences persisted to `localStorage` |

**Built-in UX patterns**

- ✅ Global quick search (`⌘K` / `Ctrl+K`) across fleets, vehicles and trips
- ✅ Notification center with unread badge & mark-as-read
- ✅ Collapsible sidebar (desktop) + slide-in drawer (mobile)
- ✅ Widget visibility customizer & fullscreen mode
- ✅ Cross-filtering — click a chart segment to filter the data tables
- ✅ Slide-over detail drawer, CRUD modal, confirmation dialog & toast system
- ✅ Animated count-up KPIs, staggered view transitions, custom scrollbars
- ✅ Fully responsive: desktop, tablet & mobile

## 🧰 Tech Stack

| Layer | Technology |
| --- | --- |
| Markup | HTML5 (semantic, accessible) |
| Styling | [Tailwind CSS](https://tailwindcss.com) via CDN + custom design tokens |
| Charts | [Chart.js v4](https://www.chartjs.org) |
| Icons | [Lucide Icons](https://lucide.dev) |
| Fonts | Plus Jakarta Sans & Inter (Google Fonts) |
| Logic | Vanilla JavaScript (ES2020, no framework) |
| Persistence | Browser `localStorage` |

> **No build step.** Clone it, open `index.html`, done. All third-party libraries load
> from CDNs, so the template works from any static host or even the local filesystem.

## 📁 Project Structure

```text
heroes-fleet/
├── index.html                  # Single-page app shell (header, sidebar, modals, drawers)
├── assets/
│   ├── css/
│   │   └── styles.css          # Theme tokens, components, animations, scrollbars
│   ├── js/
│   │   ├── app.js              # Application logic: routing, views, CRUD, charts, state
│   │   └── tailwind.config.js  # Tailwind theme extension (brand palette, shadows, fonts)
│   └── images/
│       └── favicon.svg         # Brand favicon
├── docs/
│   └── preview.png             # Dashboard preview (used in this README)
├── .gitignore
├── LICENSE
└── README.md
```

## 🚀 Getting Started

**Prerequisites:** none. Any modern browser works.

```bash
# 1. Clone the repository
git clone https://github.com/LALUARIFTA/heroes-fleet.git

# 2. Open the template
cd heroes-fleet
#    → double-click index.html, or serve it locally:
python -m http.server 8080     # then visit http://localhost:8080
```

## ⚙️ Customization

| Want to change… | Edit… |
| --- | --- |
| Brand colors, shadows, fonts | `assets/js/tailwind.config.js` (Tailwind theme) and CSS custom properties in `assets/css/styles.css` |
| Demo dataset (fleets, vehicles, trips, maintenance, notifications) | `DEFAULT_STATE` in `assets/js/app.js` |
| Storage key / reset behavior | `STORAGE_KEY` in `assets/js/app.js` |
| Page title, SEO & social preview | `<head>` section of `index.html` |

All user data lives under the `heroes_fleet_prod_state_v1` key in `localStorage`.
Use **Reset Data Default** (profile menu or footer) to restore the demo dataset.

## 📦 Deployment

The template deploys anywhere that serves static files. This repository publishes
automatically to **GitHub Pages** from the `main` branch:

> **Live:** https://laluarifta.github.io/heroes-fleet/

To deploy on your own Pages-enabled repo: `Settings → Pages → Source: Deploy from a branch → main / (root)`.

## 🤝 Contributing

Contributions are welcome! Fork the repo, create a feature branch
(`git checkout -b feature/amazing-feature`), commit your changes and open a Pull Request.

## 📄 License

Distributed under the [MIT License](LICENSE).

---

<div align="center">
Made with 💜 by <a href="https://github.com/LALUARIFTA">LALUARIFTA</a>
</div>
