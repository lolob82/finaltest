# NatureMama Heritage - Visual Design Guide

## Design Philosophy

The NatureMama Heritage website embodies **clean elegance** with a focus on **purity and authenticity**. Every design element reflects the brand's commitment to natural wellness and sustainable practices.

---

## Color Palette

### Primary Colors

**Sage Green** `#7a9b76`
- Primary brand color
- Represents nature, growth, and wellness
- Used for: headings, primary buttons, key accents

**Earth Brown** `#8b7355`
- Secondary brand color
- Represents grounding, stability, and natural earth
- Used for: secondary elements, hover states, badges

**Natural White** `#f5f5f0`
- Accent color
- Represents purity and cleanliness
- Used for: backgrounds, text on dark backgrounds

### Supporting Colors

**Pure White** `#ffffff`
- Card backgrounds
- Clean surfaces

**Soft Background** `#fafaf8`
- Page backgrounds
- Subtle contrast

**Text Dark** `#2c3e2c`
- Body text
- Deep, readable green-tinted dark

---

## Typography

### Font Family
**Montserrat** - Modern, clean, geometric sans-serif
- Weight 200: Hero headings (ultra-light, elegant)
- Weight 300: Body text, subheadings (light, readable)
- Weight 400: Buttons, emphasis (regular)
- Weight 600: Strong emphasis (semi-bold)

### Hierarchy
```
H1: 4.5rem, weight 200, letter-spacing 2px
H2: 2.5rem, weight 300, letter-spacing 1px
H3: 1.5rem, weight 400, letter-spacing 0.5px
Body: 1rem, weight 300, line-height 1.7
```

### Letter Spacing
- Generous letter-spacing for elegance and readability
- Creates breathing room and sophistication

---

## Design Elements

### Shadows
**Soft Shadow** (default)
```css
box-shadow: 0 4px 20px rgba(122, 155, 118, 0.08);
```
- Subtle, barely-there elevation
- Maintains clean aesthetic

**Hover Shadow** (interactive states)
```css
box-shadow: 0 8px 30px rgba(122, 155, 118, 0.15);
```
- Gentle lift on interaction
- Smooth, natural feel

### Border Radius
- **Cards**: 20px (soft, organic curves)
- **Buttons**: 50px (pill-shaped, modern)
- **Badges**: 20px (friendly, approachable)

### Borders
- Subtle borders: `1px solid rgba(122, 155, 118, 0.1)`
- Nearly invisible, adds definition without harshness

---

## Component Styling

### Navigation Bar
- **Background**: White with 98% opacity + backdrop blur
- **Height**: 80px (spacious, uncluttered)
- **Border**: Subtle bottom border with sage green tint
- **Links**: Underline animation on hover
- **Cart Badge**: Earth brown with soft shadow

**Design Intent**: Floating, clean, minimal distraction from content

### Buttons

**Primary Button** (Call-to-Action)
```css
background: linear-gradient(135deg, #8b7355, #a08968);
padding: 1.2rem 3rem;
border-radius: 50px;
box-shadow: 0 6px 25px rgba(139, 115, 85, 0.4);
```
- Gradient for depth and premium feel
- Generous padding for easy clicking
- Strong shadow for prominence

**Secondary Button** (Product Actions)
```css
background: linear-gradient(135deg, #7a9b76, #8fb089);
border-radius: 50px;
```
- Sage green gradient
- Softer than primary, still prominent

**Hover States**
- Lift effect: `translateY(-3px)`
- Enhanced shadow
- Smooth 0.4s transition

### Cards

**Product Cards**
- Pure white background
- 20px border radius
- Soft shadow with sage green tint
- 1px subtle border
- Hover: lift 8px with enhanced shadow

**Feature Cards**
- Same styling as product cards
- Consistent visual language
- Hover: lift 5px (less dramatic than products)

**Line Cards** (Product Lines)
- Icon color transition on hover
- Icon scale animation (1.1x)
- Link slides right on hover

### Category Filters
- Pill-shaped buttons
- Outlined style (sage green border)
- Active state: gradient fill
- Hover: lift with shadow
- Icons integrated seamlessly

---

## Page-Specific Design

