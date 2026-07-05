# Gonzalo Alonso Carhuancote Dominguez — Personal Portfolio

A premium, modern, bilingual (English/Spanish), and fully responsive portfolio website designed to showcase projects, skills, and professional experience.

---

## ✨ Features

- **🌐 Bilingual Support (i18n)**: Instant and smooth transition between English and Spanish using `next-intl`.
- **🌓 Theme Toggle**: Sleek Dark and Light modes using `next-themes` with custom CSS variables.
- **🖥️ Terminal Contact Form**: An interactive terminal-emulator contact section where visitors can type commands (`help`, `about`, `email`, `clear`, `send`) to send a message.
- **📄 CV Download**: Easily downloadable PDF resume integrated directly into the Hero section, About section, and responsive Mobile Sidebar.
- **📱 Fully Responsive Design**: Mobile-first layout with a fluid slide-in navigation sidebar, blurred overlays, and uniform typography scaling using the modern **Outfit** font.
- **⚙️ Professional Tooling**: Standardized code formatting and git history with **Conventional Commits** enforced via Git Hooks using Husky and Commitlint.

---

## 🛠️ Technology Stack

- **Core**: Next.js 16 (App Router, Static Export), React, TypeScript
- **Styling**: Vanilla CSS (using CSS Modules for scoped styles)
- **Animations**: Framer Motion for premium micro-interactions and transitions
- **Localization**: next-intl
- **Themes**: next-themes
- **Icons**: Lucide React
- **Git Hooks**: Husky & Commitlint

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (v18.x or higher recommended).

### Installation

1. Clone this repository locally.
2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

To launch the development server, run:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to view the portfolio.

### Building for Production (Static Export)

To verify TypeScript types, lint guidelines, and export the site as optimized static assets:
```bash
npm run build
```
The compiled output will be generated inside the `out/` directory, ready to be hosted on static platforms like GitHub Pages, Vercel, or Netlify.

---

## 📂 Project Structure

```
├── messages/          # Language files (en.json, es.json)
├── public/            # Static assets (images, resume.pdf)
└── src/
    ├── app/           # App router layouts and pages
    ├── components/    # Reusable UI components (Navbar, Hero, Skills, etc.)
    └── data/          # Configurable portfolio content (portfolio.ts)
```

---

## 📄 Customizing Your CV (PDF)

Place your CV PDF file inside the `public/` directory and name it `resume.pdf`. 

If you prefer a different filename, update the `resumeUrl` property inside `src/data/portfolio.ts`:
```typescript
export const personalInfo = {
  // ... other properties
  resumeUrl: '/your-custom-filename.pdf',
};
```
