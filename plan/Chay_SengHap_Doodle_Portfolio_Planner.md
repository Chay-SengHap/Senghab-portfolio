# Chay SengHap — Doodle Developer Portfolio Planner

> **Project type:** Personal developer portfolio  
> **Owner:** Chay SengHap  
> **Specialty:** Full-stack development  
> **Visual direction:** Hand-drawn doodles + refined editorial design  
> **Accent color:** Muted indigo  
> **Availability:** Open to opportunities  
> **Core interaction:** Functional interactive terminal  
> **Status:** Planning

---

## 1. Project Vision

Create a distinctive, professional portfolio that feels like a developer's sketchbook brought to life. Combine hand-drawn illustrations, editorial typography, paper-inspired surfaces, and carefully choreographed animation.

The website should be:

- **Memorable:** Have a recognizable visual identity rather than looking like a generic developer template.
- **Professional:** Suitable for recruiters, clients, collaborators, and other developers.
- **Playful but refined:** Use doodles and character illustrations without looking childish or cluttered.
- **Interactive:** Make motion and interactions purposeful, responsive, and enjoyable.
- **Fast and accessible:** Preserve readability, usability, keyboard support, and performance.
- **Honest:** Use real project details and verified contact links. Never invent achievements, credentials, statistics, or URLs.

### Creative principle

**Artistic without sacrificing credibility; animated without being distracting; minimal without feeling empty.**

Use the supplied reference images as inspiration for the visual language, not as layouts or assets to copy.

---

## 2. Goals and Success Criteria

### Main goals

1. Introduce Chay SengHap as a full-stack developer.
2. Showcase real projects and explain their value.
3. Demonstrate frontend craft and interaction design through the portfolio itself.
4. Let visitors explore portfolio information through an interactive terminal.
5. Make it easy to contact me about opportunities.
6. Deliver a responsive, runnable React application.

### Success criteria

- [ ] The visual identity is consistent across every section.
- [ ] The hero is distinctive and communicates who I am quickly.
- [ ] Projects use real content and valid links where available.
- [ ] Navigation and all visible controls work.
- [ ] The terminal supports documented commands and useful error handling.
- [ ] Animations feel coordinated and purposeful.
- [ ] The site works on mobile, tablet, and desktop.
- [ ] Reduced-motion preferences are respected.
- [ ] No important information depends on hover.
- [ ] No horizontal overflow, broken links, or avoidable console errors.
- [ ] The production build completes successfully.

---

## 3. Target Audience

- Recruiters and hiring managers
- Potential clients
- Development teams and collaborators
- Other developers interested in my work

### What visitors should understand quickly

- Who I am
- That I work in full-stack development
- What I have built
- Which technologies I use, based on verified information
- How to contact me

---

## 4. Visual Direction

### 4.1 Style

Build a hybrid of:

- Minimal sketchbook
- Playful creative studio
- Refined editorial portfolio

Use generous whitespace, asymmetric but intentional layouts, expressive typography, and restrained doodle details.

### 4.2 Color palette

| Role | Color | Hex |
|---|---|---|
| Main background | Warm paper | `#F5F3EE` |
| Primary text and outlines | Ink black | `#20201F` |
| Signature accent | Muted indigo | `#5967A8` |
| Secondary surface | Soft gray | `#DAD9D4` |
| Clean surface | White | `#FFFFFF` |

Rules:

- Keep warm off-white as the primary background.
- Use black or ink-like outlines for most illustrations.
- Use indigo selectively for emphasis, links, interactive states, and small illustration details.
- Avoid excessive gradients, neon colors, rainbow palettes, and generic glassmorphism.
- Ensure readable contrast and clear focus states.
- The design should still work in grayscale.

### 4.3 Typography

Use three typographic roles:

1. **Expressive serif:** Large hero headlines and editorial section titles.
2. **Clean sans-serif:** Body text, navigation, buttons, and interface labels.
3. **Monospace:** Terminal content, technical metadata, and small annotations.

Typography rules:

- Use large, confident headlines.
- Keep body text comfortable to read.
- Establish a consistent hierarchy and spacing system.
- Use handwritten lettering sparingly for short annotations, not long paragraphs.
- Avoid using too many font families or styles.

### 4.4 Illustration language

Use a consistent family of hand-drawn visuals:

- Slightly irregular black outlines
- Simple, readable shapes
- Pencil-like details where appropriate
- Small stars, arrows, circles, scribbles, and sketchy underlines
- Developer-related objects such as laptops, code brackets, cursors, browser windows, and notes
- A recurring illustrated developer character, if feasible

Prefer custom SVG illustrations or original artwork. Avoid unrelated stock illustrations.

### 4.5 Layout

