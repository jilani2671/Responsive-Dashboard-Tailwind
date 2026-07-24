# 🍽️ BistroPOS — Premium Admin Dashboard

A production-ready, fully responsive Admin Dashboard UI built with **HTML5**, **Tailwind CSS (CDN)**, and **Vanilla JavaScript**. Zero build tools, zero npm — just open `index.html` and go.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

---

## ✨ Features

### 🎨 Design & UX
- **Dark / Light Mode** — persists across sessions via `localStorage`
- **Premium SaaS Aesthetic** — clean slate color palette, Plus Jakarta Sans typography, glassmorphism navbar
- **Micro-animations** — ripple buttons, hover lifts, smooth transitions everywhere
- **Fully Responsive** — pixel-perfect on desktop, tablet, and mobile

### 📐 Layout
| Component | Highlights |
|---|---|
| **Top Navbar** | Sticky, glassmorphism blur, global search, notification bell with badge, profile dropdown, theme toggle |
| **Sidebar** | Collapsible on desktop (icon-only mode with tooltips), drawer overlay on mobile, accordion submenus, active link highlighting |
| **Dashboard Grid** | 4-column metric cards with trend indicators |
| **Charts** | Revenue line chart + Order traffic doughnut (Chart.js), theme-aware color updates |
| **Data Table** | Recent orders with search, status filter, status badges, and pagination |
| **Footer** | Sticky bottom with version info |

### 🧭 Sidebar Menu Structure
```
📊 Dashboard
🏪 Restaurant
   ├── POS Terminal
   ├── Orders List
   ├── Table Layout
   └── Reservations
🍴 Menu Manager
   ├── Categories
   ├── Products
   └── Add Product
👥 Customers
🪪 Staff / HR
   ├── Employees
   ├── Roles & Security
   └── Attendance
📦 Inventory
   ├── Current Stock
   ├── Suppliers
   └── Purchases
📈 Reports / Analytics
   ├── Sales Report
   ├── Profit & Loss
   └── Tax Records
⚙️ Settings
   ├── General Settings
   ├── Payment Methods
   ├── Printer Configs
   └── Users & Profiles
🚪 Logout
```

### ⌨️ Keyboard Shortcuts
| Key | Action |
|---|---|
| `/` | Focus global search (opens mobile search bar on phones) |
| `Escape` | Close dropdowns, mobile search, or sidebar drawer |

---

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/your-username/bistropos-admin-dashboard.git

# Open directly in browser — no build step needed!
cd bistropos-admin-dashboard
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
```

Or simply **double-click** `index.html` in your file explorer.

> [!TIP]
> For the best development experience, use the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) VS Code extension for hot-reload on save.

---

## 📁 Project Structure

```
bistropos-admin-dashboard/
├── index.html      # Main dashboard page (single-page, self-contained)
├── style.css       # Custom styles (scrollbars, transitions, collapsed sidebar, tooltips)
├── script.js       # All interactive logic (IIFE scoped, zero globals)
└── README.md       # You are here
```

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **HTML5** | — | Semantic markup, accessibility (ARIA) |
| **Tailwind CSS** | CDN (latest) | Utility-first styling, responsive design, dark mode |
| **Vanilla JavaScript** | ES6+ | All interactivity — zero dependencies, zero frameworks |
| **Chart.js** | CDN (latest) | Revenue line chart, traffic doughnut chart |
| **Font Awesome** | 6.4.0 (CDN) | 40+ icons across sidebar, navbar, cards, table |
| **Plus Jakarta Sans** | Google Fonts | Premium SaaS typography |

> **No React, No Vue, No Angular, No jQuery, No Bootstrap, No npm, No build tools.**

---

## 🌗 Dark Mode

Dark mode is automatically detected from your system preference on first visit, and can be toggled manually via the 🌙/☀️ button in the navbar. The preference is saved in `localStorage` and persists across page reloads.

Charts, scrollbars, dropdowns, cards, and every UI surface respond to theme changes in real time.

---

## 📱 Responsive Breakpoints

| Breakpoint | Behavior |
|---|---|
| **Desktop** (`≥ 1024px`) | Full sidebar (collapsible to icon-only), inline search, 4-column grid |
| **Tablet** (`640px – 1023px`) | Sidebar hidden (drawer on tap), inline search visible, 2-column grid |
| **Mobile** (`< 640px`) | Sidebar drawer, search icon → slide-down bar, stacked cards, full-width dropdowns |

---

## 🧩 Interactive Features

- **Sidebar collapse/expand** — remembers state in `localStorage`
- **Accordion submenus** — only one open at a time, auto-close on sidebar collapse
- **Notification dropdown** — mark all as read, unread badges, responsive positioning
- **Profile dropdown** — user info, quick links, sign-out
- **Order table** — real-time search by Order ID or Customer, filter by status
- **Global search** — filters sidebar navigation links and auto-expands matching submenus
- **Mobile search** — slide-down search bar with auto-focus and close button

---

## 🔒 Accessibility

- Semantic HTML5 elements (`<nav>`, `<main>`, `<aside>`, `<header>`, `<footer>`)
- ARIA attributes (`aria-label`, `aria-expanded`, `aria-haspopup`, `role`)
- Keyboard navigation support (Escape to close, `/` to search)
- Focus-visible outlines for keyboard users
- Sufficient color contrast in both themes

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 🙌 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](../../issues).

1. Fork the project
2. Create your feature branch (`git checkout -b feature/awesome-feature`)
3. Commit your changes (`git commit -m 'Add awesome feature'`)
4. Push to the branch (`git push origin feature/awesome-feature`)
5. Open a Pull Request

---

## 💡 Acknowledgements

- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS framework
- [Chart.js](https://www.chartjs.org/) — Simple yet flexible charting
- [Font Awesome](https://fontawesome.com/) — Icon library
- [Google Fonts](https://fonts.google.com/) — Plus Jakarta Sans typeface

---

<p align="center">
  Built with ☕ and clean code.<br>
  <strong>BistroPOS</strong> — Restaurant Management, Simplified.
</p>
