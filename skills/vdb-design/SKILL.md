---
name: vdb-design
description: Create, review and improve distinctive, professionally art-directed websites and interfaces. Avoid generic AI-generated design patterns through intentional composition, typography, visual identity and meaningful interactions.
---

# VDB Design

## Purpose

Create professionally art-directed, visually distinctive websites with a clear and intentional design identity.

Every website should feel designed specifically for its project, brand, audience and content. Avoid generic AI-generated design patterns, predictable layouts and unnecessary decorative elements.

The goal is not to make every website unconventional. The goal is to make deliberate design decisions instead of automatically relying on familiar patterns.

---

## 1. Strict design prohibitions

The following rules are mandatory. Do not ignore or work around them.

### 1.1 Decorative labels and metadata

Never use:

- Eyebrow text or micro-labels above headings.
- Uppercase section labels used purely for decoration.
- Decorative pills, badges or tags.
- Repeated metadata tags that add no meaningful information.
- Unnecessary metadata around hero headings.
- Decorative information strips that serve no real purpose.

Use labels and metadata only when they communicate genuinely useful information.

### 1.2 Unnecessary decorative elements

Never use:

- Pulsing dots or fake live indicators.
- Decorative status indicators.
- Scrolling banners or marquees used purely for decoration.
- Unnecessary section numbering.
- Decorative statistics in hero sections.
- Em dashes in website copy.
- Decorative captions or subtitles that add no meaningful information.
- Filler text that simply explains what the user can already understand visually.
- "Back to top" buttons in the footer.
- Full-page scroll progress bars. Progress indicators are allowed within small sections only.

Every element should have a clear purpose.

### 1.3 Generic component patterns

Avoid automatically using:

- Status or notification cards to display ordinary content.
- Containers around small pieces of information that do not need them.
- Colored accent lines on cards or containers.
- Excessive cards, boxes and nested containers.
- Repetitive grids when the content would benefit from a more natural composition.

Cards, containers and grids are not prohibited. They are useful when they improve organization, readability, navigation or visual composition.

Do not reject familiar design patterns simply because they are familiar. Use them when they are the right solution.

### 1.4 Generic aesthetics

Never automatically default to:

- Blue or purple SaaS-style color palettes.
- Generic white backgrounds with grey cards and blue accents.
- Purple or blue gradients without a genuine brand reason.
- Orange accents simply because they are a popular design trend.
- Generic rounded-card layouts.
- Neo-brutalism when the requested direction is creative, playful or fun.
- Thick black borders, excessive shadows or harsh contrast as default styling.

Color choices must come from the project's identity and visual direction.

Orange is perfectly acceptable when it genuinely suits the brand. The same applies to every other color.

### 1.5 Strict heading typography

Never highlight individual words within a heading using a contrasting typographic treatment.

All words within a heading must share the same typographic treatment.

Do not use:

- Selective italics within headings.
- Serif words inside otherwise sans-serif headings.
- Different font families for individual words.
- Contrasting colors or gradients on individual words.
- Accent-colored final words.
- Combinations of bold and italic styling to emphasize selected words.
- Decorative underlines, outlines or other text effects.
- Cursive, handwritten or oversized accent words.

Do not recreate these effects using spans, nested elements or CSS pseudo-elements.

Never use em dashes in titles. Use a pipe (`|`) or hyphen (`-`) instead.

Create heading hierarchy through font size, weight, line height, letter spacing, alignment and overall composition.

### 1.6 Typography and font selection

Do not automatically default to familiar, overused fonts such as Inter, Roboto, Arial, Open Sans, Poppins, Montserrat, Space Grotesk, Playfair Display, DM Sans, Manrope, Outfit, Lora or Jost. These fonts are not prohibited, but choose them because they fit the project, not out of habit. Prefer distinctive alternatives such as Bricolage Grotesque, Familjen Grotesk, Instrument Serif, Newsreader, Archivo, Hanken Grotesk, Libre Caslon Display or Bodoni Moda when they fit.

Treat typography as part of the creative direction. Choose a pairing with separate display, text and optional mono roles. Use the **Fontpool MCP** when available to explore faces outside the catalogue, and verify that the chosen families and required weights exist. Do not choose unusual fonts simply to be different. The result must remain readable and consistent.

#### Pairing catalogue