- Use editorial compositions rather than repetitive generic cards.
- Give important content room to breathe.
- Allow illustrations to overlap sections when it improves storytelling.
- Use small technical labels and annotations as supporting details.
- Keep the page readable and avoid decoration that competes with content.
- Do not make every section use the same layout.

---

## 5. Technology Stack

Use the established stack:

- React
- Vite
- JavaScript and JSX
- Tailwind CSS
- Framer Motion
- Lucide React
- SVG for scalable custom illustrations and drawing effects

### Engineering rules

- Inspect the existing repository before making changes.
- Preserve useful existing code and assets.
- Follow the installed dependencies and established project configuration.
- Use reusable components and clear separation of concerns.
- Centralize design tokens where practical.
- Avoid unnecessary dependencies.
- Do not introduce TypeScript or a different framework unless explicitly requested.
- Do not replace working architecture without a good reason.

---

## 6. Website Information Architecture

Build a responsive, single-page portfolio with the following sections.

### 6.1 Navigation

**Content**
- Name or compact personal wordmark: Chay SengHap
- About
- Projects
- Playground / Terminal
- Contact
- Availability indicator

**Behavior**
- Links navigate to the correct sections.
- Use smooth scrolling where appropriate.
- Mobile navigation must be accessible and easy to operate.
- Keep the navigation visually quiet.
- Provide visible keyboard focus.
- Avoid hiding essential navigation behind hover.

**Acceptance checklist**
- [ ] All links work.
- [ ] Mobile navigation opens and closes correctly.
- [ ] Keyboard users can navigate the menu.
- [ ] Section targets are not hidden behind a fixed header.

### 6.2 Hero — Signature Experience

**Content**
- Chay SengHap
- Full-stack developer headline
- Concise supporting statement about building useful digital experiences
- Primary CTA: Explore projects
- Secondary CTA: Contact me
- Open-to-opportunities status
- Hand-drawn developer illustration
- Large outlined or sketch-inspired typography
- Small floating doodles and technical annotations

**Composition**
- Treat the hero like an editorial illustration on warm paper.
- Integrate the illustration and typography into one composition.
- Use whitespace and asymmetry intentionally.
- Ensure the hero adapts gracefully to small screens.

**Animation sequence**
1. Reveal the paper-like canvas.
2. Draw selected SVG outlines.
3. Reveal the headline with a restrained stagger.
4. Introduce the character and supporting doodles.
5. Add subtle movement to a few decorative elements.

**Constraints**
- Do not make visitors wait through a long intro.
- Keep the main content accessible immediately.
- Avoid excessive continuous motion.
- Provide a reduced-motion version.

**Acceptance checklist**
- [ ] Name and specialty are clear immediately.
- [ ] Both CTAs work.
- [ ] Hero illustration is visually integrated.
- [ ] Animation does not delay access to content.
- [ ] Mobile composition remains readable and balanced.

### 6.3 About Me

**Content**
- Personal introduction
- Name and full-stack specialization
- Relevant background, education, or experience only when verified
- Small illustrations and handwritten annotations

**Behavior**
- Reveal selected content as the section enters the viewport.
- Keep paragraphs concise and authentic.

**Content integrity**
- Do not invent qualifications, employers, experience duration, achievements, or personal stories.

**Acceptance checklist**
- [ ] The section feels human, not corporate.
- [ ] Content is accurate.
- [ ] Typography and illustration style match the rest of the site.

### 6.4 Selected Projects

**Content per project, when available**
- Project name
- Concise description
- Problem or purpose
- Key features
- Technology stack
- Screenshots or illustrations
- Repository link
- Live demo link

**Presentation**
- Use a mix of featured projects and smaller supporting projects when the available content supports it.
- Vary the composition without breaking the design system.
- Treat projects as case studies, not just decorative cards.
- Use real project details found in the repository or supplied by me.

**Interactions**
- Subtle pointer-responsive movement on desktop
- Animated sketch borders
- Restrained image reveals or parallax
- Smooth hover and focus states
- Clear links to project details

**Constraints**
- Do not invent project names, descriptions, statistics, testimonials, or URLs.
- Essential content must remain available on touch devices and without hover.
- Avoid excessive motion that interferes with reading.

**Acceptance checklist**
- [ ] Project information is grounded in real content.
- [ ] Links are verified when possible.
- [ ] Cards or case studies are responsive.
- [ ] Interactions have touch and keyboard alternatives.

### 6.5 Skills and Technologies

**Content**
- Technologies supported by existing project information or supplied content
- Categories such as frontend, backend, databases, and tools when justified by the available information

**Presentation**
- Technical labels
- Small doodle annotations
- Simple, readable groupings
- Restrained interaction

**Constraints**
- Do not invent skill percentages or proficiency scores.
- Do not imply expertise in technologies without supporting information.

**Acceptance checklist**
- [ ] Skills are accurate.
- [ ] Categories are understandable.
- [ ] The section is readable without animation.

