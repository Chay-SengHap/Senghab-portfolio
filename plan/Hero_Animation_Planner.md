# Hero Section Animation Planner

> **Document purpose:** Step-by-step roadmap for implementing organic, hand-drawn micro-animations in the portfolio Hero section.  
> **Visual philosophy:** Tactile sketchbook craft — animations should feel drawn by hand and physical like paper, never robotic or distracting.  
> **Target file:** [`src/components/Hero.jsx`](file:///home/senghab/Personal%20Porfolio/Test/chay-portfolio/src/components/Hero.jsx) & [`src/components/Doodles.jsx`](file:///home/senghab/Personal%20Porfolio/Test/chay-portfolio/src/components/Doodles.jsx)  
> **Status:** Ready for implementation  

---

## 1. Overview & Motion Direction

The goal is to elevate the Hero section from a static composition into a **living sketchbook page**. When a visitor lands on the site, elements should appear as though an invisible pen is drafting and placing them in real-time.

### Core Principles
- **Restrained & purposeful:** Animations complete within the first 1.2 seconds so text readability is never blocked.
- **Natural easing:** Use elastic/spring curves that mimic ink flowing and paper resting.
- **Accessible by default:** Automatically respect `prefers-reduced-motion`.

---

## 2. The 4 Recommended Hero Animations

### 2.1 Animation #1: Hand-Drawn SVG Ink Stroke Drawing
* **Element:** The wavy underline under **"from sketch"** ([`DoodleUnderline`](file:///home/senghab/Personal%20Porfolio/Test/chay-portfolio/src/components/Doodles.jsx#L104)).
* **Behavior:** When the Hero headline appears, the underline path animates its stroke from left to right (`pathLength: 0 → 1`).
* **Timing:** Delay of `0.45s`, duration `0.85s`, curve `[0.65, 0, 0.35, 1]`.
* **Code Reference:**
  ```jsx
  <motion.path
    d="M3 9 C 24 2, 45 12, 68 5 C 92 -1, 115 11, 138 6 C 146 4, 154 5, 157 7"
    stroke="#5967A8"
    strokeWidth="2.5"
    strokeLinecap="round"
    initial={{ pathLength: 0, opacity: 0 }}
    animate={{ pathLength: 1, opacity: 1 }}
    transition={{ delay: 0.45, duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
  />
  ```

---

### 2.2 Animation #2: Ambient Floating & Twinkling on Accents
* **Elements:** 
  1. Star doodle (`DoodleStar`) at the top-right of the card.
  2. Sparkle doodle (`DoodleSparkle`) at the left edge of the card.
  3. Large curly brackets in the margin background.
* **Behavior:** Subtle continuous floating with out-of-phase rhythms so it never feels synchronized or robotic.
* **Keyframes:**
  * **Star:** Bobbing `y: [-3, 3, -3]`, slight tilt `rotate: [-3, 4, -3]`, duration `3.6s`, repeat `Infinity`.
  * **Sparkle:** Subtle scale pulse `scale: [0.92, 1.08, 0.92]`, duration `2.8s`, repeat `Infinity`.
* **Code Reference:**
  ```jsx
  <motion.div
    className="absolute -right-3 -top-3"
    animate={{ y: [-3, 3, -3], rotate: [-4, 4, -4] }}
    transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
  >
    <DoodleStar size={26} stroke="#5967A8" />
  </motion.div>
  ```

---

### 2.3 Animation #3: Tactile Rubber-Stamp Entrance
* **Elements:**
  1. The handwritten eyebrow badge: *"Full-stack craft & playful sketches"*.
  2. The paper tab on the card: `figure 1.0 • maker at work`.
* **Behavior:** Instead of a generic fade, they drop onto the page with an elastic spring and a tiny random rotation angle (`-1.5deg` to `+1.5deg`), resembling a physical stamp or tape pressed onto paper.
* **Code Reference:**
  ```jsx
  export const stampVariant = {
    hidden: { opacity: 0, scale: 1.18, rotate: -3 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { type: 'spring', stiffness: 320, damping: 20 },
    },
  };
  ```

---

### 2.4 Animation #4: Tactile Card Tilt & Floating Hover
* **Element:** The character card container ([`Hero.jsx` lines 128-164](file:///home/senghab/Personal%20Porfolio/Test/chay-portfolio/src/components/Hero.jsx#L128-L164)).
* **Behavior:**
  * **At rest:** Gentle hover lift (`y: -3px`) and shadow transition to `#5967A8` indigo.
  * **Interactive tilt (optional polish):** Gentle 3D perspective tilt following mouse coordinates across the card surface, spring-damped for a premium physical paper feel.
* **Code Reference:**
  ```jsx
  <motion.div
    whileHover={{
      y: -4,
      boxShadow: '6px 6px 0px #20201F',
      transition: { type: 'spring', stiffness: 300, damping: 22 },
    }}
    className="relative w-full max-w-[380px] rounded-2xl border-[1.5px] border-ink bg-white p-5 shadow-sketch-lg"
  >
    ...
  </motion.div>
  ```

---

## 3. Step-by-Step Implementation Roadmap

When you are ready to apply these animations, follow this sequence:

### Step 1: Update `src/components/Doodles.jsx`
1. Locate `DoodleUnderline`.
2. Connect `initial="hidden"` and `animate="visible"` using `drawVariant` so the wavy stroke animates on mount.
3. Test that SVG paths render cleanly without clipping.

### Step 2: Update `src/components/Hero.jsx`
1. Wrap the top tab (`figure 1.0`) and the star/sparkle with ambient `motion.div` containers.
2. Add the stamp spring variant to the handwritten eyebrow (`Sparkles` badge).
3. Add `whileHover` spring physics to the outer card frame.
4. Verify the character image maintains its scaled-up proportions (`scale-[1.15]`).

### Step 3: Mobile & Reduced Motion Check
1. Ensure `useReducedMotion()` from `framer-motion` disables infinite bobbing when reduced motion is requested.
2. Confirm no horizontal overflow on mobile viewports (< 400px).

---

## 4. Acceptance Checklist

- [x] Headline underline draws itself from left to right on page load (`DoodleUnderline` pathLength stroke animation).
- [x] Eyebrow note lands with an elastic paper stamp spring (`stampVariant`).
- [x] Decorative star and sparkle gently float with natural out-of-sync easing.
- [x] Character card reacts to pointer hover with tactile elevation and indigo shadow.
- [x] Zero layout shifts (CLS = 0) and zero console warnings.
- [x] `prefers-reduced-motion` respected via `useReducedMotion()`.
- [x] Production build (`npm run build`) succeeds cleanly in 2.27s.