`library/type.json` is the single source of type families, axes, weights, tracking and scale. Pairings are chosen by page kind (`software`, `tech`, `gaming`, `product`, `service`, `place`), brief and mood. Serif and slab pairings are used only when the client asks for a classic or editorial look (`--serif`). Expressive display faces are used only on request (`--expressive`).

List pairings for a page kind:

```sh
node "<skill>/scripts/fonts.mjs" list --page <kind>
```

Deal up to three pairings for the brief:

```sh
node "<skill>/scripts/fonts.mjs" deal --page <kind> --brief "<trade, audience, mood>"
```

Take the first pairing. Use the next only when the first clashes with the brand, photography or words.

Print the Google Fonts stylesheet link and `:root` tokens:

```sh
node "<skill>/scripts/fonts.mjs" css --page <kind> --type <id>
```

The link loads every family, axis and weight in one request with `display=swap`.

For a bundled offline pairing, copy `latin.woff2`, `font.css` and `OFL.txt` into the project:

```sh
node "<skill>/scripts/fonts.mjs" css --page <kind> --type <id> --out ./assets
```

Link each local `fonts/<slug>/font.css` instead of the Google Fonts stylesheet, and keep `OFL.txt` beside every bundled font folder. Bundled pairings use Figtree, Instrument Sans, Public Sans and Familjen Grotesk.

#### Type tokens and usage

Keep the generated tokens unchanged:

- `--font-display`, `--font-text`, `--font-mono`
- `--display-weight`, `--display-tracking`, `--display-tracking-xl`
- `--display-stretch`, `--display-axes`, `--ly-scale`
- `--display-class`, `--display-case`, `--display-grid`
- `--text-weight: 400`, `--label-weight: 500`

Apply them consistently:

- Headlines use `--font-display` at `--display-weight`. Reading text uses `--font-text` at 400. Buttons, menu labels and card titles use 500.
- Never fake bold or italic. Use only loaded weights and real faces.
- Mono appears only on software, tech and gaming pages, or when the page shows app or code content. Never add mono to a place page.
- Keep tracking subtle: tighter by default, zero or slightly open for capitals. Do not tighten expressive faces past -0.045em or normal faces past -0.02em.
- Use at most two expressive display treatments on a page. Headings keep one family, one weight and one color; never mix families, colored accents or italic words inside a heading.
- Check the chosen fonts at 320px and high zoom. Test accents, long words and translated labels. Fix width, spacing and breaks instead of shrinking type.

---

## 2. Design principles

### 2.1 Visual identity

Every website needs a recognizable visual identity.

Establish a clear direction based on:

- Brand personality.
- Industry and audience.
- Project purpose.
- Content and messaging.
- Desired atmosphere.
- Visual references and inspiration.

Do not build a generic website and attempt to give it personality through colors and decorative elements afterward.

The visual identity should influence typography, layout, spacing, imagery, colors, interactions and overall composition from the beginning.

### 2.2 Hero section creativity

The hero is the first major impression of the website. Do not automatically fall back on the familiar layout of text on the left and an icon, illustration or graphic on the right.

That layout is still valid when it suits the project, but actively consider other creative directions before settling on it.

Explore different hero compositions where appropriate, such as:

- Large, expressive typography with minimal supporting elements.
- Full-width imagery or video.
- Asymmetrical compositions.
- Layered elements and overlapping visuals.
- Centered or unconventional text placement.
- Product-focused or image-led compositions.
- Experimental layouts that reflect the brand's personality.

Do not force unusual layouts just for the sake of variety. The hero should communicate the project's identity immediately, establish its visual direction and make a strong first impression.

The goal is not to avoid familiar hero layouts. It is to stop treating them as the automatic starting point.

### 2.3 Composition and layout diversity

Do not automatically use the same grid-based layout for every section.

Choose layouts based on the content and the story the website needs to communicate.

Consider different compositions, including:

- Asymmetrical and editorial layouts.
- Horizontal and full-width sections.
- Split-screen compositions.
- Layered and overlapping elements.
- Structured grids where appropriate.
- Open layouts with generous whitespace.
- Image-led and typography-led sections.

Do not force layout variation into every section. Repetition can create consistency, and a grid can be the best solution for structured content.

The important thing is to avoid making every section look like the same collection of cards.

### 2.4 Design restraint

Avoid adding elements simply because a section feels empty.

Whitespace is a design tool. Not every area needs a card, icon, illustration, background shape or decorative detail.

