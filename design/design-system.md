# Azure & Stone Design System

## Brand Identity

**Azure & Stone** is a luxury real estate agency specializing in high-end properties on the French Riviera. The brand embodies elegance, sophistication, and Mediterranean luxury while maintaining trust and professionalism.

---

## Color Palette

### Primary Colors

**Azure Blue** - Reflecting the Mediterranean sea and the brand name
- `--color-azure: #0A4B78` - Primary brand color
- `--color-azure-light: #1E6BA8` - Hover states, accents
- `--color-azure-dark: #053654` - Deep accents, text

**Stone Beige** - Reflecting Provençal architecture and the brand name
- `--color-stone: #C9B896` - Secondary brand color
- `--color-stone-light: #E5D9C0` - Subtle backgrounds
- `--color-stone-dark: #A89568` - Headings, emphasis

### Accent Colors

**Gold** - Luxury touches and CTAs
- `--color-gold: #D4AF37` - Primary CTA buttons, badges
- `--color-champagne: #F7E7CE` - Subtle luxury accents

### Neutral Palette

**Whites & Creams**
- `--color-white: #FFFFFF` - Pure white
- `--color-off-white: #FAFAF8` - Body background
- `--color-cream: #F5F3EF` - Section backgrounds

**Grays**
- `--color-gray-100: #F7F7F5` - Lightest backgrounds
- `--color-gray-200: #E8E6E1` - Borders, dividers
- `--color-gray-300: #D1CEC7` - Disabled states
- `--color-gray-400: #A8A59D` - Placeholder text
- `--color-gray-500: #6B6960` - Secondary text
- `--color-gray-600: #4A4740` - Body text
- `--color-gray-700: #2E2C27` - Headings
- `--color-gray-800: #1A1916` - Dark text
- `--color-black: #0D0C0A` - Pure black (rarely used)

### Functional Colors

- `--color-success: #2D6A4F` - Success states, confirmations
- `--color-warning: #D4A574` - Warnings, alerts
- `--color-error: #8B4049` - Errors, favorites

---

## Typography

### Font Families

**Headings**: Playfair Display (Serif)
- Elegant, sophisticated serif font
- Used for: All headings (H1-H6), property titles, section titles
- Weights: 400 (Regular), 500 (Medium), 600 (Semi-bold), 700 (Bold)

**Body Text**: Montserrat (Sans-serif)
- Clean, modern, highly readable
- Used for: Body copy, navigation, buttons, forms
- Weights: 300 (Light), 400 (Regular), 500 (Medium), 600 (Semi-bold), 700 (Bold)

### Type Scale

```css
--text-xs: 0.75rem;    /* 12px - Fine print, badges */
--text-sm: 0.875rem;   /* 14px - Navigation, labels */
--text-base: 1rem;     /* 16px - Body text */
--text-lg: 1.125rem;   /* 18px - Large body, subtitles */
--text-xl: 1.25rem;    /* 20px - Section subtitles */
--text-2xl: 1.5rem;    /* 24px - Card titles */
--text-3xl: 1.875rem;  /* 30px - Section subheadings */
--text-4xl: 2.25rem;   /* 36px - Section headings */
--text-5xl: 3rem;      /* 48px - Page titles */
--text-6xl: 3.75rem;   /* 60px - Hero headlines */
```

### Usage Guidelines

**Headings**
- H1: Hero titles, main page headlines (60px - 48px on mobile)
- H2: Section titles (36px - 30px on mobile)
- H3: Card titles, subsection headings (24px)
- H4-H6: Component titles, small headings (20px - 16px)

**Body Text**
- Default: 16px (1rem)
- Large body: 18px for emphasis
- Small text: 14px for captions, labels
- Fine print: 12px for legal, metadata

**Line Heights**
- Headings: 1.2 (tight)
- Body text: 1.7 (comfortable reading)
- Large text: 1.6

**Letter Spacing**
- Headings: Default
- Uppercase text: +0.5px to +2px (depending on size)
- Body text: Default

---

## Spacing System

Based on 4px base unit for consistent rhythm:

```css
--spacing-xs: 0.25rem;   /* 4px */
--spacing-sm: 0.5rem;    /* 8px */
--spacing-md: 1rem;      /* 16px */
--spacing-lg: 1.5rem;    /* 24px */
--spacing-xl: 2rem;      /* 32px */
--spacing-2xl: 3rem;     /* 48px */
--spacing-3xl: 4rem;     /* 64px */
--spacing-4xl: 6rem;     /* 96px */
```

