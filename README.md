# Interactive Superhero Calendar

A highly dynamic, fully responsive calendar application built as a frontend engineering challenge. This project combines complex interactive state management with high-performance CSS animations to create a thematic, engaging user experience.

**Live Demo:** [Insert Your Vercel Link Here]  
**Video Walkthrough:** [Insert Your Loom/YouTube Link Here]

---

## Key Features

- **Dynamic Date Selection:** Interactive calendar grid with tactile hover states and a seamless date-range selector that automatically calculates duration.
- **Context-Aware Notepad:** A dual-state notepad that allows users to write overarching monthly goals or drill down into specific daily tasks.
- **Thematic CSS Environments:** A custom-built background engine that renders pure CSS animations based on the active month (e.g., SVG lightning for Thor, glowing sword strikes for Wonder Woman, kinetic rain for Batman).
- **Multiverse Glassmorphism:** A custom shifting gradient and comic-book halftone dot pattern underneath a frosted glass card to ensure text readability against dynamic backgrounds.
- **Fully Responsive:** Adapts flawlessly from a widescreen "Editorial Split-Screen" desktop view down to a stacked, touch-friendly mobile interface.

---

## Design & Technical Choices

### Framework
Built with **Next.js** (App Router) and **React**. Next.js was chosen for its optimized rendering, easy deployment via Vercel, and built-in routing architecture.

### Styling & Layout
Styled utilizing **Tailwind CSS**.

- **The Editorial Split-Screen:** To accommodate modern 9:16 vertical images without awkward cropping, a split-screen flexbox layout is used on desktop viewports. The image acts as a striking left column, while the interactive elements live on the right.
- **Mobile Responsiveness:** On smaller screens, the flex direction gracefully collapses into a vertical stack, fixing the hero image height to act as a magazine cover while keeping the calendar touch targets large and accessible below.

### Animations
Instead of relying on heavy external libraries like Framer Motion or GSAP, the environmental effects are engineered using pure **CSS Keyframes** and **SVGs**. This demonstrates a deep understanding of browser rendering pipelines while keeping the JavaScript bundle size incredibly lightweight.

### State Management
Utilized **React Hooks** (`useState`) to manage complex dictionary objects for note storage, ensuring fast lookup times when switching between dates.

---

## 🚀 How to Run Locally

To get this project up and running on your local machine, follow these steps:

**1. Clone the repository:**
```bash
git clone https://github.com/Nightmare21-HR/Calendar-Frontend.git
cd superhero-calendar
```

**2. Install the dependencies:**
```bash
npm install
```

**3. Run the development server:**
```bash
npm run dev
```

**4. View the App:**  
Open [http://localhost:3000](http://localhost:3000) with your browser to see the calendar in action!

---

## 🛠️ Built With

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
