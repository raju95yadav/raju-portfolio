# DESIGN.md — Developer Portfolio Design System & Blueprint

## 1. Design Philosophy & Aesthetic Direction
* **Theme:** High-Contrast Minimalist Dark Mode ("Carbon Obsidian" aesthetic).
* **Tone:** Editorial engineering precision — clean, authoritative, and technical without generic SaaS gradients or noisy backgrounds.
* **Core Visual Signature:**
  * Deep matte black canvas (`#09090B`) paired with subtle elevated surface cards (`#111113`).
  * Ultra-thin 1px structural borders (`#222226`) instead of heavy drop shadows.
  * Monospace uppercase eyebrow labels (`PORTFOLIO / SECTION_NAME`) paired with bold sans-serif display headings and classic serif branding.
  * Subtle teal/cyan technical accents (`#2DD4BF` / `#38BDF8`) for icons, status pills, and interactive focus states, contrasted with a high-visibility lime-yellow (`#D9F99D` / `#EAB308`) floating utility trigger.

---

## 2. Color Palette & Tokens

| Token Name | Hex Value | Usage |
| :--- | :--- | :--- |
| `--bg-primary` | `#09090B` | Main page background |
| `--bg-surface` | `#111113` | Bento cards, project cards, experience containers |
| `--bg-surface-hover` | `#18181B` | Card hover state, active filter tabs, input fields |
| `--border-subtle` | `#222226` | Card outlines, skill tag borders, section dividers |
| `--border-active` | `#3F3F46` | Hovered card borders, active pill borders |
| `--text-primary` | `#F4F4F5` | Main headings (`H1`, `H2`), card titles, brand name |
| `--text-secondary` | `#A1A1AA` | Body paragraphs, project descriptions, bullet points |
| `--text-muted` | `#71717A` | Eyebrow labels, dates, metadata, index numbers (`01`, `02`) |
| `--accent-cyan` | `#2DD4BF` | Line-art icons inside cards, subtle technical highlights |
| `--accent-floating` | `#E4FF1A` | Floating quick-action / AI assistant button on right edge |

---

## 3. Typography System

* **Brand / Logo Font:** Classic Editorial Serif (`Georgia`, `'Playfair Display'`, serif) — used exclusively for the top-left brand wordmark (`Shivam Kumar`) to create a signature editorial contrast against the technical UI.
* **Display & Body Font:** Clean Geometric/Neo-Grotesque Sans-Serif (`Inter`, `'Plus Jakarta Sans'`, sans-serif).
* **Code / Eyebrow / Tag Font:** Monospace (`'JetBrains Mono'`, `'Fira Code'`, monospace).

### Type Scale & Hierarchy
1. **Top Navbar Brand:** `18px–20px`, Serif, Regular (`400`), `#F4F4F5`.
2. **Section Eyebrow:** `11px–12px`, Monospace, Uppercase, Letter-spacing `0.12em`, `#71717A` (Format: `PORTFOLIO / [SECTION]`).
3. **Hero Title (`H1`):** `40px–56px` (Desktop) / `32px` (Mobile), Sans-Serif, Bold (`700`), Line-height `1.15`, Letter-spacing `-0.02em`.
4. **Section Heading (`H2`):** `28px–36px`, Sans-Serif, Bold (`700`), Line-height `1.2`, Letter-spacing `-0.02em`.
5. **Card Title (`H3`):** `18px–20px`, Sans-Serif, Semi-Bold (`600`), `#F4F4F5`.
6. **Body Copy:** `14px–15px`, Sans-Serif, Regular (`400`), Line-height `1.6`, `#A1A1AA`.
7. **Tech Stack Pills:** `12px`, Monospace, Regular (`400`), `#D4D4D8`.

---

## 4. Layout & Grid Architecture

* **Container Max-Width:** `1140px` centered with `20px–24px` horizontal padding.
* **Vertical Section Spacing:** `96px–120px` gap between major sections for generous breathing room.
* **Header / Navigation Bar:**
  * Sticky top bar (`height: 64px`), `backdrop-filter: blur(12px)`, `background: rgba(9, 9, 11, 0.85)`, bottom border `1px solid #222226`.
  * **Left:** Serif Brand Name (`Shivam Kumar`).
  * **Right (Desktop):** Horizontal nav links (`About`, `Skills`, `Experience`, `Projects`, `Services`, `Contact`) + Command Palette search trigger (`⌘K` / magnifying glass button).
  * **Right (Mobile):** Square bordered icon buttons (`36px x 36px`, `border-radius: 8px`) for Search (`🔍`) and Hamburger Menu (`☰`).

---

## 5. Component Specifications

### A. Tech Stack / Skill Tags (Pill Badges)
* **Appearance:** Rectangular chips with slight rounding (`border-radius: 6px`).
* **Styling:** `background: #141417`, `border: 1px solid #27272A`, `padding: 6px 12px`, `font-family: Monospace`, `font-size: 12px`.
* **Behavior:** Hovering subtly brightens border to `#3F3F46` and text to `#FFFFFF`.

