# Brajesh Kumar — Portfolio

A modern, high-performance developer portfolio showcasing full-stack Java and React projects, skills, and engineering experience.

Built during the placement training program at [TAP Academy](https://thetapacademy.com/) (full-stack development, AI and augmented reality training).

## Live Site
- **URL:** [https://my-portfolio-seven-teal-k006lqfw94.vercel.app/](https://my-portfolio-seven-teal-k006lqfw94.vercel.app/)

## Tech Stack
- **Framework & Runtime:** React 19, Vite
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion, AOS (Animate on Scroll)
- **Effects:** WebGL Fluid Simulation (SplashCursor)
- **Email Service:** EmailJS (`@emailjs/browser`)
- **Code Quality:** Oxlint

## Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Brajesh2244/portfolio.git
   cd portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Lint codebase:**
   ```bash
   npm run lint
   ```

## Environment Variables
Create a `.env.local` file in the root directory to enable contact form email delivery through EmailJS:

```env
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```
*(If left empty or unconfigured, the contact form automatically falls back to drafting an email via your default mail client).*
