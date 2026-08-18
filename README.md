# 🚀 Modern Full-Stack / Frontend Developer Portfolio

A high-performance, visually stunning personal developer portfolio website built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **GSAP ScrollTrigger**, **HTML5 2D Canvas**, and **Three.js**.

🌐 **Live Demo:** [yousef-fhb.ir](https://yousef-fhb.ir)

---

## 🖼️ Preview

![Portfolio Preview](./previewImg/githubimage.png)

---

## ✨ Features

- 🎬 **Cinematic GSAP Scroll Image Sequence:** An ultra-smooth, 306-frame canvas animation scrubbed by scroll progress across 6 editorial storytelling chapters (Intro, About, Expertise, Selected Work, Approach, Contact).
- 🎨 **Modern & Premium UI:** Crafted with dark mode aesthetics, dynamic glassmorphism, refined typography (Vazirmatn & Rezvan), and vibrant gradient accents.
- ⚡ **High Performance & Static Export Ready:** Optimized for ultra-fast page loads and configured for seamless static export deployment on cPanel, Apache, Nginx, or static hosting platforms.
- 🌐 **Interactive 3D Elements:** Custom 3D interactive components built with Three.js (`@react-three/fiber`, `three-globe`).
- 🎬 **Smooth Animations & Micro-interactions:** Fluid scroll triggers using GSAP, page transitions with Framer Motion, and canvas reveal effects.
- 📱 **Fully Responsive Layout:** Designed from mobile-first to ultra-wide displays with consistent edge-to-edge padding alignment.
- 🇮🇷 **RTL & Persian Support:** Native Right-to-Left (Persian / Farsi) layout with typography optimization (Vazirmatn & Rezvan).

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Library:** [React 19](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Scroll & Image Sequence:** [GSAP ScrollTrigger](https://gsap.com/) + HTML5 Canvas 2D
- **3D & Canvas:** [Three.js](https://threejs.org/), `@react-three/fiber`, `three-globe`
- **Animations:** [GSAP](https://gsap.com/), [Framer Motion](https://framer.com/motion)
- **Icons:** [React Icons](https://react-icons.github.io/react-icons/)
- **SEO & Metadata:** Structured JSON-LD metadata, static `sitemap.xml` & `robots.txt`

---

## 🎬 How to Use & Customize the Image Sequence Scroll Hero

The hero section (`components/hero/ImageSequenceHero.tsx`) uses a **306-frame WebP image sequence** rendered onto a sticky HTML5 Canvas, synchronized with user scroll progress via **GSAP ScrollTrigger**.

If you want to use or customize this image sequence animation for your own portfolio, follow these step-by-step instructions:

### 1. 🎞️ Prepare Your Image Sequence

You can generate an image sequence from a 3D animation (Blender, Cinema4D, Maya), motion design (After Effects), or extract frames directly from a video using **FFmpeg**:

```bash
# Extract frames from a video at 30fps in optimized WebP format
ffmpeg -i your-video.mp4 -vf "fps=30,scale=1920:-1" -c:v libwebp -quality 80 public/frames/frame_%04d.webp
```

> **💡 Best Practices for Frames:**
> - **Format:** Use `.webp` for high compression efficiency and quick browser decoding.
> - **Resolution:** 1920×1080 (or 1280×720 for ultra-lightweight setups).
> - **Naming:** Use 4-digit zero-padded numbering: `frame_0001.webp`, `frame_0002.webp`, ..., `frame_0306.webp`.
> - **Compression:** Keep each frame under 40–60 KB for fast overall preloading.

### 2. 📂 Place Your Frames

Place all generated frame files inside the `public/frames/` directory:

```text
public/
└── frames/
    ├── frame_0001.webp
    ├── frame_0002.webp
    ├── ...
    └── frame_0306.webp
```

### 3. ⚙️ Configure the Component Settings

Open `components/hero/ImageSequenceHero.tsx` and adjust the configuration constants:

```typescript
// Total number of frames in your public/frames folder
const FRAME_COUNT = 306;

// Path prefix for the image sequence files
const FRAME_PATH = "/frames/frame_";
```

### 4. 📜 Adjust the Scroll Pacing & Container Height

The scroll speed and duration of the animation are controlled by the container's height:

```tsx
<div
  ref={containerRef}
  className="relative w-full bg-[#050817]"
  style={{ height: "750vh" }} // Adjust height: higher (e.g. 900vh) = slower scroll, lower (e.g. 500vh) = faster scroll
>
```

### 5. 🏷️ Customize Storytelling Chapters

The sequence is divided into chapters synchronized with the scroll percentage range (`[startPercent, endPercent]`):

```typescript
const chapters: ChapterMeta[] = [
  {
    id: "hero",
    num: "01",
    label: "معرفی",
    enLabel: "INTRO",
    accent: "#55E6E6",
    range: [0, 16], // Active between 0% and 16% of the scroll
  },
  {
    id: "about",
    num: "02",
    label: "درباره من",
    enLabel: "ABOUT",
    accent: "#A78BFA",
    range: [17, 36], // Active between 17% and 36%
  },
  {
    id: "experience",
    num: "03",
    label: "مهارت‌ها",
    enLabel: "EXPERTISE",
    accent: "#B7F34A",
    range: [37, 56],
  },
  {
    id: "projects",
    num: "04",
    label: "پروژه‌ها",
    enLabel: "SELECTED WORK",
    accent: "#FF8A4C",
    range: [57, 76],
  },
  {
    id: "process",
    num: "05",
    label: "رویکرد",
    enLabel: "APPROACH",
    accent: "#F472B6",
    range: [77, 90],
  },
  {
    id: "contact",
    num: "06",
    label: "ارتباط",
    enLabel: "CONTACT",
    accent: "#F5C451",
    range: [91, 100],
  },
];
```

Each chapter's text, typography, buttons, and animations can be edited directly inside the respective chapter blocks in `components/hero/ImageSequenceHero.tsx`.

---

## 🚀 Getting Started

### Prerequisites

Ensure you have **Node.js 18+** installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yousefFHB/Portfolio-react.git
   cd Portfolio-react
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to view the portfolio.

---

## 📦 Building & Static Export

To generate an optimized production static build suitable for cPanel, Apache, Nginx, or any static CDN host:

```bash
npm run build
```

This generates an `out/` directory containing all pre-rendered HTML, CSS, JavaScript, WebP frames, videos, and asset files along with `.htaccess` for client-side routing on Apache servers.

---

## 📬 Contact & Connect

- **Email:** [youseffhbcc@gmail.com](mailto:youseffhbcc@gmail.com)
- **Telegram:** [@Yousef_fhb](https://t.me/Yousef_fhb)
- **LinkedIn:** [Yousef Farahbakhsh](https://www.linkedin.com/in/yousef-farahbakhsh)
- **GitHub:** [@yousefFHB](https://github.com/yousefFHB)

---

Developed with ❤️ by **Yousef Farahbakhsh**
