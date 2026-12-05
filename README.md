# Shravan Kolekar — 3D Developer Portfolio

A modern, interactive 3D single-page developer portfolio for **Shravan Kolekar** (Python Developer | Frappe & ERPNext Developer), built with React, Vite, Tailwind CSS, Framer Motion, Three.js / React Three Fiber, and EmailJS.

## Tech Stack

- **React 18 + Vite**
- **Tailwind CSS**
- **Three.js / React Three Fiber / Drei**
- **Framer Motion**
- **Lucide React & React Icons**
- **EmailJS**

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure EmailJS environment variables (optional for contact form delivery):
   ```bash
   cp .env.example .env
   ```
   Fill in `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` in `.env`.

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Configuration

- Portfolio content, social links (`github` and `linkedin`), and resume path (`/Shravan_Kolekar_Resume.pdf`) are centralized in `src/data/portfolioData.js`.
- Resume PDF is served from `public/Shravan_Kolekar_Resume.pdf`.
