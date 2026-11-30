# Black Design Studio

An award-winning agency portfolio and interactive web experience crafted with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, and custom SVG animations.

---

## 🌟 Key Features

- **Modern Hero Experience**: Dynamic split typography, responsive high-resolution studio showcase imagery, and brand identity.
- **Collaborator Showcase**: Interactive logo carousel displaying strategic enterprise partnerships.
- **Service Cards & Interactive Stack**: Curated services showcase with clean card layouts and deep-link navigation.
- **Circular Reveal Project Gallery**: Smooth animated reveal container showcasing client deliverables and featured work.
- **Interactive Video & Values Section**: Scroll-triggered video integration demonstrating design craft and agency ethos.
- **Dynamic Interactive Journal**: Expandable editorial article cards powered by local high-res photography (`public/journal/`) with hover micro-interactions.
- **Contact Showcase**: Integrated call-to-action banner with coordinated agency imagery.
- **Client Testimonials & Accordion FAQ**: Carousel testimonials with animated controls and accessible questions section.
- **Atmospheric Custom 404 / Coming Soon Experience**:
  - Realistic volumetric hanging light with physics-based pendulum swinging animation (`±26°` sine-wave easing).
  - Synchronized downward conical light beam diffusion with soft Gaussian blurring.
  - Interactive live countdown timer, waitlist input form, and social proof avatars.
  - Seamless dark chrome integration with automated background theme switching.
- **Smart Navigation & Routing**: Sticky blurred glass navbar, mobile drawer, smooth section scrolling, and global catch-all 404 routing.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router & Turbopack) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) |
| **UI Library** | [React 19](https://react.dev/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) & [tw-animate-css](https://github.com/) |
| **Icons & Primitives** | [Lucide React](https://lucide.dev/), [@base-ui/react](https://base-ui.com/) |
| **Package Manager** | [Bun](https://bun.sh/) / [npm](https://www.npmjs.com/) |

---

## 📂 Project Structure

```text
black_studio/
├── public/                     # Static assets, portfolio imagery, and project graphics
│   ├── appImage/               # Service & application preview assets
│   ├── become/                 # Featured work gallery assets
│   ├── hero_image/             # High-resolution hero & contact showcase imagery
│   ├── journal/                # Editorial article media assets
│   ├── studio-scroll-video.mp4 # Video asset for values reveal section
│   ├── favicon.ico
│   └── favicon.svg
├── src/
│   ├── app/
│   │   ├── globals.css         # Global design tokens, pendulum keyframes, and utilities
│   │   ├── layout.tsx          # Root layout with Geist font configuration
│   │   ├── page.tsx            # Landing page assembling all studio sections
│   │   └── not-found.tsx       # Custom animated 404 / Coming Soon experience
│   └── components/
│       ├── landing/            # Core landing page sections
│       │   ├── CircularRevealSection.tsx
│       │   ├── ContactSection.tsx
│       │   ├── FaqSection.tsx
│       │   ├── HeroArtwork.tsx
│       │   ├── HeroSection.tsx
│       │   ├── JournalSection.tsx
│       │   ├── PartnersSection.tsx
│       │   ├── ProjectGallerySection.tsx
│       │   ├── ScrollTriggeredVideo.tsx
│       │   ├── ServicesSection.tsx
│       │   ├── TestimonialSection.tsx
│       │   └── ValuesSection.tsx
│       ├── not-found/          # 404 page components
│       │   └── HangingLamp.tsx # Volumetric SVG lamp fixture & light diffusion beam
│       └── shared/             # Layout navigation and footer chrome
│           ├── AppChrome.tsx   # Context-aware layout wrapper with route theme detection
│           ├── Footer.tsx      # Comprehensive site footer with deep links
│           └── navbar/
│               ├── MobileMenu.tsx
│               └── Navbar.tsx  # Sticky glassmorphism header
├── package.json
├── tsconfig.json
└── next.config.ts
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v20+ recommended) and [npm](https://www.npmjs.com/) or [Bun](https://bun.sh/) installed.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/black_studio.git
   cd black_studio
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   bun install
   ```

3. Run the development server:
   ```bash
   npm run dev
   # or
   bun dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 🏗️ Available Scripts

- `npm run dev`: Starts the Next.js development server with Turbopack.
- `npm run build`: Compiles and produces an optimized production build.
- `npm run start`: Runs the compiled production server.
- `npm run lint`: Runs ESLint across all files.

---

## 🎨 Design & Animation Architecture

### Volumetric Hanging Lamp Animation
The custom 404 experience utilizes a unified SVG and CSS architecture:
- **Pendulum Easing**: Driven by `@keyframes lamp-pendulum` with custom cubic-bezier timing (`cubic-bezier(0.37, 0, 0.63, 1)`) to simulate authentic gravitational deceleration at the oscillation endpoints (`±26°`).
- **Synchronous Transformation**: The light beam SVG is embedded within the pendulum assembly DOM tree, guaranteeing zero latency, tearing, or detachment during swinging.
- **Volumetric Light Diffusion**: Uses layered SVG linear gradients, clipping boundaries, and `feGaussianBlur` filtering (`stdDeviation="16"`) to cast a soft downward cone with zero backward bleed.

---

## 📄 License

This project is created for portfolio presentation and demonstration purposes. All rights reserved by **Black Design Studio**.
