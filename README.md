# SIPS: 3D Beverage Showcase

SIPS is an immersive, educational web experience that explores global beverage culture through scroll-driven 3D visuals, interactive data modules, and cinematic UI.

This project is designed to attract users with motion, storytelling, and a premium visual style while still being fast, accessible, and mobile-friendly.

## Live Experience Highlights

- Scroll-reactive 3D beverage scene
- Interactive sections for flavor, ingredients, process, nutrition, and seasonality
- Modern top navigation with section anchors
- Rich motion system using Framer Motion
- Educational-first content (no e-commerce)

## Website Structure

The page is organized as a single long-form experience:

1. Hero
2. Stats Bar
3. Beverage Marquee
4. Beverage Types
5. Flavor Wheel
6. Ingredients
7. Making Process
8. Nutrition Lab
9. Seasonal Calendar
10. Specialties
11. Facts Marquee
12. Footer

## Core Functionalities

### 1) 3D Beverage Visualization

- Live 3D scene rendered with React Three Fiber and Three.js
- Beverage appearance responds to scroll context
- Distinct visual identity for each beverage category

### 2) Beverage Discovery

- Category browsing via Beverage Types cards
- Modal-style deep dive for selected items
- Visual badges and curated descriptions

### 3) Flavor Intelligence

- Interactive flavor wheel to explore taste profiles
- Sub-flavor tags and matched beverage examples

### 4) Ingredient Exploration

- Ingredient filtering and search
- Detailed ingredient cards with modal details
- Keyboard and ARIA-friendly interactions

### 5) Making Process Timeline

The production pipeline shown on the site:

1. Source
2. Clean
3. Extract
4. Blend
5. Quality Test
6. Package and Seal

### 6) Nutrition Comparison

- Compare two beverages side by side
- Visual bars for key metrics
- Fast switching between categories

### 7) Seasonal Recommendation Wheel

- Circular 12-month calendar interface
- Month-based seasonal drink suggestions
- Interactive month selection panel

## Tech Stack

- React 18
- Vite
- Three.js
- React Three Fiber
- Framer Motion
- GSAP
- Tailwind CSS

## Accessibility and UX

- Skip-to-content support
- ARIA labels on interactive controls
- Keyboard-friendly components
- Motion-aware behavior for better usability
- Strong contrast and readable typography

## Performance Notes

- Lazy-loaded sections and components
- Suspense boundaries for smoother loading
- Optimized asset delivery through Vite
- Lightweight, modular component structure

## Project Architecture

```text
src/
	components/
		3D/         # 3D scene and visual systems
		layout/     # Navbar and footer
		modals/     # Overlay and detail dialogs
		sections/   # Main page sections
		ui/         # Reusable UI atoms/components
	data/         # Beverage, nutrition, and metadata sources
	hooks/        # Custom hooks for behavior and animation
	utils/        # Shared utility helpers
	App.jsx       # Main composition root
```

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Why This Project Stands Out

- Strong visual storytelling with real interaction depth
- Balanced blend of design, motion, and engineering
- Clear educational narrative across every section
- Portfolio-ready structure for modern frontend and 3D web work

## Repository

GitHub: https://github.com/Sadwik09/Beverage