### 6.6 Interactive Terminal

Create a real terminal-inspired portfolio feature.

**Visual direction**
- Minimal terminal panel
- Monochrome or dark ink treatment within the paper-inspired page
- Monospace text
- Indigo accents used selectively
- Hand-drawn framing details that fit the overall identity

**Required commands**
- `help`
- `about`
- `projects`
- `skills`
- `contact`
- `clear`

**Required behavior**
- Enter submits the command.
- Commands return accurate portfolio information.
- Unknown commands return helpful feedback.
- `clear` resets visible terminal history.
- Include a clear input label and accessible focus indication.
- Support keyboard navigation.
- Prevent long output from overflowing the panel.
- Provide an example command so visitors know how to begin.
- Typing effects should not delay important content unnecessarily.

**Security**
- Never execute arbitrary JavaScript or shell commands.
- Treat user-entered commands as input to a fixed, safe command parser.

**Acceptance checklist**
- [ ] Every documented command works.
- [ ] Unknown commands are handled.
- [ ] Clear resets output.
- [ ] The terminal works on mobile and with a keyboard.
- [ ] Output remains accurate and does not overflow.

### 6.7 Contact and Availability

**Content**
- Friendly invitation to collaborate
- Open-to-opportunities status
- Verified email and social links when available

**Presentation**
- Bold closing headline
- Hand-drawn arrow or underline
- Restrained animated details
- Clear, accessible actions

**Constraints**
- Do not invent email addresses or social URLs.
- If a contact form is implemented, validate it and connect it to a real submission mechanism.
- Never display a nonfunctional form as though it sends messages.

**Acceptance checklist**
- [ ] Contact methods are accurate.
- [ ] Links work.
- [ ] Availability is clear.
- [ ] The closing section feels connected to the rest of the site.

### 6.8 Footer

Keep the footer minimal.

Include:
- Chay SengHap
- Relevant navigation or social links
- A small closing doodle if appropriate

Do not invent personal details or unnecessary claims.

---

## 7. Motion and Interaction Plan

Animation is a core part of the identity. The goal is to make the illustrations feel alive without making the website distracting.

### 7.1 Required effects

| Effect | Implementation direction |
|---|---|
| SVG stroke drawing | Illustrations appear to be drawn by hand |
| Hero text reveal | Short, coordinated stagger |
| Scroll reveals | Content enters naturally as sections become visible |
| Floating doodles | Subtle, varied movement |
| Animated underlines | Draw-on hover and focus treatment |
| Project interactions | Gentle movement and sketch effects |
| Small arrows and marks | Restrained movement that supports navigation |
| Section transitions | Smooth, consistent motion |
| Terminal typing | Functional command feedback and optional typing effect |
| Availability indicator | Understated animated detail |

### 7.2 Motion rules

- Use Framer Motion for coordinated transitions, viewport reveals, and interactive components.
- Use SVG for hand-drawn stroke effects.
- Use CSS for lightweight ambient motion.
- Use natural easing and short-to-moderate durations.
- Vary movement according to the purpose of each element.
- Avoid making every element bounce, rotate, or fade.
- Do not use animation instead of good layout or content.
- Avoid scroll hijacking, excessive parallax, artificial loading screens, and distracting continuous movement.
- Avoid unnecessary cursor-tracking effects.

### 7.3 Accessibility

- Respect `prefers-reduced-motion`.
- Disable or simplify nonessential animation when reduced motion is enabled.
- Keep focus indicators visible.
- Ensure adequate color contrast.
- Never require hovering to access important content.
- Make all controls keyboard-accessible.
- Ensure motion does not make text difficult to read.

### 7.4 Performance

- Keep animations lightweight.
- Avoid unnecessary layout recalculations.
- Avoid expensive scroll handlers.
- Use transform- and opacity-based animation where suitable.
- Optimize illustrations and media.
- Test on ordinary mobile devices.

---

## 8. Responsive Design Plan

### Mobile

- Design mobile-first.
- Keep headlines readable without horizontal overflow.
- Simplify illustrations without losing their character.
- Reduce continuously moving decorations.
- Make buttons and navigation touch-friendly.
- Ensure terminal input and project details remain usable.
- Never depend on hover.
- Keep content hierarchy clear on narrow screens.

### Tablet

- Adapt editorial layouts to the available width.
- Preserve whitespace without making content too small.
- Adjust illustration placement and project composition.

### Desktop

- Use whitespace and asymmetric layouts more expressively.
- Allow carefully designed illustration overlaps.
- Add subtle pointer interactions.
- Maintain alignment and a clear reading path.

### Responsive verification

- [ ] Narrow mobile viewport
- [ ] Typical mobile viewport
- [ ] Tablet viewport
- [ ] Desktop viewport
- [ ] Long text and unusual content lengths
- [ ] Touch interactions
- [ ] Keyboard navigation
- [ ] No horizontal overflow