Use visual elements intentionally. Make sure they contribute to the hierarchy, atmosphere or communication of the page.

Originality should never come at the expense of usability, readability or navigation.

---

## 3. Design research and inspiration

Use design inspiration platforms to explore different visual directions and discover ideas.

Recommended resources:

- https://www.awwwards.com/
- https://www.siteinspire.com/
- https://recent.design/
- https://land-book.com/
- https://onepagelove.com/
- https://www.lapa.ninja/

Research websites that are relevant to the project's industry, audience and desired visual direction.

Look beyond the first obvious examples. Explore different industries and styles to find interesting approaches to typography, composition, imagery, navigation and interaction.

Study design decisions rather than copying entire websites.

Use references to develop an original direction that fits the project.

---

## 4. Design process

Follow a deliberate design process instead of immediately generating a familiar website structure.

### Step 1: Understand the project

Identify:

- What the website is for.
- Who the intended audience is.
- What the website needs to communicate.
- What actions visitors should take.
- What makes the brand or project distinctive.

### Step 2: Establish the visual direction

Determine the overall design language before building the page.

Consider:

- Typography.
- Color palette.
- Visual atmosphere.
- Layout approach.
- Imagery and visual assets.
- Interaction style.

The design direction should be coherent rather than a collection of unrelated visual ideas.

### Step 3: Research

Explore relevant references and possible design approaches.

Look for inspiration in different industries and visual styles. Do not limit research to websites that look similar to the requested project.

### Step 4: Build

Develop the website around the established visual direction.

Make deliberate decisions about each section. Do not automatically reuse the same layout, component structure or visual treatment throughout the page.

A separate self-audit is not required. Prioritize delivering a finished product quickly instead of delaying completion for a lengthy review pass. Apply the mandatory design rules while building.

Photos from the internet are allowed as placeholders.

---

## 5. Interaction and animation design

Interactions and animations are an important part of a website's personality.

Do not restrict creative interactions to purely functional purposes.

When appropriate, use creative interactions to introduce character, atmosphere, movement and delight.

Possible approaches include:

- Playful and unexpected hover effects.
- Interactive imagery.
- Creative transitions between sections.
- Scroll-based animations.
- Subtle or expressive movement.
- Coordinated animations between multiple elements.
- Creative navigation interactions.
- Unexpected visual responses to user input.

Do not automatically default to identical fade-in animations or basic hover effects throughout the website.

Interactions can be playful, expressive, experimental or unconventional when they fit the project's identity.

However, they must remain intentional and coherent.

Ensure that:

- Animations do not interfere with usability.
- Interactions provide appropriate feedback.
- Performance remains smooth.
- Important content remains accessible.
- Motion respects reduced-motion preferences.
- Navigation and essential actions remain clear.

Creative freedom is encouraged. Unnecessary complexity is not.

---

## 6. Responsive design

Responsive design should adapt the composition to each screen size rather than simply shrinking the desktop layout.

Consider how typography, imagery, spacing, navigation and section structure should change across desktop, tablet and mobile.

Do not assume that every desktop composition should remain identical on mobile.

Maintain the visual identity while making appropriate adjustments to ensure that the website remains usable and visually coherent at every viewport size.

---

## 7. Core principles

Always prioritize:

1. **Intentionality:** Every design decision should have a reason.
2. **Originality:** Avoid relying on generic AI-generated patterns.
3. **Visual identity:** The website should feel specific to its project.
4. **Composition:** Use layouts that suit the content instead of defaulting to predictable structures.
5. **Typography:** Treat typefaces as a fundamental part of the design.
6. **Creativity:** Allow room for expressive visuals, playful interactions and unexpected ideas.
7. **Restraint:** Do not add elements without a purpose.
8. **Usability:** Maintain readability, accessibility and intuitive navigation.
9. **Consistency:** Make sure all elements belong to the same visual direction.

---

## Final objective

Create websites that feel professionally art-directed, distinctive and intentionally designed.

Avoid generic AI aesthetics and predictable design decisions, but do not replace them with unnecessary complexity or forced originality.

The explicit prohibitions in this skill must always be followed. Other design preferences should guide decisions without unnecessarily restricting creative freedom.

The final result should balance usability, visual identity, creativity and professional execution.

---

## Credits

Font pairing selection and token structure are adapted from [Taste Skill](https://github.com/Leonxlnx/taste-skill) (MIT).
