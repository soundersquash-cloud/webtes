# IRAN ROLE PLAY - Technical Specification

## Dependencies

| Package | Version | Purpose |
|--------|---------|---------|
| react | ^19.0 | UI framework |
| react-dom | ^19.0 | React DOM renderer |
| vite | ^6.0 | Build tool |
| @vitejs/plugin-react | ^4.4 | Vite React plugin |
| typescript | ^5.7 | Type safety |
| tailwindcss | ^4.0 | Utility CSS |
| @tailwindcss/vite | ^4.0 | Tailwind Vite integration |
| gsap | ^3.12 | Core animation engine (ScrollTrigger, ScrambleTextPlugin) |
| lenis | ^1.2 | Smooth scroll with inertia |
| three | ^0.170 | 3D/WebGL engine |
| @types/three | ^0.170 | Three.js types |
| @react-three/fiber | ^9.0 | React renderer for Three.js |
| @react-three/drei | ^10.0 | R3F utilities (useTexture, shaderMaterial helpers) |
| lodash | ^4.17 | Utility functions |
| @types/lodash | ^4.17 | Lodash types |

**Fonts**: Google Fonts CDN - Oswald (700), Inter (400, 600)

---

## Component Inventory

### Layout

| Component | Source | Reuse | Notes |
|-----------|--------|-------|-------|
| Navigation | Custom | Global | Fixed top, backdrop blur, active link indicator |
| Footer | Custom | Global | Contains AtmosphericNoise canvas as background |

### Sections

| Component | Source | Notes |
|-----------|--------|-------|
| HeroSection | Custom | Full-viewport, video background, ScrambleText titles |
| FeaturesSection | Custom | 4-column grid, GSAP entrance animations |
| ImmersiveNarrative | Custom | Pinned 400vh scroll, UnscrollImageReveal R3F canvas |
| DetailsSection | Custom | Alternating 2-column editorial layout |
| RankingSection | Custom | 3D Text Helix + rank table overlay |

### Reusable Components

| Component | Source | Used By | Notes |
|-----------|--------|---------|-------|
| ScrambleText | Custom (GSAP) | HeroSection | Cycles random chars before resolving to target string |
| AtmosphericNoise | Custom (R3F Shader) | Footer | Full-screen simplex noise shader background |
| UnscrollImageReveal | Custom (R3F Shader) | ImmersiveNarrative | Vertex-displaced image curl on scroll |
| TextHelix | Custom (DOM + GSAP) | RankingSection | 3 CSS 3D rings of text with independent rotation |

### Hooks

| Hook | Purpose |
|------|---------|
| useLenis | Initializes Lenis, bridges to GSAP ScrollTrigger, exposes velocity |
| useScrollTrigger | Wrapper for GSAP ScrollTrigger setup/cleanup |

---

## Animation Implementation

| Animation | Library | Approach | Complexity |
|-----------|---------|----------|------------|
| Smooth scrolling | Lenis | Global instance synced to GSAP ticker | Low |
| Hero video parallax | GSAP ScrollTrigger | Scroll-scrubbed translateY on video container | Low |
| Scramble text reveal | GSAP ScrambleTextPlugin | fromTo tween on text content with random char cycling | Medium |
| Feature card entrance | GSAP ScrollTrigger | Staggered batch: y: 40→0, opacity: 0→1, triggered by viewport entry | Low |
| Immersive image unscroll | R3F + custom GLSL vertex shader | Scroll-pinned canvas, vertex displacement driven by scroll progress via uniforms | **High** 🔒 |
| 3D text helix | DOM + GSAP | CSS 3D transforms (preserve-3d, transform-origin), continuous rotationY tweens | **High** 🔒 |
| Atmospheric noise | R3F + custom GLSL fragment shader | Procedural simplex noise with time-based undulation and scroll-linked intensity | **High** 🔒 |
| Button hover states | CSS | transition on box-shadow and transform scale | Low |
| Nav underline slide | CSS | Pseudo-element width transition from left | Low |
| Page entrance | GSAP | Batch fade-up on mount | Low |

---

## State & Logic

### Lenis ↔ GSAP ↔ R3F Bridge

Lenis must drive three systems simultaneously:
1. **Native scroll** - standard page scrolling
2. **GSAP ScrollTrigger** - all pinned sections and entrance animations
3. **R3F uniforms** - scroll velocity feeds `uScrollSpeed` in Unscroll shader; scroll progress feeds `u_scrollOffset` in Atmospheric Noise shader

Architecture: Single Lenis instance created at app root. `lenis.on('scroll', ScrollTrigger.update)` syncs to GSAP. A React context exposes `lenis` and `velocity` to all consumers. R3F components read velocity from this context via `useFrame`.

### Scroll-Pinned Immersive Section (400vh)

- Outer wrapper: `height: 400vh`, normal document flow
- Inner sticky container: `position: sticky; top: 0; height: 100vh`
- R3F Canvas: fills the sticky container absolutely
- GSAP ScrollTrigger: `trigger: wrapper, start: "top top", end: "bottom bottom"`
- Scroll progress (0→1) mapped to shader uniform `uScrollSpeed`:
  - 0→0.5: negative values (image unrolls from bottom curl)
  - 0.5→1.0: positive values (image rolls up to top curl)
  - Midpoint (0.5): image fully flat, text overlay visible

---

## Other Key Decisions

### Shader Architecture

Both shaders (AtmosphericNoise, UnscrollImageReveal) are implemented as R3F `<shaderMaterial>` components with custom GLSL strings. Three.js `ShaderMaterial` handles uniform binding. Drei's `useTexture` loads the Los Santos image for the Unscroll shader.

### Text Helix: DOM vs R3F

The 3D Text Helix uses CSS 3D transforms on DOM elements rather than R3F. This allows text to be selectable/accessible and avoids text rendering issues in WebGL. GSAP animates the `rotationY` transform directly on DOM nodes.

### Performance Budget

- R3F `<Canvas>` elements use `dpr={[1, 1.5]}` cap for mobile
- Atmospheric Noise canvas: `1` pixel ratio on all devices (shader is fill-rate heavy)
- Lenis `wheelMultiplier: 0.7` to reduce scroll velocity
- Feature card animations use `will-change: transform` only during active scroll

### Asset Loading

- Hero video: `<video>` element with `autoPlay muted loop playsInline`
- Feature images: Standard `<img>` with lazy loading
- Immersive reveal image: Preloaded via `useTexture` (drei) before section becomes visible