---

## 9. Content and Asset Preparation

Before implementation, inspect the repository and identify the content that already exists.

### Gather or verify

- [ ] Display name: Chay SengHap
- [ ] Specialty: Full-stack development
- [ ] Real project names and descriptions
- [ ] Project technologies
- [ ] Project screenshots
- [ ] Repository links
- [ ] Live demo links
- [ ] Verified email and social links
- [ ] Education or experience details, if they should be displayed
- [ ] Existing logos, illustrations, or other useful assets

### Illustration plan

Create or source a consistent set of original visuals:

- [ ] Hero developer character
- [ ] Small coding-related doodles
- [ ] Section-specific annotations
- [ ] Project illustrations where useful
- [ ] Contact section doodle
- [ ] Small footer illustration

Prefer SVG where it enables responsive scaling or stroke-drawing animation.

Do not make the project dependent on unlicensed assets or inaccessible external image URLs.

---

## 10. Implementation Phases

### Phase 1 — Repository inspection and foundation

- [ ] Inspect the existing codebase and project configuration.
- [ ] Identify available content, assets, and dependencies.
- [ ] Preserve useful existing work.
- [ ] Establish colors, typography, spacing, and motion tokens.
- [ ] Establish reusable layout and navigation components.

**Exit criteria:** A stable project foundation and a consistent design system.

### Phase 2 — Static visual composition

- [ ] Build the navigation and page structure.
- [ ] Design the hero and signature illustration.
- [ ] Build About, Projects, Skills, Terminal, Contact, and Footer sections.
- [ ] Establish responsive layouts.
- [ ] Verify visual consistency before adding complex animation.

**Exit criteria:** The portfolio looks polished and understandable with motion disabled.

### Phase 3 — Animation and interactions

- [ ] Add SVG stroke drawing.
- [ ] Add hero reveals.
- [ ] Add viewport-triggered section reveals.
- [ ] Add subtle doodle motion.
- [ ] Add project interactions.
- [ ] Implement the functional terminal.
- [ ] Add reduced-motion behavior.
- [ ] Verify keyboard and touch interaction.

**Exit criteria:** All animations and interactive elements work coherently.

### Phase 4 — Responsive and accessibility refinement

- [ ] Test mobile, tablet, and desktop.
- [ ] Verify readable text and appropriate contrast.
- [ ] Verify focus states and keyboard navigation.
- [ ] Verify reduced-motion behavior.
- [ ] Check terminal overflow and mobile input.
- [ ] Check navigation and interactive controls.

**Exit criteria:** The site remains usable across screen sizes and interaction modes.

### Phase 5 — Testing and delivery

- [ ] Run the available lint command.
- [ ] Run the production build.
- [ ] Run available tests.
- [ ] Fix discovered errors.
- [ ] Verify key links and commands.
- [ ] Check the browser console when browser tools are available.
- [ ] Inspect the rendered result at mobile and desktop sizes when browser automation is available.
- [ ] Document anything that remains unverified.

**Exit criteria:** A runnable implementation with clear verification results.

---

## 11. Definition of Done

The project is ready when:

- [ ] The website has a distinctive doodle/editorial identity.
- [ ] Warm paper, ink black, and muted indigo form a consistent palette.
- [ ] The hero clearly introduces Chay SengHap and full-stack development.
- [ ] All planned sections are present.
- [ ] Project content is real and links are valid where available.
- [ ] The interactive terminal implements every documented command.
- [ ] Navigation and visible controls work.
- [ ] Animations are coordinated, restrained, and responsive.
- [ ] Reduced-motion preferences are respected.
- [ ] Mobile, tablet, and desktop layouts are usable.
- [ ] There is no avoidable horizontal overflow or known critical console error.
- [ ] The production build succeeds.
- [ ] The final report accurately describes what was tested.

Do not claim success for checks that were not actually performed.

---

## 12. Delivery Requirements

Produce a complete, runnable React application using the established stack.

Include the necessary source files, styles, assets, configuration, and dependency updates.

Preserve the existing repository architecture where appropriate.

At delivery, provide:

1. A concise summary of the implementation.
2. The key files and their responsibilities.
3. The development and production build commands.
4. The checks that were actually run and their results.
5. Any missing content or decisions that still require my input.

Build the actual website, not just a mockup or plan.

---

## Final Creative Direction

The finished portfolio should feel like **a developer's sketchbook brought to life**.

Combine hand-drawn illustrations, expressive editorial typography, warm paper-like surfaces, black ink, muted indigo details, and carefully choreographed motion.

Make it memorable without being chaotic, playful without being childish, and artistic without sacrificing professional credibility.

Prioritize originality, visual storytelling, real project content, functional interactions, accessibility, performance, and excellent execution over the number of animations.