### Hero Section
- **Overlay**: Gradient from dark green to sage green (70% to 50% opacity)
- **Typography**: Ultra-light weight for elegance
- **Text Shadow**: Soft, readable over video
- **CTA Button**: Earth brown gradient, prominent shadow

### Stats Banner
- Clean, minimal design
- Large numbers with sage green color
- Subtle animation on scroll
- Light background for separation

### Product Grid
- Auto-fill responsive grid
- Minimum 300px columns
- 2rem gap for breathing room
- Consistent card heights

### Footer
- Dark gradient background (deep green tones)
- 3px sage green top border
- Social icons in circles with hover lift
- Organized 4-column grid
- Subtle text opacity for hierarchy

---

## Interaction Design

### Transitions
- **Default**: 0.3s ease
- **Buttons**: 0.4s ease (slightly slower for premium feel)
- **Cards**: 0.4s ease
- **Icons**: 0.3s ease

### Hover Effects
1. **Lift**: Vertical translation (-3px to -10px)
2. **Shadow Enhancement**: Deeper, more prominent
3. **Color Shift**: Gradient transitions
4. **Scale**: Icon scaling (1.1x)
5. **Slide**: Link text movement

### Scroll Animations
- Fade in with vertical movement
- Staggered delays for sequential elements
- Smooth, natural feeling

---

## Responsive Design

### Breakpoints
- **Desktop**: > 1024px (full layout)
- **Tablet**: 768px - 1024px (adjusted grid)
- **Mobile**: < 768px (single column, stacked)

### Mobile Optimizations
- Hamburger menu with smooth animation
- Full-width buttons
- Stacked cards
- Larger touch targets (minimum 44px)
- Simplified navigation

---

## Accessibility

### Color Contrast
- Text on white: AAA compliant
- Text on sage green: AA compliant
- Text on earth brown: AA compliant

### Interactive Elements
- Minimum 44px touch targets
- Clear focus states
- Keyboard navigation support
- ARIA labels on icons

### Typography
- Minimum 16px body text
- 1.7 line height for readability
- Generous letter spacing
- Clear hierarchy

---

## Brand Consistency

### Visual Language
- **Organic**: Rounded corners, soft shadows
- **Natural**: Earth tones, green palette
- **Premium**: Gradients, generous spacing
- **Clean**: Minimal borders, ample whitespace
- **Elegant**: Light font weights, letter spacing

### Imagery Guidelines
- Natural, organic product photography
- Soft, natural lighting
- Earth tones and green accents
- Clean, uncluttered compositions
- High quality, professional images

### Iconography
- React Icons library
- Consistent sizing (3rem - 4rem for features)
- Earth brown or sage green colors
- Simple, recognizable symbols
- Aligned with natural/wellness theme

---

## Design Principles

1. **Simplicity**: Remove unnecessary elements
2. **Whitespace**: Let content breathe
3. **Consistency**: Unified visual language
4. **Hierarchy**: Clear information structure
5. **Elegance**: Refined, sophisticated touches
6. **Authenticity**: Honest, transparent design
7. **Nature-Inspired**: Organic shapes and colors
8. **Premium Feel**: Quality materials and finishes

---

## Implementation Notes

### CSS Variables
All colors defined as CSS custom properties for easy theming:
```css
--sage-green: #7a9b76;
--earth-brown: #8b7355;
--natural-white: #f5f5f0;
--soft-shadow: 0 4px 20px rgba(122, 155, 118, 0.08);
--hover-shadow: 0 8px 30px rgba(122, 155, 118, 0.15);
```

### Performance
- Google Fonts loaded with `display=swap`
- Optimized font weights (only 4 weights)
- CSS transitions for smooth animations
- Minimal shadow complexity

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Graceful degradation for older browsers
- Backdrop filter fallback
- Gradient fallbacks

---

## Future Enhancements

### Potential Additions
- Subtle parallax effects on scroll
- Micro-interactions on product cards
- Loading animations with brand colors
- Custom cursor on interactive elements
- Ambient background patterns (subtle leaf motifs)
- Seasonal color variations

### A/B Testing Opportunities
- Button color variations
- CTA placement and wording
- Card shadow intensity
- Typography weight combinations
- Hero overlay opacity

---

**This design system ensures a cohesive, elegant, and authentic brand experience across all touchpoints of the NatureMama Heritage website.**
