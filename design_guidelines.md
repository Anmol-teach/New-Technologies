# Design Guidelines: Future Tech Explorer

## Design Approach

**Selected Approach:** Reference-Based with Tech-Forward Aesthetic
- Drawing inspiration from: Linear (clean typography, sharp interactions), Vercel (dark mode excellence), Apple (product showcase clarity)
- Futuristic, cutting-edge visual language appropriate for emerging technologies
- Interactive card-based navigation as the hero element

## Core Design Elements

### A. Color Palette

**Dark Mode Primary (Default):**
- Background Base: 222 15% 8%
- Surface Elevated: 222 15% 12%
- Primary Accent: 260 80% 65% (vibrant purple for tech-forward feel)
- Secondary Accent: 190 85% 55% (cyan for quantum/digital aesthetic)
- Text Primary: 0 0% 98%
- Text Secondary: 0 0% 70%

**Light Mode:**
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Primary: 260 65% 50%
- Secondary: 190 70% 45%
- Text Primary: 222 20% 15%

### B. Typography

**Font Stack:**
- Primary: 'Inter' via Google Fonts (modern, tech-appropriate)
- Headings: 'Space Grotesk' via Google Fonts (distinctive, futuristic)

**Scale:**
- Hero Heading: text-6xl md:text-7xl font-bold
- Topic Card Titles: text-2xl md:text-3xl font-semibold
- Section Headings: text-3xl md:text-4xl font-bold
- Body Text: text-base md:text-lg leading-relaxed
- Captions: text-sm text-muted-foreground

### C. Layout System

**Spacing Primitives:** Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Container: max-w-7xl mx-auto px-6
- Section Padding: py-20 md:py-32
- Card Spacing: gap-6 md:gap-8
- Element Margins: mb-4, mb-6, mb-8 for vertical rhythm

### D. Component Library

**Landing Page Structure:**
1. **Hero Section** (h-screen flex items-center):
   - Centered headline: "Explore the Future of Technology"
   - Subheadline: "Discover three revolutionary technologies shaping tomorrow"
   - Animated gradient background overlay
   
2. **Topic Cards Grid** (3 large interactive cards):
   - Full-width cards on mobile (grid-cols-1)
   - 3-column grid on desktop (md:grid-cols-3)
   - Each card: min-h-[400px], gradient borders, hover scale effects
   - Icon/visual for each topic (use Font Awesome for tech icons)
   - Card structure: Icon → Title → Short tagline → "Learn More" CTA

**Individual Topic Views:**
- Full-page overlay or slide-in panel
- Back button (top-left)
- Topic title with gradient text effect
- Content sections: Overview, Key Features, Future Impact, Timeline
- Related topics suggestions at bottom
- Smooth transitions between views

**Interactive Elements:**
- Cards with subtle glow on hover (shadow-2xl shadow-primary/20)
- Click ripple effect on card selection
- Smooth page transitions (opacity + translate)
- Minimal scroll-driven parallax for depth

### E. Visual Enhancements

**Images:**
- **Hero Background:** Abstract technology neural network or circuit pattern (full-width, subtle opacity ~15%)
- **Topic Card Backgrounds:** Each card gets a unique gradient overlay:
  - 6G Networks: Purple-to-blue gradient
  - Quantum Computing: Cyan-to-purple gradient  
  - Neural Interfaces: Purple-to-pink gradient
- **Topic Detail Pages:** Header image for each technology (abstract visualization relevant to the tech)

**Icon System:**
- Use Font Awesome (CDN)
- 6G Networks: fa-network-wired or fa-signal
- Quantum Computing: fa-atom or fa-microchip
- Neural Interfaces: fa-brain or fa-head-side-brain
- Icon size: text-5xl md:text-6xl with gradient color treatment

**Micro-interactions:**
- Card hover: scale-105 transition-transform duration-300
- Button states: subtle background shift, no additional interactions needed on blur backgrounds
- Loading states: skeleton screens with shimmer effect
- Smooth 0.3s ease-in-out transitions throughout

## Design Specifications

**Navigation:**
- Minimal top bar with logo/title + dark mode toggle (if needed)
- Breadcrumb navigation in topic detail views
- Floating "Back to Topics" button in detail views

**Content Layout (Topic Detail Pages):**
- Two-column layout on desktop (60/40 split: content/sidebar)
- Single column on mobile
- Summary cards with key statistics
- Timeline visualization for development stages
- Comparison table (where applicable)

**Accessibility:**
- Consistent dark mode across all inputs and components
- Focus states: 2px ring with primary color
- ARIA labels for all interactive elements
- Keyboard navigation support (Tab through cards, Enter to select)

**Technical Notes:**
- Use CSS Grid for card layouts
- Flexbox for internal card structure
- CSS custom properties for theme switching
- Intersection Observer for scroll animations (sparingly)
- Framer Motion or CSS transitions for view changes