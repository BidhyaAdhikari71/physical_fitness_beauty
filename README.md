# Physical Fitness & Beauty — Website

A professional gym website built with React, Vite, Tailwind CSS, and Framer Motion.

## Project Structure

```
gym-project/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── Navbar.jsx
    │   └── Footer.jsx
    └── pages/
        ├── Home.jsx
        ├── About.jsx
        ├── Programs.jsx
        ├── Trainers.jsx
        ├── Gallery.jsx
        └── Contact.jsx
```

## Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build
```

## Adding Your Own Images

### Trainer Photos
In `src/pages/Trainers.jsx`, replace the Unsplash URLs:
```js
// Uncomment these lines at the top:
import PratikImage from "../assets/images/pratik_coach.jpg";
import SurajImage from "../assets/images/suraj_coach.jpg";

// Then update the img fields in the TRAINERS array:
img: SurajImage,
img: PratikImage,
```

### Gallery Images
In `src/pages/Gallery.jsx`, replace Unsplash URLs with your local images:
```js
import img1 from "../assets/images/img1.jpg";
import img2 from "../assets/images/img2.jpg";
// ... etc

const IMAGES = [
  { src: img1, label: "Training Floor" },
  { src: img2, label: "Personal Training" },
  // ...
];
```

Place your images in: `src/assets/images/`

## Tech Stack
- React 18
- React Router v6
- Framer Motion (animations)
- Tailwind CSS (styling)
- Vite (build tool)
- Lucide React (icons)
