# 🥤 3D Beverage Showcase

An immersive, educational single-page website showcasing 8 beverage categories with stunning 3D animations powered by React Three Fiber.

## 🎨 Features

### 8 Beverage Categories with Unique 3D Animations

1. **💧 Infused Waters** - Falling droplets with pulsing opacity
2. **🍊 Fresh Juices** - Floating pulp particles with orbital rotation
3. **🥤 Carbonated Drinks** - Rising bubbles with sine-wave opacity
4. **🍵 Tea** - Gentle steam wisps drifting upward
5. **☕ Coffee** - Rich steam particles with horizontal drift
6. **⚡ Energy Drinks** - Electric line segments with rapid fade
7. **🏺 Traditional Drinks** - Soft floating orbs with slow movement
8. **🥤 Smoothies & Shakes** - Spiral swirl particles with wave motion

### Interactive Sections

- **Hero** - Split-text animation with rotating badge
- **Statistics Bar** - Animated counters (2000+ beverages, 50+ countries)
- **Beverage Cards** - Filterable grid with glassmorphism hover effects
- **Flavor Wheel** - Interactive SVG wheel with 6 flavor profiles
- **Ingredients Lab** - 24 flip cards with nutritional data
- **Making Process** - Horizontal scroll timeline (6 steps)
- **Global Origins Map** - SVG world map with pulsing location dots
- **Nutrition Lab** - Side-by-side beverage comparison tool
- **Seasonal Calendar** - Circular 12-month drink recommendations
- **Specialties** - 4 feature cards with grain texture
- **Facts Marquee** - Dual-row infinite scroll

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **React Three Fiber** - 3D rendering
- **@react-three/drei** - 3D helpers (Stars, Environment)
- **@react-three/postprocessing** - Bloom & chromatic aberration
- **Three.js** - WebGL library
- **GSAP** - Scroll-triggered animations
- **Framer Motion** - UI animations
- **Tailwind CSS** - Styling

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📐 3D Animation System

Each beverage has a unique scroll-triggered 3D transformation:

| Beverage | Position | Rotation | Scale | Particle Effect |
|----------|----------|----------|-------|-----------------|
| Water | (0, 0.2, 0) | 0.5 rad | 1.05 | Falling droplets |
| Juice | (-2.5, 0.3, 0) | -0.8 rad | 1.1 | Floating pulp |
| Soda | (2.5, -0.2, 0) | 1.2 rad | 1.15 | Rising bubbles |
| Tea | (-1.5, 0.4, 0) | -1.0 rad | 1.0 | Gentle steam |
| Coffee | (1.8, 0.5, 0) | 0.8 rad | 0.95 | Rich steam |
| Energy | (-2.2, 0, 0) | -1.5 rad | 1.2 | Electric lines |
| Traditional | (2.0, -0.3, 0) | 1.5 rad | 1.0 | Soft orbs |
| Smoothie | (0, 0.2, 0) | π rad | 1.08 | Spiral swirl |

## 🎯 Design System

### Colors
- Juice: `#FF9500` (amber orange)
- Soda: `#00CFFF` (electric cyan)
- Coffee: `#C8854A` (warm espresso)
- Energy: `#39FF14` (neon lime)
- Traditional: `#E8C99E` (earthy cream)
- Smoothie: `#A855F7` (electric violet)
- Water: `#60C8FF` (glacier blue)
- Tea: `#E8C99E` (golden honey)

### Typography
- **Display**: Bebas Neue (headlines)
- **Body**: DM Sans (content)
- **Accent**: Playfair Display Italic (quotes)
- **Mono**: JetBrains Mono (data labels)

## ♿ Accessibility

- `prefers-reduced-motion` support
- Keyboard navigation (Tab, Escape)
- ARIA labels on interactive elements
- Focus management in modals
- Skip to content link
- AA color contrast (4.5:1 minimum)

## 📱 Responsive Design

- **Mobile** (<480px): Simplified 3D, 1 column grid
- **Tablet** (480-768px): Low-poly 3D, 2 column grid
- **Desktop** (768-1024px): Full 3D with reduced particles, 3 columns
- **Large** (>1024px): Full experience, 4-5 columns

## 🎭 Performance Optimizations

- Code splitting with React.lazy
- Suspense boundaries for 3D scenes
- LOD (Level of Detail) based on scroll velocity
- `frameloop="demand"` for R3F
- Font preloading with `font-display: swap`
- GSAP context cleanup
- Intersection Observer for animations

## 📦 Project Structure

```
src/
├── components/
│   ├── 3D/              # Three.js components
│   ├── layout/          # Navbar, Footer
│   ├── sections/        # Page sections
│   ├── ui/              # Reusable UI components
│   └── modals/          # Modal overlays
├── data/                # Beverage, ingredient, nutrition data
├── hooks/               # Custom React hooks
├── utils/               # Helper functions
└── App.jsx              # Main app component
```

## 🌟 Key Features

- **Zero E-commerce** - Purely educational content
- **Scroll-Driven 3D** - Bottle transforms based on scroll position
- **Dynamic Lighting** - Point lights change color per beverage
- **Particle Systems** - 8 unique particle effects
- **Glassmorphism UI** - Frosted glass aesthetic
- **Post-Processing** - Bloom and chromatic aberration
- **Smooth Transitions** - GSAP-powered animations
- **Modal Deep-Dives** - Full beverage details with history

## 📄 License

Educational project - all content for demonstration purposes only.

## 🙏 Credits

Built with React, Three.js, and modern web technologies.
