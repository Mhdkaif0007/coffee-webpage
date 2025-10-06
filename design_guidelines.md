# Design Guidelines: Kahwaé Gold Coffee Website

## Design Approach
**Reference-Based Approach** - Drawing inspiration from premium coffee brands like Blue Bottle Coffee, Intelligentsia, and luxury e-commerce sites like Nespresso. The design celebrates the rich heritage of Western Ghats coffee with a sophisticated, artisanal aesthetic that honors tradition while maintaining modern elegance.

## Core Design Principles
- **Heritage & Authenticity**: Showcase Sakleshpur's coffee legacy with earthy, warm tones
- **Premium Quality**: Convey luxury through refined typography and spacious layouts
- **Regional Pride**: Integrate Karnataka's Western Ghats geography into visual storytelling
- **Approachable Elegance**: Balance sophistication with warmth

## Color Palette

**Primary Colors:**
- Rich Coffee Brown: 44 24 16 (backgrounds, text)
- Warm Gold Accent: 45 69% 53% (CTAs, highlights)
- Arabica Bean: 25 47% 35% (secondary browns)

**Supporting Colors:**
- Cream Canvas: 43 33% 95% (section backgrounds)
- Monsoon Mist: 200 15% 25% (subtle accents for Western Ghats theme)
- Pure White: 0 0% 100% (clean sections)
- Charcoal Text: 0 0% 20% (readable body text)

## Typography

**Font Families:**
- **Playfair Display**: Headings, hero titles, section titles (Elegant serif for premium feel)
- **Inter**: Body text, navigation, buttons (Clean, modern sans-serif)
- **Cinzel** (add): Decorative accents for "Western Ghats" heritage mentions

**Hierarchy:**
- Hero Title: 4rem (Playfair Display, italic, font-weight 700)
- Section Titles: 3.5rem (Playfair Display, font-weight 600)
- Subsection Titles: 2rem (Playfair Display, font-weight 600)
- Body Text: 1.1rem (Inter, font-weight 400, line-height 1.8)
- Navigation: 0.95rem (Inter, font-weight 500, letter-spacing 1px, uppercase)

## Layout System

**Spacing Units**: Use Tailwind spacing scale focusing on: 4, 6, 8, 12, 16, 20, 24, 32 units
- Section padding: py-20 to py-32 (desktop), py-12 to py-16 (mobile)
- Container max-width: 1200px with px-6
- Component gaps: gap-8 to gap-12 for major elements

**Grid Structure:**
- 2-column layouts for About, Heritage sections
- 3-column for features/benefits
- 2-4 column responsive product grids

## Component Library

### Navigation
- Fixed transparent navbar with blur backdrop on scroll
- Gold underline animation on hover
- Hamburger menu for mobile with slide-in animation
- Logo: Coffee cup icon + "KAHWAÉ GOLD" wordmark

### Hero Section
- Full viewport height (90vh) with overlay
- Large hero image: Coffee plantation in Western Ghats misty hills
- Centered content with dramatic typography
- Gradient overlay: Dark brown (80% opacity) to transparent
- CTA button with gold gradient and subtle pulse animation

### Heritage & Origin Section (NEW)
- Split layout: Map/Image of Western Ghats on left, story text on right
- Decorative coffee cherry illustrations
- Timeline showing: Altitude (900-1200m) → Monsoon rains → Harvest season
- Rich text describing Sakleshpur's microclimate

### About Section
- Coffee plantation imagery as background (subtle, low opacity)
- Two-column: Story text + circular coffee bean animation
- Warm cream background (#F5F2E8)

### Product Section
- Card-based layout with hover elevation
- Product images: Professional coffee bag mockups on clean backgrounds
- Details: Origin badge, roast level, tasting notes
- Click to expand modal with full specifications

### Why Choose Us Section (NEW)
- 3-column icon grid
- Features: "Estate Grown" | "Monsoon Processed" | "Direct Trade"
- Icons with gold accents
- Brief descriptions under each

### Brewing Guide Section (NEW)
- Visual step-by-step cards
- Icons for French Press, Pour Over, Espresso
- Recommended grind settings and ratios
- Warm background with subtle coffee pattern

### Testimonials (NEW)
- 2-column layout with customer photos
- Quote marks in gold
- Location tags: "Bangalore" "Mumbai" etc.

### Contact Section
- Split: Form on left (dark background), Info on right
- Map integration showing Sakleshpur location
- Gold submit button
- Contact details with icons

### Footer/Thank You
- Coffee cup illustration (animated steam)
- Social media links
- Quick links and company info
- Dark brown background with gold accents

## Images

**Required Images:**
1. **Hero**: Panoramic shot of coffee plantation in Western Ghats with morning mist, lush green mountains (landscape orientation, warm tones)
2. **Heritage Section**: Aerial view or detailed map of Sakleshpur region in Karnataka highlighting Western Ghats
3. **About Background**: Close-up of coffee cherries on branch with soft focus (subtle, low opacity overlay)
4. **Product Images**: Professional coffee bag mockups - one for Arabica Gold (premium packaging), one for Regular Brew (everyday packaging)
5. **Why Choose Us**: Icons - coffee plant, monsoon rain, handshake (for direct trade)
6. **Brewing Guide**: Step-by-step illustrations or photos of brewing methods
7. **Plantation Gallery**: 3-4 images showing: workers harvesting, drying beds, roasting process, cupping
8. **Footer**: Subtle coffee bean pattern or Western Ghats silhouette

**Image Treatment:**
- Use warm color grading (amber/sepia tones)
- Apply subtle vignettes on hero images
- Maintain aspect ratio 16:9 for landscape, 4:5 for portraits
- Lazy loading for performance

## Animations

**Minimal & Purposeful:**
- Fade-in on scroll for sections (0.6s ease-out)
- Hover lift on product cards (transform: translateY(-8px))
- Gold underline expand on nav links (0.3s ease)
- Subtle parallax on hero background (scroll-based)
- Rotating coffee bean animation in About section (slow, 10s loop)
- Steam animation on Thank You coffee cup

## Accessibility

- Dark mode support with adjusted color values
- Minimum contrast ratio 4.5:1 for text
- Focus states with gold outline (2px solid)
- Form inputs with clear labels and error states
- Alt text for all images describing Western Ghats context

## Regional Content Integration

**Sakleshpur Heritage Details:**
- Elevation: 900-1200m above sea level
- Climate: Monsoon-influenced, tropical highlands
- Varietals: Arabica (S795, Kent, Cauvery)
- Processing: Washed and monsoon-processed
- Harvest: November to February
- Unique characteristics: Notes of spices, chocolate, citrus from mineral-rich soil

**Storytelling Elements:**
- Include mention of shade-grown coffee under native trees
- Reference to traditional estate farming methods
- Connection to Western Ghats biodiversity hotspot
- Family-owned estate heritage (if applicable)

## Responsive Breakpoints

- Mobile: < 768px (single column, stacked layouts)
- Tablet: 768px - 1024px (2-column where applicable)
- Desktop: > 1024px (full multi-column layouts)