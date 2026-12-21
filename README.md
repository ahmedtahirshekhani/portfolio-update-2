# Ahmed Tahir Shekhani · Portfolio

Professional portfolio for Ahmed Tahir Shekhani, a software engineer in Frankfurt. The site presents production experience, selected projects, education, and contact details in a single-page layout.

Live site: [https://ahmedtahir.me](https://ahmedtahir.me)

## Features

- Light and dark themes
- Responsive layout with a mobile navigation menu
- Resume-based sections for about, experience, projects, skills, education, recommendations, certifications, and contact
- Downloadable CV
- Contact form via EmailJS
- Optional PostHog analytics

## Tech stack

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS
- Plus Jakarta Sans
- Iconify

## Getting started

```bash
npm install
cp env-example .env
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If that port is already in use:

```bash
npm run dev -- --port 3001
```

Add EmailJS and PostHog values to `.env` before using the contact form or analytics.

## Content

Portfolio copy lives in `src/data/portfolio.ts`. Update that file to change profile details, experience, projects, skills, education, and certifications.

Replace `public/CV.pdf` to update the downloadable resume.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — start the production server
- `npm run lint` — run ESLint

## Author

**Ahmed Tahir Shekhani**

- Portfolio: [https://ahmedtahir.me](https://ahmedtahir.me)
- GitHub: [@ahmedtahirshekhani](https://github.com/ahmedtahirshekhani)
- LinkedIn: [ahmedtahirshekhani2](https://www.linkedin.com/in/ahmedtahirshekhani2)
- Email: ahmedtahir.developer@gmail.com

  
