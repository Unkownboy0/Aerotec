# Aerotech Systems - Modern Premium Design Guidelines

## Design Approach
**Reference-Based**: Drawing inspiration from premium tech companies (Apple's minimalism, Linear's typography, Stripe's restraint) combined with modern glassmorphism trends. This B2B IT solutions site requires professional credibility with contemporary visual appeal.

## Core Design Principles
- **Glassmorphism aesthetics**: Frosted glass effects with subtle transparency
- **Smooth, fluid interactions**: Every hover, scroll, and transition feels premium
- **Spacious luxury**: Generous whitespace using 8pt grid system (Tailwind units: 2, 4, 8, 12, 16, 20, 24, 32)
- **High-end product presentation**: Photography-forward with elegant card treatments

## Typography System
**Primary Font**: Roboto (headings, strong statements)  
**Body Font**: DM Sans (paragraph text, UI elements)

**Hierarchy**:
- H1: 4xl (mobile) → 6xl/7xl (desktop), font-bold, tracking-tight
- H2: 3xl (mobile) → 5xl (desktop), font-semibold
- H3: 2xl → 3xl, font-semibold
- Body: base (14px), font-normal, leading-relaxed
- Captions: sm, font-medium

## Layout Architecture

### Spacing (8pt Grid)
- Section padding: py-16 (mobile) → py-24/py-32 (desktop)
- Card padding: p-6 → p-8
- Component gaps: gap-4, gap-8, gap-12
- Container: max-w-7xl mx-auto px-4

### Component Structure

**Floating Navbar**:
- Fixed top position with backdrop-blur-lg glassmorphism
- Shadow on scroll: shadow-lg with subtle border-b
- Height: h-16 → h-20, logo left, nav center/right
- Sticky behavior with smooth slide-down on scroll up

**Buttons**:
- Primary: Gradient background (accent to accent-light), rounded-full, px-8 py-3, shadow-lg
- Secondary: Transparent with border, rounded-full, backdrop-blur when on images
- Hover: Scale transform (scale-105), shadow expansion, smooth 300ms transitions

**Cards (Products/Services)**:
- Glassmorphism: bg-white/10 backdrop-blur-md with border border-white/20
- Rounded-2xl or rounded-3xl
- Padding: p-6 → p-8
- Hover: Lift effect (translateY -2 to -4), shadow-2xl, scale-102
- Images: rounded-xl within cards, aspect-ratio-square or 16/9

**Hero Sections**:
- Full viewport or 80vh minimum
- Parallax background images with overlay gradients
- Content centered with max-w-4xl
- Large headlines with gradient text effects
- CTA buttons with blurred backgrounds when over images

## Page-Specific Layouts

### Homepage
- **Hero**: Full-width parallax background image (modern IT workspace/server room), gradient overlay, centered heading + subheading + dual CTAs
- **Product Categories**: 3-column grid (laptops/desktops/printers) with large product images, glassmorphism cards
- **Services Overview**: 2-column alternating layout with icons, descriptions
- **Testimonials**: Carousel with 3 visible cards, smooth auto-scroll
- **Stats Counter**: Animated numbers in 4-column grid
- **Projects Showcase**: Masonry grid or 2-column staggered

### Products Pages
- **Filter Sidebar**: Sticky with glassmorphism, categories/brands checkboxes
- **Search Bar**: Prominent top position with icon, rounded-full
- **Product Grid**: 3-4 columns, high-quality product images, price badges, hover zoom
- **Product Cards**: Image top, title, specs list, price, CTA button

### Services Page
- **Service Cards**: Large icons (Heroicons), title, detailed description, glassmorphism treatment
- **4-column grid** (desktop) → stack mobile
- **Alternating sections** for detailed service explanations with side images

### Projects/Portfolio
- **Filterable Grid**: Category chips at top, smooth filter animations
- **Project Cards**: Before/after images, project title, tech stack badges, case study link
- **Modal/Detail View**: Click to expand with full project details

### Blog
- **List**: Featured post hero + 3-column grid of articles with featured images
- **Single Post**: Max-w-prose centered, large featured image, reading progress bar, related posts

### About
- **Company Story**: Timeline layout with milestone markers
- **Team Grid**: 3-4 columns with photos, names, roles, glassmorphism hover cards
- **Values**: Icon + text in 3-column grid

### Contact
- **Split Layout**: Left = form (glassmorphism card), Right = map + contact details
- **Form Fields**: Rounded inputs, floating labels, validation states
- **WhatsApp Float Button**: Fixed bottom-right, green gradient, pulse animation

## Visual Treatments

**Glassmorphism Formula**:
- Background: bg-white/5 to bg-white/10 (dark mode) or bg-gray-900/5 (light mode)
- Backdrop: backdrop-blur-md to backdrop-blur-xl
- Border: border border-white/20 or border-gray-200/20
- Shadow: shadow-lg to shadow-2xl

**Shadows**:
- Cards: shadow-xl hover:shadow-2xl
- Buttons: shadow-lg
- Modals: shadow-2xl

**Rounded Corners**:
- Cards/Containers: rounded-2xl or rounded-3xl
- Buttons: rounded-full
- Images: rounded-xl
- Inputs: rounded-lg

## Animations (Framer Motion)

**On Scroll** (using intersection observer):
- Fade in from bottom: opacity 0→1, translateY 20→0
- Stagger children: delay 100ms between items
- Scale in: scale 0.95→1

**Interactions**:
- Button hover: Scale 1.05, shadow expansion
- Card hover: translateY -4px, shadow-2xl
- Image hover: Scale 1.1 (within overflow-hidden)
- Parallax: 0.5x scroll speed on hero backgrounds

**Page Transitions**:
- Smooth scroll behavior globally
- Route changes: Fade + slide 300ms

## Dark/Light Mode
- Toggle in navbar (sun/moon icon)
- Smooth transition-colors duration-300
- Light: Soft grays, white backgrounds
- Dark: Deep navy/charcoal backgrounds, accent highlights
- Glassmorphism adapts: white/10 (dark) vs gray-900/5 (light)

## Images

**Hero Images**:
- Homepage: Modern IT server room or tech workspace (1920x1080 minimum)
- Products: Clean product photography on white/gradient backgrounds
- Services: Technology/business scenes
- About: Team photos, office environment

**Product Images**:
- High-resolution (at least 800x800)
- Consistent white or transparent backgrounds
- Hover: Subtle zoom effect

**Icons**: Heroicons throughout (outline style for navbar/UI, solid for emphasis)

## Special Features
- **Sticky Search**: Appears on scroll in products page
- **Infinite Scroll**: For products/blog with lazy loading
- **Image Lightbox**: Full-screen gallery for project images
- **Scroll Progress**: Thin bar at top showing page scroll percentage
- **Loading States**: Skeleton screens with shimmer effect
- **Toast Notifications**: For form submissions, glassmorphism styled

## Accessibility
- Focus states: Ring with accent color
- Keyboard navigation throughout
- ARIA labels on interactive elements
- Contrast ratios meet WCAG AA standards
- Skip to content link

This design creates a premium, modern IT solutions website that balances professional credibility with contemporary visual trends, ensuring Aerotech Systems stands out in their market.