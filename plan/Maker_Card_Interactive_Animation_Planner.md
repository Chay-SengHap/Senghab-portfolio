# Maker Card: Hand-Drawn Entrance Reveal & Page Peel Planner

> **Document purpose:** Detailed technical plan for implementing the **Hand-Drawn Entrance Reveal** (Feature #3) and the **Sketchbook Page Peel / Corner Lift** (Feature #4) on the Hero Maker Card.  
> **Target file:** [`src/components/MakerCard.jsx`](file:///home/senghab/Personal%20Porfolio/Test/chay-portfolio/src/components/MakerCard.jsx)  
> **Status:** Implemented & Verified in build  

---

## 1. Feature Specifications

### 1.1 Feature #3: ✍️ The "Hand-Drawn" Entrance Reveal
*Occurs once when the page/card first loads, giving the viewer the feeling that an artist is sketching and assembling the card live on the paper canvas.*

1. **Outer Ink Border Sketching:**
   - Instead of an instantaneous static CSS border, an SVG vector border overlays the card perimeter.
   - Using Framer Motion `pathLength`, the ink stroke (`#20201F`, `1.5px`) draws itself clockwise around the rounded rectangle (`rx: 16px`) from `pathLength: 0` to `pathLength: 1` over `0.85s` (`ease: [0.16, 1, 0.3, 1]`).
   - Once drawn, the solid border persists seamlessly.

2. **Washi Tape Stamp Drop (`FIGURE 1.0 • MAKER AT WORK`):**
   - Starts suspended above (`y: -28`, `rotate: -8deg`, `opacity: 0`, `scale: 0.9`).
   - Drops down at `delay: 0.55s` and slaps into place (`y: 0`, `rotate: 0deg`, `opacity: 1`, `scale: 1`) using a tactile physical spring (`stiffness: 380, damping: 18`).

3. **Handwritten Inscription Reveal ("full-stack in progress"):**
   - The cursive script caption in the card footer starts clipped: `clipPath: inset(0 100% 0 0)`.
   - At `delay: 0.85s`, it wipes smoothly across from left to right to `clipPath: inset(0 0% 0 0)` over `0.7s`, mimicking ink flowing from a fountain pen.

4. **Character Drawing Fade & Scale:**
   - The developer doodle illustration fades in softly at `delay: 0.25s` with `opacity: [0, 1]` and gentle scale settling, avoiding any abrupt pop-in.

---

### 1.2 Feature #4: 📄 The Sketchbook Page Peel / Corner Lift
*(Removed per user request — reverted to clean card corner and crisp ink shadow).*

---

## 2. Step-by-Step Implementation Plan

- [x] **Step 1: Build the Hand-Drawn SVG Border Path in `MakerCard.jsx`**
  - Created an SVG overlay matching the card's dimensions with `rx="16"`.
  - Animated `pathLength` from `0` to `1` over `0.9s` on mount with ink black stroke.
- [x] **Step 2: Implement the Washi Tape Physical Stamp Drop**
  - Adjusted the `figure 1.0` badge entrance with physical spring bounce (`stiffness: 380, damping: 18`) at `delay: 0.55s`.
- [x] **Step 3: Implement the Handwriting Inscription Reveal**
  - Added smooth left-to-right `clipPath` reveal animation to the cursive footer caption at `delay: 0.85s`.
- [x] **Step 4: Sketchbook Page Peel / Corner Dog-Ear Component**
  - *(Removed per user request — clean card layout preserved).*
- [x] **Step 5: Verify Build and Responsiveness**
  - Ran `npm run build` — passed cleanly (0 errors).
  - Dev server tested and confirmed active.