**Usage**
- Component padding: 16px - 32px
- Section padding: 64px - 96px (vertical)
- Element gaps: 8px - 24px
- Container padding: 32px (desktop), 16px (mobile)

---

## Components

### Buttons

**Primary Button** - Main CTAs
- Background: Gold (#D4AF37)
- Text: White
- Padding: 16px 32px
- Border radius: 8px
- Hover: Darker gold, lift 2px
- Use for: Primary actions, "View Properties", "Private Inquiry"

**Secondary Button** - Alternative CTAs
- Background: Transparent
- Border: 2px solid white (on dark) or azure (on light)
- Text: White or azure
- Padding: 16px 32px
- Hover: Filled background

**Outline Button** - Tertiary actions
- Background: Transparent
- Border: 2px solid azure
- Text: Azure
- Hover: Filled azure background

**Text Button** - Inline actions
- Background: None
- Text: Azure with arrow icon
- Hover: Shift arrow right, color change

### Cards

**Property Card**
- White background
- Rounded corners (12px)
- Shadow: Medium (lifted)
- Hover: Lift 8px, larger shadow
- Image aspect ratio: 4:3
- Padding: 24px

**Service Card**
- White background
- Rounded corners (12px)
- Centered content
- Icon: 80px circle with gradient background
- Padding: 32px
- Hover: Lift 5px

**Testimonial Card**
- White background
- Rounded corners (12px)
- Shadow: Medium
- Padding: 32px
- Avatar: 50px circle

### Forms

**Input Fields**
- Background: White
- Border: 2px solid gray-200
- Padding: 16px
- Border radius: 8px
- Focus: Azure border + subtle shadow

**Labels**
- Font size: 14px
- Font weight: 600
- Color: Gray-700
- Uppercase with letter spacing
- Margin bottom: 8px

**Select Dropdowns**
- Same styling as input fields
- Custom arrow icon (optional)

**Textareas**
- Same styling as input fields
- Vertical resize only
- Minimum rows: 5

### Icons

**Usage**
- Font Awesome 6.4.0
- Primary icon color: Azure
- Accent icon color: Gold
- Size: 16px - 40px depending on context
- Always include aria-labels for accessibility

### Badges

**Property Badges**
- New Listing: Azure background
- Luxury: Gold background
- Exclusive: Stone-dark background
- Padding: 8px 16px
- Font size: 12px
- Font weight: 600
- Border radius: 4px
- Uppercase with letter spacing

---

## Layout

### Grid System

**Property Grid**
- Desktop: 3 columns (minmax(300px, 1fr))
- Tablet: 2 columns
- Mobile: 1 column
- Gap: 32px

**Service Grid**
- Desktop: 3 columns
- Tablet: 2 columns
- Mobile: 1 column
- Gap: 32px

**Two-Column Layouts** (About, Contact)
- Desktop: 1fr 1fr or 1fr 1.2fr
- Tablet & Mobile: 1 column
- Gap: 64px

### Container

- Max width: 1280px
- Padding: 32px (desktop), 16px (mobile)
- Centered with auto margins

### Breakpoints

```css
/* Mobile First Approach */
@media (max-width: 480px)  { /* Small mobile */ }
@media (max-width: 768px)  { /* Mobile */ }
@media (max-width: 1024px) { /* Tablet */ }
@media (min-width: 1025px) { /* Desktop */ }
```

---

## Effects & Animations

### Transitions

```css
--transition-fast: 150ms ease;   /* Hover states */
--transition-base: 300ms ease;   /* Standard transitions */
--transition-slow: 500ms ease;   /* Large movements */
```

### Shadows

```css
--shadow-sm: 0 1px 2px rgba(13, 12, 10, 0.05);      /* Subtle */
--shadow-md: 0 4px 6px rgba(13, 12, 10, 0.07);      /* Standard */
--shadow-lg: 0 10px 15px rgba(13, 12, 10, 0.1);     /* Cards */
--shadow-xl: 0 20px 25px rgba(13, 12, 10, 0.15);    /* Hover states */
```

### Hover Effects

**Cards**: Lift up 5-8px + larger shadow
**Buttons**: Lift up 2px + shadow
**Links**: Color change + underline animation
**Images**: Scale 1.1 (within overflow hidden container)

### Scroll Animations

- Fade in: Opacity 0 → 1
- Slide up: TranslateY(20px) → TranslateY(0)
- Duration: 600ms ease
- Threshold: 10% visibility

---

## Imagery

### Photo Style

**Properties**
- High-quality professional photography
- Natural lighting preferred
- Lifestyle shots showing spaces in use
- 4:3 aspect ratio for cards
- 16:9 for hero images

**Sources**
- Unsplash for placeholders
- Professional photographer for actual properties
- Search terms: "luxury villa", "mediterranean architecture", "french riviera", "provencal home"

### Image Optimization

- Desktop: Max 1920px width
- Tablet: Max 1024px width
- Mobile: Max 768px width
- Format: WebP with JPEG fallback
- Compression: 80-85% quality

---

## Navigation

### Desktop Navigation

- Fixed position, sticky top
- Background: White with 95% opacity + blur
- Height: ~80px
- Logo left, menu center/right
- Phone button: Azure background

### Mobile Navigation

- Hamburger menu icon
- Full-screen overlay menu
- Slide in from left
- White background
- Vertical stack of links
- Close on link click

---

## Accessibility

### Color Contrast

- Text on white: Minimum AA compliance (4.5:1)
- Primary text: Gray-700 (#2E2C27) - 11.5:1
- Secondary text: Gray-600 (#4A4740) - 8.9:1
- Azure on white: 7.1:1 (AA compliant)

### Focus States

- Visible focus outlines on all interactive elements
- Azure color with 3px offset and subtle shadow
- Never remove outline without replacement

### ARIA Labels

- All icon buttons have aria-labels
- Form inputs have associated labels
- Navigation landmarks properly labeled
- Alt text on all images

### Keyboard Navigation

- Tab order follows logical flow
- Skip to main content link
- All interactive elements keyboard accessible
- Modal dialogs trap focus

---

## Best Practices

### Performance

1. Load web fonts asynchronously
2. Lazy load images below the fold
3. Use CSS transforms for animations (GPU accelerated)
4. Minimize JavaScript execution
5. Compress and optimize all assets

### SEO

1. Semantic HTML5 elements
2. Proper heading hierarchy (H1 → H2 → H3)
3. Descriptive alt text on images
4. Meta descriptions on all pages
5. Schema.org markup for properties

### Mobile-First

1. Design mobile layout first
2. Progressive enhancement for larger screens
3. Touch targets minimum 44x44px
4. Avoid hover-only interactions
5. Optimize images for mobile bandwidth

### Code Quality

1. Use CSS custom properties (variables)
2. BEM or similar naming convention
3. Component-based structure
4. Consistent spacing and naming
5. Comments for complex sections

---

## Brand Voice

**Tone**: Sophisticated, refined, trustworthy, exclusive

**Language**:
- Use elevated vocabulary without being pretentious
- "Bespoke" instead of "custom"
- "Acquire" instead of "buy"
- "Residence" or "estate" instead of "house"
- "Distinguished clientele" instead of "customers"

**Avoid**:
- Overly casual language
- Aggressive sales tactics
- Discount or bargain terminology
- Generic real estate jargon

---

## File Structure

```
/design/
├── index.html           # Complete homepage
├── styles.css           # All CSS styles
├── script.js            # Interactive features
└── design-system.md     # This document
```

---

## Next Steps for Implementation

1. **Convert to Next.js Components**
   - Extract reusable components (Navbar, PropertyCard, etc.)
   - Implement dynamic routing
   - Add TypeScript for type safety

2. **Add Real Data**
   - Connect to property database
   - Implement search and filtering
   - Add pagination

3. **Enhance Features**
   - Virtual tour integration
   - Map integration for locations
   - Advanced search filters
   - Email integration for forms

4. **Optimize**
   - Image optimization pipeline
   - Code splitting
   - Server-side rendering
   - Analytics integration

5. **Testing**
   - Cross-browser testing
   - Mobile device testing
   - Accessibility audit
   - Performance testing

---

**Version**: 1.0
**Last Updated**: 2024
**Design by**: Premium Web Design Specialist for Azure & Stone
