# Gangga Aditya Saputra | Developer Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-0EA5E9?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)](https://ganggaadityasaputra.vercel.app)

Source code of my personal portfolio: a responsive website presenting my work experience, projects, certifications, and publications as a software developer.

**[View the live site](https://ganggaadityasaputra.vercel.app)**

[![Preview of the portfolio website](app/opengraph-image.jpg)](https://ganggaadityasaputra.vercel.app)

## Features

- **Responsive layout** from small phones to large desktop screens
- **Dark and light mode** with light as the default, remembering the visitor's choice
- **Project case studies**, each with its own page and a swipeable image gallery
- **Certificate viewer** showing the full documents in a dialog
- **Contact form** powered by Web3Forms, with spam protection and clear sending and error states
- **Accessible interface**: keyboard-friendly menu and dialogs, visible focus, and support for reduced motion
- **Search and social metadata**: per-page titles and descriptions, preview images, sitemap, and structured data
- **Security headers**, including a Content Security Policy

## Featured projects

| Project | Summary | Technologies |
| --- | --- | --- |
| [Finara AI](https://ganggaadityasaputra.vercel.app/project/finara-ai) ([source](https://github.com/ganggaasaputra/finara-ai), [live](https://finaraai.vercel.app)) | Personal finance app that records transactions from plain sentences and receipt photos (version 0.3.0) | Next.js, TypeScript, Supabase, Prisma, Google Gemini, Tailwind CSS |
| [Developer Portfolio](https://ganggaadityasaputra.vercel.app/project/portfolio) | This website | Next.js, Tailwind CSS, Motion |
| [Laptop Sales Forecasting System](https://ganggaadityasaputra.vercel.app/project/sales-forecast) ([source](https://github.com/GanggaaSaputra/sistem-peramalan-penjualan-laptop)) | Forecasts monthly laptop sales with Triple Exponential Smoothing, using data from January 2020 to March 2026 (MAPE 9.07%, version 1.0.0) | React, Node.js, Express, MySQL, Tailwind CSS |
| [Logo & Brand Identity Design](https://ganggaadityasaputra.vercel.app/project/design) | KKN-48 Bawean emblem, logo philosophy, and color palette | CorelDRAW |

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 with React Compiler |
| Styling | Tailwind CSS 4 |
| Animation | Motion |
| Contact form | Web3Forms |
| Code quality | ESLint |
| Hosting | Vercel |

## Getting started

### Prerequisites

- Node.js 20.9 or later
- A free [Web3Forms](https://web3forms.com) access key, needed only to send messages from the contact form

### Installation

```bash
git clone https://github.com/GanggaaSaputra/portofolio_gangga.git
cd portofolio_gangga
npm install
```

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_WEB3FORMS_KEY=your_access_key
```

Start the development server, then open [http://localhost:3000](http://localhost:3000):

```bash
npm run dev
```

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Check the code with ESLint |

## Project structure

```text
app/
├── components/      Home page sections and shared components
│   └── project/     Layout and image gallery of the case study pages
├── project/         Project case study pages
├── layout.js        Root layout, font, metadata, and structured data
├── page.js          Home page
├── not-found.jsx    404 page
├── seo.js           Shared SEO settings
├── robots.js        Generates robots.txt
└── sitemap.js       Generates sitemap.xml
data/                Content: profile, experience, certifications, publications, projects
assets/              Images and icons imported by the components
public/              Resume, sample report, and project images
next.config.mjs      Next.js configuration and security headers
```

To update the content of the home page, edit the files in `data/`.

## Security

- Response headers set in `next.config.mjs`: Content Security Policy, clickjacking protection, MIME sniffing protection, and restricted browser permissions
- No server-side code or database, so there is no user data stored by this website
- `NEXT_PUBLIC_WEB3FORMS_KEY` is a public form identifier by design. It can only send messages to the registered inbox, and environment files are excluded from Git

## Contact

**Gangga Aditya Saputra**, Software Developer in Gresik, Indonesia

- Website: [ganggaadityasaputra.vercel.app](https://ganggaadityasaputra.vercel.app)
- LinkedIn: [gangga-aditya-saputra](https://www.linkedin.com/in/gangga-aditya-saputra)
- GitHub: [@GanggaaSaputra](https://github.com/GanggaaSaputra)

---

© 2026 Gangga Aditya Saputra. All rights reserved.