### B. Numbered Bento Cards (Skills & Services)
* **Card Structure:** `background: #111113`, `border: 1px solid #222226`, `border-radius: 16px`, `padding: 24px`.
* **Header Row inside Card:**
  * **Left:** Rounded square icon box (`40px x 40px`, `border-radius: 10px`, `background: rgba(45, 212, 191, 0.08)`, `border: 1px solid rgba(45, 212, 191, 0.2)`) containing a minimal `1.5px` stroke cyan icon.
  * **Right:** Muted monospace index number (`01`, `02`, `03`, `04`) in `#71717A`.
* **Content:** Card Title (`H3`), 2-line concise description (`#A1A1AA`), followed by a flex-wrap row of Monospace Tech Stack Pills at the bottom.

### C. Filterable Project Showcase Cards
* **Filter Bar:** Pill-shaped tab buttons (`All [3]`, `Full-Stack [2]`, `AI / ML [1]`) with count badges. Active tab has `#F4F4F5` background and `#09090B` text.
* **Project Card Layout:**
  * **Top:** 16:9 preview thumbnail container with subtle border and `VIEW CASE STUDY` overlay/badge on hover.
  * **Body:** Project Title (`H3`), external/GitHub action icon, 2–3 line problem-solution summary, and bottom-aligned Monospace tech tags.

### D. Interactive Credentials & Badges Carousel/Deck
* **Header Controls:** Category filter pills (`All [11]`, `Hackathons [01]`, `Certifications [07]`, `Skill Badges [03]`) + counter indicator (`01 / 11`).
* **Card Layout:** Displays issuing authority + year at top, bold achievement title, verification description, category tag, and pagination dots/numbered index buttons (`[01]` to `[11]`) + `Inspect` trigger.

### E. Experience & Education Timeline Cards
* **Structure:** Full-width stacked cards (`border-radius: 16px`, `border: 1px solid #222226`).
* **Header:** Role/Degree badge (`Internship`, `Virtual Job Simulation`, or Date Range `July 2023 – March 2027`), Organization/Institution name, and monogram avatar badge (`IF`, `JC`) on the right.
* **Body:** Concise summary sentence + 3 crisp bullet points + tech/coursework pills.

---

## 6. Page Section Blueprint (Top-to-Bottom Order)

1. **Sticky Navbar:** Serif Wordmark + Quick Search (`⌘K`) + Nav Links.
2. **Hero Section:**
   * Monospace greeting (`HI, I'M`) + Role subtitle (`SOFTWARE ENGINEER | FULL-STACK DEVELOPER`).
   * Main `H1` Value Proposition + 2-line bio.
   * Primary CTA (`View my projects`) + Social icon links (GitHub, LinkedIn, Email).
3. **Engineering Mindset (About + Bento Stats):**
   * 4-card metric grid (`300+ LeetCode & DSA`, `SIH '25 National Grand Finalist`, `CS Core: DSA · DBMS · OS · Networks`, `Full-Stack: React · Node · FastAPI`).
4. **Technical Arsenal (Skills Grid):**
   * 6 numbered category cards (`01 Programming languages` to `06 CS fundamentals & tools`) with monospace skill pills.
5. **Work & Internships:**
   * Experience cards with role tags, impact bullets, and stack badges.
6. **Selected Work (Projects):**
   * Interactive category tabs + detailed case-study cards.
7. **Credentials & Badges:**
   * Interactive filterable deck with `01 / 11` pagination controls.
8. **Academic Background:**
   * B.Tech CSE & Class XII cards with CGPA/Percentage and core subjects.
9. **Services (`What I can build for your company`):**
   * 4 numbered offering cards (`01` to `04`) with icon badges and deliverable tags.
10. **Initiate Collaboration (Contact & Footer):**
    * Direct contact blocks (Email, Phone/WhatsApp, Location), `Let's Connect` CTA, and minimal multi-column footer with quick links and Resume trigger.

---

## 7. Interaction & Motion Guidelines
* **Transitions:** Fast, crisp micro-interactions (`150ms–200ms cubic-bezier(0.16, 1, 0.3, 1)`).
* **Hover Effects:** Border illumination (`#222226` → `#3F3F46`) and subtle `translateY(-2px)` lift on cards; no bouncy or exaggerated animations.
* **Background Canvas (Optional):** Subtle interactive HTML5 Canvas ripple/particle layer at ultra-low opacity (`0.03–0.05`) that responds gently to cursor movement without distracting from text legibility.
* **Floating Utility Button:** Fixed right-edge vertical tab (`background: #E4FF1A`, dark icon) for quick AI assistant / command drawer access.

---

## 8. Replication Prompt (How to Use This File)
> *"Build a responsive single-page developer portfolio in React, TypeScript, and Tailwind CSS strictly following the visual tokens, typography hierarchy, card anatomy, and 10-section layout defined in `DESIGN.md`. Use Lucide icons with a 1.5px stroke width, monospace eyebrow headers (`PORTFOLIO / ...`), and a `#09090B` carbon-black theme."*